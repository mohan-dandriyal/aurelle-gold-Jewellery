import Link from "next/link";
import Container from "@/components/common/Container";
import type { PolicyContentData } from "@/types/template.type";

export default function PolicyContent({ data }: { data: PolicyContentData }) {
  return (
    <section className="bg-ink-2 section-spacing">
      <Container>
        <article className="card-frame mx-auto max-w-3xl rounded-2xl border-t-2 border-t-gold-antique p-6 sm:p-10 lg:p-12">
          <p className="font-editorial text-2xl leading-relaxed text-ivory">{data.description}</p>
          {data.sections.map(({ id, heading, body }) => (
            <section key={id} aria-labelledby={id} className="mt-7 border-t border-line/60 pt-6">
              <h2 id={id} className="font-display text-2xl text-ivory">{heading}</h2>
              <p className="mt-3 leading-relaxed text-muted">{body}</p>
            </section>
          ))}
          <Link href={data.contactLink.url} className="btn-solid mt-8">
            {data.contactLink.label}
          </Link>
        </article>
      </Container>
    </section>
  );
}
