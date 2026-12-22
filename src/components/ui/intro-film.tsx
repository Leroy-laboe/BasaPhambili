"use client";

import Image from "next/image";
import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useInView, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { LogoMark } from "@/components/brand/logo";
import { Laptop } from "@/components/ui/laptop";
import { cn } from "@/lib/cn";
import { photos } from "@/lib/photos";

/** iPhones can only show a video full screen through this older call. */
type IosVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

/**
 * The laptop opens as it is scrolled into view and shuts on the way back. The
 * video starts once it is open and rests while it is shut or off screen.
 * Browsers only let a video start by itself if it is muted, hence the sound button.
 */
export function IntroFilm({ src, label, children }: { src: string | null; label: string; children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const backdrop = useRef<HTMLCanvasElement>(null);
  const pausedByVisitor = useRef(false);
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(true);

  const { scrollYProgress } = useScroll({ target: stage, offset: ["start 0.62", "center 0.54"] });
  const open = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  useMotionValueEvent(open, "change", (value) => setOpened((was) => (was ? value > 0.6 : value > 0.93)));

  const near = useInView(stage, { once: true, margin: "100% 0px" });
  const visible = useInView(stage, { amount: 0.25 });
  const active = opened && visible;

  const play = useCallback(() => {
    // Rejected when the browser blocks it, such as in low power mode. The Play button still works.
    video.current?.play().catch(() => {});
  }, []);

  useEffect(() => {
    if (!active) {
      if (!document.fullscreenElement) video.current?.pause();
      return;
    }
    if (pausedByVisitor.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    play();
  }, [active, play]);

  // Phone videos are tall and the screen is wide, so a tiny blurred copy of the picture fills the sides.
  useEffect(() => {
    const el = video.current;
    const canvas = backdrop.current;
    const ctx = canvas?.getContext("2d");
    if (!playing || !el || !canvas || !ctx) return;
    const draw = () => {
      if (!el.videoWidth) return;
      const height = (canvas.width * el.videoHeight) / el.videoWidth;
      ctx.drawImage(el, 0, (canvas.height - height) / 2, canvas.width, height);
    };
    draw();
    const timer = setInterval(draw, 80);
    return () => clearInterval(timer);
  }, [playing]);

  const togglePlay = () => {
    pausedByVisitor.current = playing;
    if (playing) video.current?.pause();
    else play();
  };

  const fullScreen = () => {
    const el = video.current as IosVideo | null;
    if (!el) return;
    if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else el.webkitEnterFullscreen?.();
  };

  return (
    <div className="grid items-center gap-x-[2.5vw] gap-y-8 lg:grid-cols-[minmax(0,34fr)_minmax(0,66fr)] xl:grid-cols-[minmax(0,30fr)_minmax(0,70fr)] lg:grid-rows-[1fr_auto_auto_1fr]">
      <div className="lg:row-start-2">{children}</div>

      <div ref={stage} className="max-lg:-mx-3 lg:col-start-2 lg:row-span-4 lg:row-start-1">
        <Laptop open={open}>
          {src ? (
            <>
              <canvas
                ref={backdrop}
                width={48}
                height={30}
                aria-hidden="true"
                className="absolute inset-0 size-full scale-125 opacity-60 blur-xl"
              />
              <video
                ref={video}
                src={src}
                aria-label={label}
                muted={muted}
                loop
                playsInline
                preload={near ? "auto" : "none"}
                className="relative size-full object-contain"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onPlaying={() => setStarted(true)}
              />
              {/* Start-up screen, until the first frame is ready. */}
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 grid place-items-center bg-[radial-gradient(80%_80%_at_50%_40%,#0f438a,#021a40)] transition-opacity duration-700",
                  started && "opacity-0",
                )}
              >
                <LogoMark className="h-auto w-[28%]" />
              </div>
            </>
          ) : (
            <>
              <Image
                src={photos.demonstrate.src}
                alt={photos.demonstrate.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 60vw, 90vw"
                className="object-cover"
              />
              {process.env.NODE_ENV === "development" && (
                <p className="absolute inset-x-[6%] bottom-[7%] rounded-xl bg-ink/85 px-4 py-2 text-center text-sm font-bold">
                  Put your video in public/videos, then refresh. Only you see this note.
                </p>
              )}
            </>
          )}
        </Laptop>
      </div>

      {src && (
        <div className="flex flex-wrap gap-2 lg:row-start-3">
          <button type="button" onClick={togglePlay} className="btn btn-gold min-w-[7.25rem] px-5 lg:max-xl:min-w-[6.5rem] lg:max-xl:px-4">
            {playing ? (
              <Pause size={18} fill="currentColor" aria-hidden="true" />
            ) : (
              <Play size={18} fill="currentColor" aria-hidden="true" />
            )}
            {playing ? "Pause" : "Play"}
          </button>
          <button type="button" onClick={() => setMuted(!muted)} className="btn btn-line min-w-[7.75rem] px-4">
            {muted ? <VolumeX size={20} aria-hidden="true" /> : <Volume2 size={20} aria-hidden="true" />}
            {muted ? "Unmute" : "Mute"}
          </button>
          <button type="button" onClick={fullScreen} aria-label="Full screen" className="btn btn-line px-4 lg:max-xl:px-3">
            <Maximize size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
