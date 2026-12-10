interface JsonLdProps {
  data: Record<string, unknown>;
}

/** Inline structured data (schema.org). */
export default function JsonLd({ data }: JsonLdProps) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
