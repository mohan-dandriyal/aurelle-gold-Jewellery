import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import AnimatedSection from "@/components/animations/AnimatedSection";
import { FaWhatsapp } from "react-icons/fa";
import type { ContactInfoData } from "@/types/template.type";
import { cn, whatsappLink } from "@/lib/utils";

interface ContactInformationProps {
  contact: ContactInfoData;
  showHours?: boolean;
  layout?: "stack" | "cards";
}

/** Contact details (demo values come from common.contact in template.json). */
export default function ContactInformation({ contact, showHours = true, layout = "stack" }: ContactInformationProps) {
  const items = [
    { id: "phone", icon: Phone, title: "Call Us", value: contact.phone, href: contact.phoneHref },
    { id: "whatsapp", icon: FaWhatsapp, title: "WhatsApp", value: "Chat with our team", href: whatsappLink(contact.whatsappNumber, contact.whatsappDefaultText), external: true },
    { id: "email", icon: Mail, title: "Email", value: contact.email, href: `mailto:${contact.email}` },
    { id: "address", icon: MapPin, title: "Showroom", value: contact.address.join(", ") },
  ];

  const cards = layout === "cards";

  return (
    <div>
      <ul className={cn("grid gap-4", cards && "sm:grid-cols-2 xl:grid-cols-4")}>
        {items.map(({ id, icon: Icon, title, value, href, external }, index) => {
          const body = (
            <>
              <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/60 text-gold", cards && "bg-ink group-hover:bg-gold group-hover:text-ink motion-safe:transition-colors")}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-[0.2em] text-muted">{title}</span>
                <span className={cn("mt-1 block break-words text-ivory", cards && "font-display text-xl leading-snug")}>{value}</span>
              </span>
              {cards && href && <ArrowUpRight className="absolute right-5 top-5 size-4 text-gold motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1" aria-hidden="true" />}
            </>
          );
          const cls = cn(
            "flex items-start gap-4",
            cards && "group relative h-full min-h-36 flex-col rounded-2xl border border-line bg-gradient-to-br from-card via-card to-gold/10 p-5 shadow-sm transition-[border-color,box-shadow,transform] hover:border-gold-antique hover:shadow-lg motion-safe:hover:-translate-y-1",
          );
          const content = href ? (
            <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {body}
            </a>
          ) : (
            <div className={cls}>{body}</div>
          );
          return cards ? (
            <AnimatedSection key={id} as="li" delay={index * 0.08}>
              {content}
            </AnimatedSection>
          ) : (
            <li key={id}>{content}</li>
          );
        })}
      </ul>
      {showHours && (
        <div className={cn("mt-6", layout === "cards" && "hidden")}>
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted">
            <Clock className="h-4 w-4 text-gold" aria-hidden="true" /> Business Hours
          </p>
          <dl className="mt-3 space-y-1.5 text-sm">
            {contact.hours.map((h) => (
              <div key={h.id} className="flex justify-between gap-4 border-b border-line/40 pb-1.5">
                <dt className="text-muted">{h.days}</dt>
                <dd className="text-ivory">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <p className="mt-5 text-xs text-gold-antique">{contact.notice}</p>
    </div>
  );
}
