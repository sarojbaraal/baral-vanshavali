import Link from "next/link";
import { TourLink } from "./SiteTour";
import "./site.css";
import { Logo } from "./SiteNav";

export const CONTACT_EMAIL = "vanshavali@sarojbaral.com.np";

export default function SiteFooter() {
  return (
    <footer className="sf">
      <div className="sf-in">
        <div className="sf-brand">
          <Logo size={56} />
          <p>
            <b>बराल वंशावली</b>
            <span>पुर्खाको पहिचान, संस्कार र परम्परा आगामी पुस्तासम्म।</span>
          </p>
        </div>
        <nav aria-label="फुटर मेनु" className="sf-cols">
          <div className="sf-col">
            <h2>खोज्नुहोस्</h2>
            <Link href="/history">इतिहास</Link>
            <Link href="/app?tab=tree">वंशवृक्ष</Link>
            <Link href="/app?tab=fam">सदस्य</Link>
          </div>
          <div className="sf-col">
            <h2>सहयोग</h2>
            <Link href="/faq">प्रश्नोत्तर</Link>
            <TourLink />
            <Link href="/contact">सम्पर्क</Link>
          </div>
        </nav>
        <div className="sf-contact">
          <h2>सम्पर्क</h2>
          <p>कुनै जानकारी थप्न, सच्याउन वा प्रश्न सोध्न लेख्नुहोस्।</p>
          <a className="sf-mail" href={`mailto:${CONTACT_EMAIL}`}>✉ {CONTACT_EMAIL}</a>
        </div>
      </div>
      <p className="sf-note">
        इतिहास खण्डका हस्तलिखित कागज सक्कल स्क्यान हुन्। लगइन अघि गृहपृष्ठमा देखिने नमुना चित्र भने काल्पनिक हो।
      </p>
    </footer>
  );
}
