import type { Metadata } from "next";
import Image from "next/image";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { EnquiryForm } from "@/components/ui/enquiry-form";
import { journey } from "@/lib/content";
import { photos } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Become an artisan",
  description: "Show your work, get assessed and carry a QR-coded ID that customers and employers can check.",
};

export default function JoinPage() {
  return (
    <>
      <Header />
      <main id="main" className="on-paper bg-paper pt-(--header) lg:grid lg:grid-cols-2">
        <div className="relative isolate flex min-h-[30rem] flex-col justify-end overflow-hidden px-(--gutter) lg:pl-(--edge) py-12 text-white lg:min-h-[calc(100svh-var(--header))] lg:py-16">
          <Image
            src={photos.informal.src}
            alt={photos.informal.alt}
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/75 to-ink/10" />
          <h1 className="display-caps text-[clamp(2.7rem,5vw,5.4rem)]">
            Show us what you <span className="text-gold">can do.</span>
          </h1>
          <ol className="mt-8 max-w-[34rem] space-y-2 text-lg">
            {journey.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="w-5 shrink-0 font-extrabold text-gold">{i + 1}</span>
                <span>
                  <strong>{step.title}.</strong> {step.body}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="grain px-(--gutter) py-14 lg:px-16 lg:py-20">
          <EnquiryForm intent="artisan" headingLevel="h2" />
        </div>
      </main>
      <Footer />
    </>
  );
}
