import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaPinterestP, FaYoutube } from "react-icons/fa";
import type { IconType } from "react-icons";
import Container from "@/components/common/Container";
import Ornament from "@/components/common/Ornament";
import Logo from "@/components/layout/Logo";
import type { ContactInfoData, FooterData, SiteData, SocialLink } from "@/types/template.type";

interface FooterProps {
  data: FooterData;
  contact: ContactInfoData;
  site: SiteData;
}

const SOCIAL_ICONS: Record<SocialLink["icon"], IconType> = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  pinterest: FaPinterestP,
  youtube: FaYoutube,
};

/** Site footer: brand, quick links, categories, contact details and socials. */
export default function Footer({ data, contact, site }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="theme-emerald relative bg-ink-2">
      <div className="gold-rule absolute inset-x-0 top-0" aria-hidden="true" />
      <Container className="pt-16 pb-8 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Logo src={site.logo} alt={`${site.name} logo`} className="w-48" />
            <p className="mt-6 max-w-sm text-sm text-muted">{data.description}</p>
            <ul className="mt-7 flex gap-3">
              {data.socialLinks.map((s) => {
                const Icon = SOCIAL_ICONS[s.icon];
                return (
                  <li key={s.id}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-line text-gold-light transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label={data.quickLinksTitle}>
            <h2 className="font-display text-2xl text-gold-light">{data.quickLinksTitle}</h2>
            <ul className="mt-5 space-y-2.5">
              {data.quickLinks.map((l) => (
                <li key={l.id}>
                  <Link href={l.url} className="link-underline text-sm text-muted transition-colors hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={data.categoriesTitle}>
            <h2 className="font-display text-2xl text-gold-light">{data.categoriesTitle}</h2>
            <ul className="mt-5 space-y-2.5">
              {data.categories.map((l) => (
                <li key={l.id}>
                  <Link href={l.url} className="link-underline text-sm text-muted transition-colors hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-2xl text-gold-light">{data.contactTitle}</h2>
            <address className="mt-5 space-y-4 text-sm not-italic text-muted">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{contact.address.join(", ")}</span>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={contact.phoneHref} className="hover:text-ivory">{contact.phone}</a>
              </p>
              <p className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="break-all hover:text-ivory">{contact.email}</a>
              </p>
              <p className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {contact.hours.map((h) => (
                    <span key={h.id} className="block">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </span>
              </p>
            </address>
            <p className="mt-4 text-xs text-gold-antique">{contact.notice}</p>
          </div>
        </div>

        <Ornament className="mt-14 justify-center" />

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line/50 px-12 pt-6 text-center text-xs text-muted md:flex-row md:px-14 md:text-left">
          <div className="flex flex-wrap items-baseline justify-center gap-x-1 gap-y-2 md:justify-start">
            <p>{data.copyright.replace("{year}", String(year))}</p>
            <p>
              {data.credit.prefix}{" "}
              <a href={data.credit.url} className="font-bold text-gold-light underline-offset-4 hover:underline">
                {data.credit.label}
              </a>
            </p>
          </div>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {data.legalLinks.map((link) => (
                <li key={link.id}>
                  <Link href={link.url} className="link-underline transition-colors hover:text-ivory">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
