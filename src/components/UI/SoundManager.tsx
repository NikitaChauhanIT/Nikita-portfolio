"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import { Volume2, VolumeX } from "lucide-react";

interface SoundContextType {
  isMuted: boolean;
  toggleMute: () => void;
  playChime: (freq?: number) => void;
}

const SoundContext = createContext<SoundContextType>({
  isMuted: true,
  toggleMute: () => {},
  playChime: () => {},
});

export const useSound = () => useContext(SoundContext);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isMuted, setIsMuted] = useState(true);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioMutedRef = useRef(true);

  const initAudio = useCallback(() => {
    if (!audioCtxRef.current && typeof window !== "undefined") {
      const AudioCtxClass =
        window.AudioContext ||
        (
          window as unknown as {
            webkitAudioContext: typeof AudioContext;
          }
        ).webkitAudioContext;
      if (AudioCtxClass) {
        audioCtxRef.current = new AudioCtxClass();
      }
    }

    if (audioCtxRef.current?.state === "suspended") {
      void audioCtxRef.current
        .resume()
        .catch((error: unknown) =>
          console.warn("Interface sound effects could not be enabled.", error),
        );
    }
  }, []);

  const playChime = useCallback(
    (freq = 440) => {
      if (audioMutedRef.current) return;

      try {
        initAudio();
        const ctx = audioCtxRef.current;
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(800, ctx.currentTime);

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(
          freq * 1.5,
          ctx.currentTime + 0.3,
        );

        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.0001,
          ctx.currentTime + 0.6,
        );

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.65);
      } catch (error) {
        console.warn("Interface sound effect could not be played.", error);
      }
    },
    [initAudio],
  );

  const toggleMute = useCallback(() => {
    initAudio();
    const nextMuted = !audioMutedRef.current;
    audioMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    if (!nextMuted) {
      window.setTimeout(() => playChime(520), 100);
    }
  }, [initAudio, playChime]);

  return (
    <SoundContext.Provider value={{ isMuted, toggleMute, playChime }}>
      {children}
    </SoundContext.Provider>
  );
};

export const SoundButton: React.FC = () => {
  const { isMuted, toggleMute } = useSound();
  const audioDescription =
    "This control toggles interface sound effects only. Background music is unavailable until a licensed audio file is provided.";

  return (
    <>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={
          isMuted
            ? "Enable interface sound effects. Background music is unavailable without a licensed audio file."
            : "Mute interface sound effects. Background music is unavailable without a licensed audio file."
        }
        aria-pressed={!isMuted}
        aria-describedby="audio-control-description"
        title={audioDescription}
        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-neutral-300 backdrop-blur-md transition-all hover:border-brand-orange hover:bg-brand-orange/10 hover:text-white"
      >
        {isMuted ? (
          <>
            <VolumeX className="h-3.5 w-3.5 text-neutral-400" />
            <span className="hidden sm:inline">AUDIO: OFF</span>
          </>
        ) : (
          <>
            <Volume2 className="h-3.5 w-3.5 animate-pulse text-brand-orange" />
            <span className="hidden text-brand-orange sm:inline">
              AUDIO: ON
            </span>
          </>
        )}
      </button>
      <span id="audio-control-description" className="sr-only">
        {audioDescription}
      </span>
    </>
  );
};
