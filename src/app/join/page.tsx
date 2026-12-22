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
      <main id="main" className="day on-paper pt-[calc(var(--header)+1rem)]">
        <div className="wrap grid gap-5 pb-14 lg:min-h-[calc(100svh-var(--header)-1rem)] lg:grid-cols-2 lg:pb-10">
          <div className="relative isolate flex min-h-[30rem] flex-col justify-end overflow-hidden rounded-[2.25rem] border-2 border-white p-7 text-white shadow-lift lg:p-11">
            <Image
              src={photos.informal.src}
              alt={photos.informal.alt}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="-z-20 object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy-deep via-navy-deep/75 to-navy-deep/5" />
            <h1 className="display-caps text-[clamp(2.5rem,4.2vw,4.8rem)]">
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
          <div className="glass rounded-[2.25rem] p-3">
            <div className="h-full rounded-[1.6rem] bg-white px-5 py-8 lg:px-10 lg:py-10">
              <EnquiryForm intent="artisan" headingLevel="h2" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
