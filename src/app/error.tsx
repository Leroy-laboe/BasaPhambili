"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="grid min-h-svh content-center bg-navy text-white">
      <div className="wrap">
        <h1 className="display-caps text-[clamp(2.6rem,7vw,7rem)]">Something went wrong.</h1>
        <p className="mt-6 text-xl">The page could not be loaded. Trying again usually fixes it.</p>
        <button type="button" onClick={reset} className="btn btn-gold mt-8">
          Try again
        </button>
      </div>
    </main>
  );
}
