import { JsonLd } from "@/components/JsonLd";
import { faqJsonLd, rankingGuide } from "@/lib/ranking";

export function RankingGuide({ path }: { path: string }) {
  const guide = rankingGuide(path);
  if (!guide) return null;

  return (
    <section className="mt-10 rounded-3xl border border-line bg-paper p-6 sm:p-8">
      <JsonLd data={faqJsonLd(guide.faq)} />
      <h2 className="serif text-3xl">{guide.heading}</h2>
      <div className="mt-4 space-y-4 text-sm leading-7 text-ink-soft sm:text-base">
        {guide.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-8">
        <h3 className="serif text-2xl">{guide.faq.question}</h3>
        <p className="mt-3 text-sm leading-7 text-ink-soft sm:text-base">{guide.faq.answer}</p>
      </div>
    </section>
  );
}
