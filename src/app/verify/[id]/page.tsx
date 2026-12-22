import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CircleHelp } from "lucide-react";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { photos } from "@/lib/photos";
import { lookupArtisan, type ArtisanRecord } from "@/lib/verification";

export const metadata: Metadata = { title: "Check an artisan", robots: { index: false } };

function Verified({ artisan }: { artisan: ArtisanRecord }) {
  const rows = [
    ["Trade", artisan.trade],
    ["Work location", artisan.location],
    ["Artisan ID", artisan.id],
  ];
  return (
    <>
      {artisan.isDemo && (
        <p className="bg-gold px-6 py-4 text-center text-lg font-extrabold text-ink">
          Demo profile. This is sample data, not a real artisan.
        </p>
      )}
      <div className="grid gap-8 p-6 sm:grid-cols-[13rem_1fr] sm:p-10">
        <div className="relative aspect-[4/5] w-44 overflow-hidden rounded-xl bg-[#a9acb0] sm:w-full">
          <Image src={photos.idPortrait.src} alt="" fill sizes="220px" className="object-cover" />
        </div>
        <div>
          <p className="inline-flex items-center gap-2 rounded-md bg-verified px-3.5 py-2 font-extrabold text-white">
            <BadgeCheck size={21} aria-hidden="true" /> Verified artisan
          </p>
          <h1 className="display mt-4 text-5xl">{artisan.name}</h1>
          <dl className="mt-6">
            {rows.map(([label, value]) => (
              <div key={label} className="flex flex-wrap justify-between gap-x-6 border-t border-ink/20 py-3">
                <dt>{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}

function Unavailable({ id }: { id: string }) {
  return (
    <div className="p-6 sm:p-10">
      <CircleHelp size={52} className="text-gold-dark" aria-hidden="true" />
      <h1 className="display mt-5 text-4xl sm:text-5xl">We can’t confirm this ID.</h1>
      <p className="mt-5 text-lg">
        No verified artisan is listed here under <strong className="break-all">{id.slice(0, 40)}</strong>. Check that the ID matches
        the card. Online checks are not open for every card yet, so please ask us before you rely on it.
      </p>
      <Link href="/#enquire" className="btn btn-navy mt-7">
        Ask BasaPhambili <ArrowRight size={20} aria-hidden="true" />
      </Link>
    </div>
  );
}

function decode(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export default async function VerifyPage({ params }: { params: Promise<{ id: string }> }) {
  const id = decode((await params).id);
  const result = await lookupArtisan(id);

  return (
    <>
      <Header />
      <main id="main" className="on-paper grain min-h-svh bg-paper px-5 pb-24 pt-[calc(var(--header)+3rem)]">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-xl bg-white shadow-[0_30px_50px_-30px_rgb(7_20_38/0.6)]">
          {result.status === "verified" ? <Verified artisan={result.artisan} /> : <Unavailable id={id} />}
        </div>
        <p className="mx-auto mt-8 max-w-3xl">
          <Link href="/#verification" className="font-bold underline decoration-gold decoration-2 underline-offset-4">
            How verification works
          </Link>
        </p>
      </main>
      <Footer />
    </>
  );
}
