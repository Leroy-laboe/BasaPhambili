"use client";

import Image from "next/image";
import { ArrowRight, BadgeCheck, Check, LoaderCircle, MapPin, RotateCcw, ScanLine, Wrench } from "lucide-react";
import { AnimatePresence, m } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Logo, LogoMark } from "@/components/brand/logo";
import { ArtisanCard } from "@/components/ui/artisan-card";
import { Qr } from "@/components/ui/qr";
import { PLAY_DEMO } from "@/components/ui/watch-demo-link";
import { photos } from "@/lib/photos";
import { demoArtisan } from "@/lib/verification";

type Step = "ready" | "scanning" | "checking" | "result";

const announcements: Record<Step, string> = {
  ready: "",
  scanning: "Scanning the QR code.",
  checking: "Checking the ID.",
  result: `Demo result: ${demoArtisan.name}, ${demoArtisan.trade}, is shown as a verified artisan. This is sample data.`,
};

const checks = ["QR code read", "ID found in register", "Status confirmed"];

const screen = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.22 },
  className: "absolute inset-0 flex flex-col px-5 pb-7 pt-11",
};

function PhoneScreen({ step, verifyUrl }: { step: Step; verifyUrl: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      {step === "ready" && (
        <m.div key="ready" {...screen}>
          <Logo className="self-center text-lg" />
          <div className="flex grow flex-col items-center justify-center text-center">
            <ScanLine size={84} strokeWidth={1.3} className="text-gold" aria-hidden="true" />
            <p className="mt-5 max-w-[10rem] text-lg font-bold leading-snug">Scan artisan ID to verify</p>
          </div>
          <p className="text-center text-sm">Demo</p>
        </m.div>
      )}
      {step === "scanning" && (
        <m.div key="scanning" {...screen}>
          <div className="absolute inset-0 bg-[linear-gradient(160deg,#4d5f7c,#1b2a44)]" />
          <div className="relative m-auto w-[78%] rotate-2 rounded-2xl bg-white p-2">
            <Qr value={verifyUrl} />
            <m.div
              className="absolute inset-x-[-9%] h-[3px] bg-gold rounded-full shadow-[0_0_16px_3px_#fdbb1c]"
              initial={{ top: "4%" }}
              animate={{ top: ["4%", "96%", "4%"] }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>
          <p className="relative text-center text-base font-bold">Scanning…</p>
        </m.div>
      )}
      {step === "checking" && (
        <m.div key="checking" {...screen}>
          <LogoMark className="h-14 w-auto self-center" />
          <ul className="m-auto space-y-5 text-lg font-bold">
            {checks.map((check, i) => (
              <m.li
                key={check}
                className="flex items-center gap-3"
                initial={{ opacity: 0.35 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 + i * 0.4, duration: 0.2 }}
              >
                <Check size={22} strokeWidth={3.5} className="text-gold" aria-hidden="true" />
                {check}
              </m.li>
            ))}
          </ul>
        </m.div>
      )}
      {step === "result" && (
        <m.div key="result" {...screen}>
          <Logo className="self-center text-lg" />
          <p className="mt-3 rounded-full bg-gold py-1.5 text-center text-sm font-extrabold text-ink">
            Demo profile: sample data
          </p>
          <div className="relative mx-auto mt-4 size-28 overflow-hidden rounded-3xl border-2 border-white/70 bg-[#a9acb0]">
            <Image src={photos.idPortrait.src} alt="" fill sizes="120px" className="object-cover object-top" />
          </div>
          <p className="mt-3 text-center text-2xl font-black tracking-tight">{demoArtisan.name}</p>
          <m.p
            className="mx-auto mt-2 flex items-center gap-2 rounded-full bg-verified px-4 py-2 font-extrabold"
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.15 }}
          >
            <BadgeCheck size={20} aria-hidden="true" /> Verified artisan
          </m.p>
          <dl className="mt-auto space-y-2 rounded-2xl border border-white/20 bg-white/8 px-4 py-3 text-[0.95rem]">
            <div className="flex items-center gap-2.5">
              <dt>
                <Wrench size={17} className="text-gold" aria-hidden="true" />
                <span className="sr-only">Trade</span>
              </dt>
              <dd>{demoArtisan.trade}</dd>
            </div>
            <div className="flex items-center gap-2.5">
              <dt>
                <MapPin size={17} className="text-gold" aria-hidden="true" />
                <span className="sr-only">Work location</span>
              </dt>
              <dd>{demoArtisan.location}</dd>
            </div>
            <div className="flex items-center gap-2.5">
              <dt className="font-bold text-gold">ID</dt>
              <dd className="tabular-nums">{demoArtisan.id}</dd>
            </div>
          </dl>
        </m.div>
      )}
    </AnimatePresence>
  );
}

