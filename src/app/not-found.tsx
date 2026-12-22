import Link from "next/link";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="grain grid min-h-[80svh] content-center bg-navy pt-(--header) text-white">
        <div className="wrap">
          <h1 className="display-caps text-[clamp(3rem,9vw,9rem)]">This page isn’t here.</h1>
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
