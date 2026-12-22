import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FullLogo } from "@/components/brand/logo";
import { EnquiryLink } from "@/components/ui/enquiry-context";
import { cn } from "@/lib/cn";
import { contact, nav, socials } from "@/lib/content";

export function Footer({ home = false }: { home?: boolean }) {
  const prefix = home ? "" : "/";
  const links = socials.filter((social) => social.href);

  return (
    <footer
      className={cn("dusk relative isolate z-40", home && "fold-glow -mt-(--fold) overflow-hidden rounded-tl-(--fold)")}
    >
      <div className="wrap grid gap-12 py-14 lg:grid-cols-[1.6fr_1fr_1fr] lg:py-16">
        <div>
          <FullLogo className="h-auto w-[min(24rem,100%)]" />
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-6 text-lg font-semibold lg:grid-cols-1">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`${prefix}#${item.id}`} className="block py-1.5 underline-offset-4 hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <Link href="/join" className="block py-1.5 underline-offset-4 hover:underline">
                Become an artisan
              </Link>
            </li>
          </ul>
        </nav>
        <div className="space-y-3 text-lg">
          <p className="flex items-center gap-3">
            <MapPin size={20} className="text-gold" aria-hidden="true" /> {contact.location}
          </p>
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3 underline-offset-4 hover:underline">
              <Mail size={20} className="text-gold" aria-hidden="true" /> {contact.email}
            </a>
          )}
          {contact.phone && (
            <a
              href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
              className="flex items-center gap-3 underline-offset-4 hover:underline"
            >
              <Phone size={20} className="text-gold" aria-hidden="true" /> {contact.phone}
            </a>
          )}
          <EnquiryLink
            intent="contact"
            className="flex items-center gap-3 font-semibold underline-offset-4 hover:underline"
          >
            <Mail size={20} className="text-gold" aria-hidden="true" /> Send us a message
          </EnquiryLink>
          {links.length > 0 && (
            <ul className="flex flex-wrap gap-x-5 pt-3 font-semibold">
              {links.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href ?? undefined}
                    rel="noopener"
                    className="block py-1.5 underline-offset-4 hover:underline"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-white/20 py-6 text-sm sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} BasaPhambili</p>
        <p>
          Documentary photographs from across Africa. The people in them are not BasaPhambili artisans.{" "}
          <Link href="/credits" className="font-semibold underline underline-offset-4">
            Photo credits
          </Link>
        </p>
      </div>
    </footer>
  );
}
