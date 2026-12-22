import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { photoList } from "@/lib/photos";

export const metadata: Metadata = { title: "Photo and map credits" };

const link = "font-semibold underline decoration-gold decoration-2 underline-offset-4";

export default function CreditsPage() {
  return (
    <>
      <Header />
      <main id="main" className="on-paper min-h-svh bg-[linear-gradient(180deg,var(--color-sky),var(--color-paper)_30rem)] pb-24 pt-[calc(var(--header)+4rem)]">
        <div className="wrap max-w-6xl">
          <h1 className="display text-[clamp(2.5rem,4.6vw,4.6rem)]">Photo and map credits</h1>
          <p className="mt-6 max-w-[44rem] text-lg">
            These photographs were taken by independent photographers and shared under open licences. The people in them
            are not BasaPhambili artisans, staff or customers, and do not endorse the company. We cropped the images,
            adjusted their size and colour, and cut the metalworker in the main banner out of the workshop background. Images under a share-alike licence remain available under that same licence.
          </p>
          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {photoList.map((photo) => (
              <li key={photo.credit.page}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 360px, 50vw"
                  className="aspect-[3/2] w-full rounded-3xl border-2 border-white bg-sky object-cover shadow-soft"
                />
                <p className="mt-3 leading-snug">
                  <a href={photo.credit.page} className={link}>
                    {photo.credit.title}
                  </a>{" "}
                  by {photo.credit.author},{" "}
                  {photo.credit.licenceUrl ? (
                    <a href={photo.credit.licenceUrl} className={link}>
                      {photo.credit.licence}
                    </a>
                  ) : (
                    photo.credit.licence
                  )}
                  {photo.credit.place && <>. {photo.credit.place}</>}
                </p>
              </li>
            ))}
          </ul>
          <h2 className="mt-16 text-2xl font-extrabold">Maps</h2>
          <ul className="mt-4 max-w-[44rem] space-y-2">
            <li>
              Background map ©{" "}
              <a href="https://www.openstreetmap.org/copyright" className={link}>
                OpenStreetMap contributors
              </a>
              .
            </li>
            <li>
              Province boundaries from{" "}
              <a href="https://www.geoboundaries.org/" className={link}>
                geoBoundaries
              </a>
              , based on data from the Zimbabwe National Statistics Agency and OCHA, CC BY 3.0 IGO, simplified.
            </li>
            <li>Country and continent outlines from Natural Earth, public domain.</li>
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
