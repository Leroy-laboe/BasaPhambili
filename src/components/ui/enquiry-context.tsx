"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Intent } from "@/lib/enquiry";

const EnquiryContext = createContext<{ intent: Intent; setIntent: (intent: Intent) => void } | null>(null);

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
  children,
}: {
  intent: Intent;
  className?: string;
  children: ReactNode;
}) {
  const { setIntent } = useEnquiry();
  return (
    <a href="#enquire" className={className} onClick={() => setIntent(intent)}>
      {children}
    </a>
  );
}
