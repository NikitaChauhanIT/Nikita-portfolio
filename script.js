(() => {
  const canvas = document.getElementById("sequenceCanvas");
  const section = document.querySelector(".sequence-section");
  const counter = document.getElementById("sequenceCounter");
  const status = document.getElementById("sequenceStatus");
  if (!canvas || !section) return;

  const context = canvas.getContext("2d", { alpha: false });
  const extensions = [
    "jpg","jpg","webp","webp","webp","webp","webp","webp","webp","webp",
    "webp","webp","webp","webp","webp","webp","webp","webp","webp","webp",
    "webp","webp","webp","webp","webp","webp","webp","webp","webp","webp",
    "jpg","jpg","jpg","jpg","webp","jpg","webp","jpg","webp","jpg",
    "webp","jpg","webp","jpg","webp","jpg","webp","webp","jpg","webp",
    "jpg","jpg","webp","jpg","webp","jpg","webp","jpg","webp","jpg",
    "webp","jpg"
  ];
  const frames = extensions.map((ext, index) => {
    const image = new Image();
    image.src = `public/sequence/frame_${String(index + 1).padStart(3, "0")}.${ext}`;
    return image;
  });

  let currentFrame = 0;
  let loadedCount = 0;
  let failedCount = 0;
  let renderQueued = false;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
    const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      drawFrame(currentFrame);
    }
  }

  function drawFrame(index) {
    const image = frames[index];
    if (!image || !image.complete || !image.naturalWidth) return;
    const width = canvas.width;
    const height = canvas.height;
    const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
    const drawWidth = image.naturalWidth * scale;
    const drawHeight = image.naturalHeight * scale;
    const x = (width - drawWidth) / 2;
    const y = (height - drawHeight) / 2;
    context.clearRect(0, 0, width, height);
    context.drawImage(image, x, y, drawWidth, drawHeight);
  }

  function render() {
    renderQueued = false;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
    const nextFrame = Math.min(frames.length - 1, Math.floor(progress * frames.length));
    if (nextFrame !== currentFrame) {
      currentFrame = nextFrame;
      drawFrame(currentFrame);
      counter.textContent = `${String(currentFrame + 1).padStart(2, "0")} / 62`;
    } else if (frames[currentFrame].complete) {
      drawFrame(currentFrame);
    }
  }

  function requestRender() {
    if (renderQueued) return;
    renderQueued = true;
    requestAnimationFrame(render);
  }

  frames.forEach((image) => {
    image.onload = () => {
      loadedCount += 1;
      if (image === frames[currentFrame]) drawFrame(currentFrame);
      if (loadedCount + failedCount === frames.length) {
        status.textContent = failedCount
          ? `Loaded ${loadedCount} of 62 frames; ${failedCount} could not load.`
          : "62 frames ready — scroll to explore.";
      } else {
        status.textContent = `Loading visual sequence… ${loadedCount}/62`;
      }
    };
    image.onerror = () => {
      failedCount += 1;
      status.textContent = `Could not load frame ${String(frames.indexOf(image) + 1).padStart(3, "0")}.`;
      if (loadedCount + failedCount === frames.length) {
        status.textContent = `Loaded ${loadedCount} of 62 frames; ${failedCount} could not load.`;
      }
    };
  });

  resizeCanvas();
  window.addEventListener("resize", () => { resizeCanvas(); requestRender(); }, { passive: true });
  window.addEventListener("scroll", requestRender, { passive: true });
  if ("ResizeObserver" in window) new ResizeObserver(resizeCanvas).observe(canvas);
  requestRender();
})();
