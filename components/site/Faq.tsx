import { FAQ } from "@/lib/site/faq";

/** Home-page FAQ: first answer open, the rest one click away. */
export default function Faq() {
  return (
    <section className="sec faq" id="faq" aria-labelledby="faq-h">
      <div className="sec-in col">
        <h2 id="faq-h">बारम्बार सोधिने प्रश्न</h2>
        <div className="faq-list">
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
