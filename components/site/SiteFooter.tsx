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
          <Logo size={44} />
          <p>
            <b>बराल वंशावली</b>
            <span>पुर्खाको पहिचान, संस्कार र परम्परा आगामी पुस्तासम्म।</span>
          </p>
        </div>
        <nav aria-label="फुटर मेनु" className="sf-links">
          <Link href="/history">इतिहास</Link>
          <Link href="/app?tab=tree">वंशवृक्ष</Link>
          <Link href="/app?tab=fam">सदस्य</Link>
          <Link href="/faq">प्रश्नोत्तर</Link>
          <TourLink />
          <Link href="/contact">सम्पर्क</Link>
        </nav>
        <p className="sf-mail">
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </div>
      <p className="sf-note">
        इतिहास खण्डका हस्तलिखित कागज सक्कल स्क्यान हुन्। लगइन अघि गृहपृष्ठमा देखिने नमुना चित्र भने काल्पनिक हो।
      </p>
    </footer>
  );
}
