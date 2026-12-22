"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Intent } from "@/lib/enquiry";

const EnquiryContext = createContext<{ intent: Intent; setIntent: (intent: Intent) => void } | null>(null);

/** Lives in the root layout, so a choice made on another page is still set when the home page opens. */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<Intent>("partner");
  const value = useMemo(() => ({ intent, setIntent }), [intent]);
  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return context;
}

/** Jumps to the enquiry form with the right version of it already open. */
export function EnquiryLink({
  intent,
  className,
  onClick,
  children,
}: {
  intent: Intent;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const { setIntent } = useEnquiry();
  const home = usePathname() === "/";
  const open = () => {
    setIntent(intent);
    onClick?.();
  };
  return home ? (
    <a href="#enquire" className={className} onClick={open}>
      {children}
    </a>
  ) : (
    <Link href="/#enquire" className={className} onClick={open}>
      {children}
    </Link>
  );
}
