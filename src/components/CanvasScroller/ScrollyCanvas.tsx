"use client";

import React, { useEffect, useRef, useState, useCallback, createContext, useContext } from "react";
import { useScroll, useMotionValueEvent, useReducedMotion, useSpring, MotionValue } from "framer-motion";

const FRAME_PREFETCH_RADIUS = 6;
const MAX_CONCURRENT_FRAME_LOADS = 3;
const MAX_MOBILE_CANVAS_PIXELS = 4_000_000;
const MAX_DESKTOP_CANVAS_PIXELS = 8_000_000;

 type FrameStatus = "idle" | "queued" | "loading" | "loaded" | "failed";

const frameImageCache = new Map<string, Promise<HTMLImageElement | null>>();

const loadImageOnce = (src: string) => {
  const cached = frameImageCache.get(src);
  if (cached) return cached;

  const image = new Image();
  image.decoding = "async";
  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    image.onload = () => resolve(image.naturalWidth > 0 ? image : null);
    image.onerror = () => resolve(null);
  });
  frameImageCache.set(src, promise);
  image.src = src;
  return promise;
};

interface ScrollyContextType {
  scrollYProgress: MotionValue<number>;
}

const ScrollyContext = createContext<ScrollyContextType | null>(null);

export const useScrolly = () => {
  const ctx = useContext(ScrollyContext);
  return ctx;
};

const drawImageCover = (
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  img: HTMLImageElement
) => {
  const w = canvas.width;
  const h = canvas.height;
  const imgW = img.naturalWidth || img.width;
  const imgH = img.naturalHeight || img.height;

  if (imgW === 0 || imgH === 0) return;

  const imgAspect = imgW / imgH;
  const canvasAspect = w / h;

  let renderW = w;
  let renderH = h;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasAspect > imgAspect) {
    renderW = w;
    renderH = w / imgAspect;
    offsetY = (h - renderH) / 2;
  } else {
    renderH = h;
    renderW = h * imgAspect;
    offsetX = (w - renderW) / 2;
  }

  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, w, h);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, imgW, imgH, offsetX, offsetY, renderW, renderH);
};

interface ScrollyCanvasProps {
  totalFrames?: number;
  onProgressUpdate?: (progress: number) => void;
  onLoadingProgress?: (loaded: number, total: number) => void;
  children?: React.ReactNode | ((scrollYProgress: MotionValue<number>) => React.ReactNode);
}

