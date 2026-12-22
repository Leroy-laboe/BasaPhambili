import { LoaderCircle } from "lucide-react";

export default function Loading() {
  return (
    <main className="grid min-h-svh place-items-center bg-paper">
      <p role="status" className="flex items-center gap-3 text-xl font-bold">
        <LoaderCircle className="animate-spin" aria-hidden="true" /> Checking this ID…
      </p>
    </main>
  );
}
