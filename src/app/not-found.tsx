import Link from "next/link";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="day on-paper grid min-h-[80svh] content-center pt-(--header)">
        <div className="wrap">
          <h1 className="display-caps text-[clamp(2.6rem,6.5vw,7rem)]">This page isn’t here.</h1>
          <p className="mt-6 text-xl">The link may be old, or the address may have a typo.</p>
          <Link href="/" className="btn btn-gold mt-8">
            Go to the home page
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
