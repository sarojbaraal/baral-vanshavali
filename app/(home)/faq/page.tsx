import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import { FAQ } from "@/lib/site/faq";

export const metadata: Metadata = {
  title: "प्रश्नोत्तर",
  description: "बराल वंशावली साइटबारे बारम्बार सोधिने प्रश्न र उत्तर।",
};

export default function Page() {
  return (
    <PageShell active="none">
      <div className="hist faqpg">
        <header className="ph">
          <h1>प्रश्नोत्तर</h1>
          <p className="lede">साइटबारे बारम्बार सोधिने प्रश्न। यहाँ नभएको प्रश्न भए सम्पर्क पृष्ठबाट सोध्न सकिन्छ।</p>
        </header>
        <div className="faq"><div className="faq-list">
          {FAQ.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div></div>
      </div>
    </PageShell>
  );
}
