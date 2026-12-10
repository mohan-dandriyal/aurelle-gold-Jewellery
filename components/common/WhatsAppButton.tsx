import { FaWhatsapp } from "react-icons/fa";
import { cn, whatsappLink } from "@/lib/utils";

interface WhatsAppButtonProps {
  number: string;
  text: string;
  label?: string;
  variant?: "inline" | "floating";
  className?: string;
}

/** Opens WhatsApp click-to-chat with a pre-filled message. */
export default function WhatsAppButton({ number, text, label = "WhatsApp Us", variant = "inline", className }: WhatsAppButtonProps) {
  const href = whatsappLink(number, text);
  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={cn(
          "fixed bottom-5 left-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-gold/60 bg-ink/90 text-gold-light backdrop-blur transition-colors hover:bg-gold hover:text-ink",
          className
        )}
      >
        <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cn("btn-gold", className)}>
      <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}
