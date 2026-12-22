"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="dusk grid min-h-svh content-center">
      <div className="wrap">
        <h1 className="display-caps text-[clamp(2.4rem,6vw,6rem)]">Something went wrong.</h1>
        <p className="mt-6 text-xl">The page could not be loaded. Trying again usually fixes it.</p>
        <button type="button" onClick={reset} className="btn btn-gold mt-8">
          Try again
        </button>
      </div>
    </main>
  );
}