/** Headline, ID card and a phone that plays through a verification. */
export function VerificationDemo({ verifyUrl, children }: { verifyUrl: string; children: ReactNode }) {
  const [step, setStep] = useState<Step>("ready");
  const phone = useRef<HTMLDivElement>(null);
  const busy = step === "scanning" || step === "checking";

  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(
      () => setStep(step === "scanning" ? "checking" : "result"),
      step === "scanning" ? 1600 : 1500,
    );
    return () => clearTimeout(timer);
  }, [step, busy]);

  const run = useCallback(() => {
    setStep("scanning");
    // On small screens the phone sits below the button, so bring it into view.
    const box = phone.current?.getBoundingClientRect();
    if (box && box.bottom > window.innerHeight) {
      phone.current?.scrollIntoView({ block: "center" });
    }
  }, []);

  // "Watch how it works" in the hero: wait for the page to get here, then play.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const play = () => {
      setStep("ready");
      clearTimeout(timer);
      // Slow devices take longer to scroll, so watch for the page to settle rather than guess a time.
      let last = -1;
      let still = 0;
      const wait = () => {
        still = window.scrollY === last ? still + 1 : 0;
        last = window.scrollY;
        if (still >= 3) run();
        else timer = setTimeout(wait, 100);
      };
      timer = setTimeout(wait, 300);
    };
    window.addEventListener(PLAY_DEMO, play);
    return () => {
      window.removeEventListener(PLAY_DEMO, play);
      clearTimeout(timer);
    };
  }, [run]);

  return (
    <div className="grid items-center gap-y-10 lg:grid-cols-[minmax(0,31fr)_minmax(0,44fr)_minmax(0,25fr)] lg:gap-x-[3.2vw]">
      <div className="lg:-mr-6">
        {children}
        <button type="button" onClick={run} disabled={busy} className="btn btn-navy mt-7 min-w-[11.5rem]">
          {busy ? (
            <>
              <LoaderCircle size={20} className="animate-spin" aria-hidden="true" /> Checking…
            </>
          ) : step === "result" ? (
            <>
              <RotateCcw size={20} aria-hidden="true" /> Run it again
            </>
          ) : (
            <>
              Try the scan <ArrowRight size={20} className="go" aria-hidden="true" />
            </>
          )}
        </button>
        <p role="status" className="sr-only">
          {announcements[step]}
        </p>
      </div>

      <m.div
        data-reveal
        className="[transform-style:preserve-3d]"
        initial={{ opacity: 0, y: 60, rotate: -9 }}
        whileInView={{ opacity: 1, y: 0, rotate: -4 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <div className="[transform:perspective(1400px)_rotateY(-11deg)_rotateX(5deg)]">
          <ArtisanCard verifyUrl={verifyUrl} className="mx-auto w-full max-w-[44rem]" />
        </div>
      </m.div>

      <div ref={phone} className="mx-auto w-[17.5rem] lg:rotate-3 xl:w-[18.5rem]">
        <div className="rounded-[3rem] bg-[linear-gradient(120deg,#f3f6fb,#8794a8_30%,#e9eef6_55%,#6b788d)] p-[3px] shadow-[0_45px_60px_-28px_rgb(7_31_69/0.75)]">
          <div className="rounded-[2.85rem] bg-[#050d1c] p-2.5">
            <div className="relative h-[34rem] overflow-hidden rounded-[2.3rem] bg-[radial-gradient(90%_45%_at_100%_92%,rgb(70_150_255/0.75),transparent_70%),linear-gradient(180deg,#0a2a5c,#031b45)] text-white">
              <PhoneScreen step={step} verifyUrl={verifyUrl} />
              <div
                className="absolute left-1/2 top-2 h-6 w-24 -translate-x-1/2 rounded-full bg-[#050d1c]"
                aria-hidden="true"
              />
              <div
                className="absolute bottom-2 left-1/2 h-1 w-24 -translate-x-1/2 rounded-full bg-white/70"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
