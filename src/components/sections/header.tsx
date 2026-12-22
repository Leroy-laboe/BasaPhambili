"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, UserRound, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { EnquiryLink } from "@/components/ui/enquiry-context";
import { cn } from "@/lib/cn";
import { nav } from "@/lib/content";

/** `home` pages get in-page anchors and a bar that is clear until you scroll. */
export function Header({ home = false }: { home?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string | null>(home ? "top" : null);
  const menu = useRef<HTMLDialogElement>(null);
  const prefix = home ? "" : "/";
  const close = () => menu.current?.close();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  return (
    <header className="on-paper fixed inset-x-0 top-0 z-50">
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 border-b transition-[background-color,border-color,box-shadow] duration-300",
          scrolled || !home
            ? "border-white bg-white/80 shadow-soft backdrop-blur-xl backdrop-saturate-150"
            : "border-white/60",
        )}
      />
      <div className="wrap flex h-(--header) items-center justify-between gap-6">
        <Link href="/" aria-label="BasaPhambili, home" className="flex text-[1.4rem] sm:text-[1.6rem]">
          <Logo tone="dark" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-7 text-[0.98rem] font-bold xl:gap-9">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`${prefix}#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={cn(
                    "relative block py-2 after:absolute after:inset-x-0.5 after:bottom-0 after:h-[3px] after:origin-left after:rounded-full after:bg-gold after:transition-transform after:duration-300 after:ease-forward",
                    active === item.id ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <EnquiryLink
            intent="find"
            className="btn btn-line hidden min-h-11 px-5 py-2 hover:bg-white/70 xl:inline-flex"
          >
            <UserRound size={18} aria-hidden="true" /> Find an artisan
          </EnquiryLink>
          <EnquiryLink intent="partner" className="btn btn-gold min-h-11 px-5 py-2">
            Partner with us <ArrowUpRight size={18} className="go [--rise:-3px]" aria-hidden="true" />
          </EnquiryLink>
        </div>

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
        className="day m-0 h-dvh max-h-none w-full max-w-none text-ink backdrop:bg-navy-deep open:flex open:flex-col"
      >
        <div className="wrap flex h-(--header) shrink-0 items-center justify-between text-[1.4rem]">
          <Logo tone="dark" />
          <button
            type="button"
            className="-mr-2 grid size-12 place-items-center"
            aria-label="Close menu"
            onClick={close}
          >
            <X size={28} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex grow flex-col justify-between overflow-y-auto pb-8 pt-4">
          <ul className="glass rounded-3xl px-6 py-2">
            {nav.map((item) => (
              <li key={item.id} className="border-b border-ink/12 last:border-0">
                <a href={`${prefix}#${item.id}`} onClick={close} className="display block py-4 text-[1.75rem]">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3">
            <EnquiryLink intent="partner" onClick={close} className="btn btn-gold">
              Partner with us <ArrowUpRight size={18} aria-hidden="true" />
            </EnquiryLink>
            <EnquiryLink intent="find" onClick={close} className="btn btn-glass">
              <UserRound size={18} aria-hidden="true" /> Find an artisan
            </EnquiryLink>
            <Link href="/join" onClick={close} className="btn btn-navy">
              Become an artisan
            </Link>
          </div>
        </nav>
      </dialog>
    </header>
  );
}