export const ScrollyCanvas: React.FC<ScrollyCanvasProps> = ({
  totalFrames = 180,
  onProgressUpdate,
  onLoadingProgress,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const frameStatusRef = useRef<FrameStatus[]>([]);
  const currentFrameRef = useRef<number>(0);
  const animationFrameIdRef = useRef<number | null>(null);
  const prioritizeFrameRef = useRef<(frameIndex: number) => void>(() => undefined);
  const [isFirstFrameLoaded, setIsFirstFrameLoaded] = useState(false);
  const onLoadingProgressRef = useRef(onLoadingProgress);
  onLoadingProgressRef.current = onLoadingProgress;

  // Framer Motion scroll tracking over the 500vh container
  const { scrollYProgress: rawScrollProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Inertia spring smoothing for buttery 60-120 FPS glide without discrete wheel jumps
  const smoothProgress = useSpring(rawScrollProgress, {
    stiffness: 100,
    damping: 26,
    mass: 0.25,
    restDelta: 0.0001,
  });
  const prefersReducedMotion = useReducedMotion();
  const scrollProgress = prefersReducedMotion ? rawScrollProgress : smoothProgress;

  // Render a specific frame with object-fit: cover math
  const renderFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = contextRef.current || canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    contextRef.current = ctx;

    // Clamp index
    const clampedIndex = Math.max(0, Math.min(frameIndex, totalFrames - 1));
    const img = imagesRef.current[clampedIndex];

    if (!img || !img.complete || img.naturalWidth === 0) {
      // If current frame isn't loaded yet, find closest loaded frame to prevent blank screen
      let fallbackImg: HTMLImageElement | null = null;
      for (let offset = 1; offset < totalFrames; offset++) {
        const prev = imagesRef.current[clampedIndex - offset];
        if (prev && prev.complete && prev.naturalWidth > 0) {
          fallbackImg = prev;
          break;
        }
        const next = imagesRef.current[clampedIndex + offset];
        if (next && next.complete && next.naturalWidth > 0) {
          fallbackImg = next;
          break;
        }
      }
      if (fallbackImg) {
        drawImageCover(ctx, canvas, fallbackImg);
      }
      return;
    }

    drawImageCover(ctx, canvas, img);
  }, [totalFrames]);

  // Resize canvas with devicePixelRatio scaling
  const handleResize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const displayWidth = window.innerWidth;
    const displayHeight = window.innerHeight;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const maxPixels = isMobile ? MAX_MOBILE_CANVAS_PIXELS : MAX_DESKTOP_CANVAS_PIXELS;
    const maxDpr = isMobile ? 1.5 : 2;
    const dpr = Math.min(
      window.devicePixelRatio || 1,
      maxDpr,
      Math.sqrt(maxPixels / (displayWidth * displayHeight))
    );
    const backingWidth = Math.max(1, Math.round(displayWidth * dpr));
    const backingHeight = Math.max(1, Math.round(displayHeight * dpr));
    const dimensionsChanged = canvas.width !== backingWidth || canvas.height !== backingHeight;

    canvas.style.width = `${displayWidth}px`;
    canvas.style.height = `${displayHeight}px`;
    if (!dimensionsChanged) return;

    canvas.width = backingWidth;
    canvas.height = backingHeight;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (ctx) {
      contextRef.current = ctx;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
    }
    renderFrame(currentFrameRef.current);
  }, [renderFrame]);

  const scheduleRender = useCallback(() => {
    if (animationFrameIdRef.current !== null) return;

    animationFrameIdRef.current = requestAnimationFrame(() => {
      animationFrameIdRef.current = null;
      renderFrame(currentFrameRef.current);
    });
  }, [renderFrame]);

  // Load a small window around the current frame and reprioritize it as scrolling continues.
  useEffect(() => {
    imagesRef.current = new Array(totalFrames).fill(null);
    frameStatusRef.current = new Array(totalFrames).fill("idle");
    let settledCounter = 0;
    let inFlightCount = 0;
    let queue: number[] = [];
    let active = true;

    const getFramePaths = (index: number) => {
      const padded = String(index + 1).padStart(3, "0");
      const basePath = window.location.pathname.startsWith("/Nikita-portfolio")
        ? "/Nikita-portfolio"
        : "";
      // Frame files in the repository use mixed extensions (.webp, .jpg and .png).
      // Try each supported format so every numbered frame can load without a brittle map.
      return ["webp", "jpg", "png"].map(
        (extension) => `${basePath}/sequence/frame_${padded}.${extension}`
      );
    };

    const loadFrame = async (index: number) => {
      for (const src of getFramePaths(index)) {
        const image = await loadImageOnce(src);
        if (image) return image;
      }
      return null;
    };

    const pumpQueue = () => {
      while (active && inFlightCount < MAX_CONCURRENT_FRAME_LOADS && queue.length > 0) {
        const index = queue.shift();
        if (index === undefined || frameStatusRef.current[index] !== "queued") continue;

        frameStatusRef.current[index] = "loading";
        inFlightCount++;

        loadFrame(index).then((img) => {
          if (!active) return;
          inFlightCount--;
          settledCounter++;
          if (img) {
            frameStatusRef.current[index] = "loaded";
            imagesRef.current[index] = img;
            setIsFirstFrameLoaded(true);
          } else {
            frameStatusRef.current[index] = "failed";
          }
          onLoadingProgressRef.current?.(settledCounter, totalFrames);
          scheduleRender();
          pumpQueue();
        });
      }
    };

    const prioritizeFrame = (frameIndex: number) => {
      const target = Math.max(0, Math.min(frameIndex, totalFrames - 1));
      const first = Math.max(0, target - FRAME_PREFETCH_RADIUS);
      const last = Math.min(totalFrames - 1, target + FRAME_PREFETCH_RADIUS);
      const desired = new Set<number>();
      for (let index = first; index <= last; index++) desired.add(index);

      queue = queue.filter((index) => {
        const keep = desired.has(index) && frameStatusRef.current[index] === "queued";
        if (!keep && frameStatusRef.current[index] === "queued") {
          frameStatusRef.current[index] = "idle";
        }
        return keep;
      });

      const queued = new Set(queue);
      desired.forEach((index) => {
        if (frameStatusRef.current[index] === "idle" && !queued.has(index)) {
          frameStatusRef.current[index] = "queued";
          queue.push(index);
        }
      });

      queue.sort((a, b) => Math.abs(a - target) - Math.abs(b - target) || a - b);
      pumpQueue();
    };

    prioritizeFrameRef.current = prioritizeFrame;
    prioritizeFrame(0);

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      active = false;
      prioritizeFrameRef.current = () => undefined;
      window.removeEventListener("resize", handleResize);
      if (animationFrameIdRef.current !== null) {
        cancelAnimationFrame(animationFrameIdRef.current);
        animationFrameIdRef.current = null;
      }
    };
  }, [totalFrames, handleResize, scheduleRender]);

  // Follow scroll changes and prioritize frames before they are drawn.
  useMotionValueEvent(scrollProgress, "change", (latestProgress) => {
    onProgressUpdate?.(latestProgress);

    // Map 0 -> 1 to frame index 0 -> totalFrames - 1
    const frameIndex = Math.max(0, Math.min(Math.round(latestProgress * (totalFrames - 1)), totalFrames - 1));

    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      prioritizeFrameRef.current(frameIndex);
      scheduleRender();
    }
  });

  return (
    <div
      ref={containerRef}
      id="scrolly-section"
      className="relative h-[500vh] w-full bg-[#050505]"
    >
      {/* Sticky viewport frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block h-full w-full object-cover"
          style={{
            backgroundColor: "#050505",
            opacity: isFirstFrameLoaded ? 1 : 0.4,
            transition: "opacity 0.6s ease-out",
          }}
        />

        {/* Cinematic Vignette & Edge Blending into #050505 */}
        <div className="canvas-vignette absolute inset-0 z-[5]" />

        {/* Subtle fiery glow accent that breathes with the background */}
        <div className="pointer-events-none absolute -bottom-32 left-1/2 h-[450px] w-[800px] -translate-x-1/2 rounded-full bg-brand-orange/10 blur-[140px]" />

        {/* Narrative Parallax Overlay sitting at z-10 with scroll progress */}
        <ScrollyContext.Provider value={{ scrollYProgress: scrollProgress }}>
          <div className="absolute inset-0 z-10">
            {typeof children === "function" ? children(scrollProgress) : children}
          </div>
        </ScrollyContext.Provider>
      </div>
    </div>
  );
};
