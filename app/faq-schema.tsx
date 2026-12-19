import { FAQ } from "./content";

/** The FAQPage schema of the 19 questions, from our own copy only. */
export function FaqSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.groups
      .flatMap(({ items }) => items)
      .map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
  };
  return (
    <script
      type="application/ld+json"
      // Built from our own copy, never from user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
