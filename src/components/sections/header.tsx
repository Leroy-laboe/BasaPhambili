"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/cn";
import { nav } from "@/lib/content";

/** `home` pages get in-page anchors and start transparent over the hero. */
export function Header({ home = false }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const prefix = home ? "" : "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!home) return;
    // Several sections can share one nav item, so track the sections rather than the item.
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        const [first] = visible;
        setActive(first?.getAttribute("data-nav") ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-nav]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [home]);

  const solid = scrolled || !home;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300",
        solid ? "bg-ink" : "bg-transparent",
      )}
    >
      <div className="wrap flex h-(--header) items-center justify-between gap-6">
        <Link href="/" aria-label="BasaPhambili, home" className="text-[1.4rem] sm:text-[1.55rem]">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-10 text-[0.98rem] font-semibold">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`${prefix}#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "relative block py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:origin-left after:bg-gold after:transition-transform after:duration-300 after:ease-forward",
                    active === item.id ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href={`${prefix}#enquire`} className="btn btn-gold hidden min-h-11 px-5 py-2 lg:inline-flex">
          Partner with us <ArrowUpRight size={18} aria-hidden="true" />
        </a>

        <button
          type="button"
          className="-mr-2 grid size-12 place-items-center lg:hidden"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          <Menu size={28} aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-navy text-white backdrop:bg-ink open:flex open:flex-col"
      >
        <div className="wrap flex h-(--header) shrink-0 items-center justify-between text-[1.4rem]">
          <Logo />
          <button
            type="button"
            className="-mr-2 grid size-12 place-items-center"
            aria-label="Close menu"
            onClick={() => menu.current?.close()}
          >
            <X size={28} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex grow flex-col justify-between overflow-y-auto pb-8 pt-6">
          <ul>
            {[...nav, { label: "How it works", id: "how-it-works" }].map((item) => (
              <li key={item.id} className="border-b border-white/20">
                <a
                  href={`${prefix}#${item.id}`}
                  onClick={() => menu.current?.close()}
                  className="display-caps block py-5 text-[2.1rem]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <a href={`${prefix}#enquire`} onClick={() => menu.current?.close()} className="btn btn-gold">
              Partner with us <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <Link href="/join" onClick={() => menu.current?.close()} className="btn btn-line">
              Become an artisan
            </Link>
          </div>
        </nav>
      </dialog>
    </header>
  );
}
