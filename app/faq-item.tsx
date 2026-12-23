/** A question of the FAQ, folded: a row that turns black once open. */
export function FaqItem({ question, answer }: { question: string; answer: string }) {
  return (
    <details className="faq-item">
      <summary>
        <span className="h4">{question}</span>
        <span className="faq-icon" aria-hidden="true" />
      </summary>
      <p className="faq-answer">{answer}</p>
    </details>
  );
}
