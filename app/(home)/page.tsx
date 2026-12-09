import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import MemberHero from "@/components/site/MemberHero";
import MemberDash from "@/components/site/MemberDash";
import Faq from "@/components/site/Faq";
import SiteTour from "@/components/site/SiteTour";
import { tornPath } from "./torn";
import { BASIS, GOTRA_SURNAMES, IDENTITY } from "@/lib/vansh/intro";

const ROUTE = ["कन्नौज", "कुमाउँ", "जुम्ला (सिञ्जा)", "अछाम (बारला)", "कास्की · लमजुङ", "सिन्धुली · धनकुटा", "ताप्लेजुङ · तराई · प्रवास"];

const GLOSS: { t: string; d: string }[] = [
  { t: "गोत्र", d: "एउटै मूल ऋषिबाट चलेको पुरुष-वंशको पहिचान। एउटै गोत्रका सदस्य आपसमा दाजुभाइ-दिदीबहिनी मानिन्छन्।" },
  { t: "प्रवर / त्रिप्रवर", d: "गोत्रसँग जोडिएका प्रसिद्ध ऋषिहरूको नामावली; तीन ऋषिको नाम भए त्रिप्रवर।" },
  { t: "वेद र शाखा", d: "परिवारले परम्परादेखि पढ्ने वेद र त्यसको पाठ-परम्परा।" },
  { t: "वाजसनेयी", d: "शुक्ल यजुर्वेदको संहिता; यसका दुई पाठ-परम्परा छन् — माध्यान्दिन र काण्व।" },
  { t: "माध्यान्दिन", d: "वाजसनेयी संहिताको सबैभन्दा प्रचलित शाखा।" },
  { t: "बिर्ता", d: "राज्यले सेवा वा विद्वत्ताको सम्मानमा दिएको, कर नलाग्ने जग्गा।" },
]; 

// Four promises under the hero. Wording sticks to what the site really does.
const PROMISES: { h: string; p: string; icon: React.ReactNode }[] = [
  {
    h: "प्रमाणको स्तरसहित",
    p: "इतिहासका हरेक दाबीमा हस्तलिखित कागज, बाहिरी स्रोत वा परम्परा — कुन आधार हो भनेर लेखिएको छ।",
    icon: (
      <>
        <path d="M24 6 8 12v11c0 10 7 16 16 19 9-3 16-9 16-19V12L24 6z" />
        <path d="m17 24 5 5 9-10" />
      </>
    ),
  },
  {
    h: "परिवारलाई जोड्ने पुल",
    p: "टाढा परेका नातालाई वंशवृक्षमा फेरि भेट्ने र जोड्ने माध्यम।",
    icon: (
      <>
        <circle cx="17" cy="16" r="5" />
        <circle cx="32" cy="18" r="4" />
        <path d="M8 38c0-6 4-10 9-10s9 4 9 10M28 38c0-4 2-7 6-7s6 3 6 7" />
      </>
    ),
  },
  {
    h: "इतिहासको संरक्षण",
    p: "हस्तलिखित वंशवृक्ष स्क्यान गरेर राखिएको छ, आगामी पुस्ताले पढ्न पाउने गरी।",
    icon: (
      <>
        <path d="M6 12c6-3 12-3 18 1 6-4 12-4 18-1v26c-6-3-12-3-18 1-6-4-12-4-18-1V12z" />
        <path d="M24 13v26" />
      </>
    ),
  },
  {
    h: "जहाँ भए पनि, सधैँ संगै",
    p: "देश-विदेशमा रहेका बराल परिवार एकै ठाउँमा।",
    icon: (
      <>
        <circle cx="24" cy="24" r="17" />
        <path d="M7 24h34M24 7c-6 5-6 29 0 34M24 7c6 5 6 29 0 34" />
      </>
    ),
  },
];

const FEATURES: { h: string; p: string }[] = [
  { h: "वंशवृक्ष चार्ट", p: "पूरा पुस्ताको वंशवृक्ष चार्ट यहाँ राखिएको छ। स्वीकृत सदस्यले पुस्ताअनुसार रुख हेर्न, खोज्न र आफ्नो स्थानसम्म पुग्न सक्छन्।" },
  { h: "परिवार र शाखा", p: "बुबा-आमा, जीवनसाथी, छोराछोरी, दिदिभिनाजु, भान्जाभान्जी, मावली र अन्य नाताको सूची एकै ठाउँमा देखिन्छ।" },
  { h: "सच्याउन अनुरोध", p: "गलत वा छुटेको विवरण देखे सच्याउन वा थप्न अनुरोध पठाउन सकिनेछ; त्यसलाई एडमिनले जाँचेर स्वीकार गरेपछि वेबसाइटमा देखिन्छ।" },
  { h: "फोटो र अन्य कागजात", p: "आफ्नो फोटो र हस्तलिखित कृति वा अन्य कागजात आफ्नो प्रोफाइलमा पुस्तान्तरणको लागि अनन्तकाल सम्म सुरक्षित राख्न मिल्ने।" },
  { h: "चार्ट डाउनलोड", p: "आफ्नो शाखाको वंशवृक्षको भित्ते चार्ट र वंशावली प्रिन्ट वा डाउनलोड गर्न मिल्नेछ।" },
  { h: "इन्टरनेट नचाहिने", p: "एप इन्स्टल गरेपछि पछिल्लो डाटा अफलाइन हुँदा पनि हेर्न, सम्पादन गर्न र थप्न मिल्ने, अनलाइन भएपछि सञ्चित र सम्पादन गरिएका डेटा आफैं सर्भरमा जाने।" },
];

function Band({ cls }: { cls: string }) {
  return (
        <div className={"band " + cls} aria-label="यो साइटका चार आधार">
      <svg className="torn" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d={tornPath(1440, 80, 40, 18, 16, 11)} fill="#313d24" opacity=".35" transform="translate(0 -5)" />
        <path d={tornPath(1440, 80, 40, 16, 14, 3)} fill="#313d24" />
      </svg>
      <ul className="promises">
        {PROMISES.map((x) => (
          <li key={x.h}>
            <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="#d9b36a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {x.icon}
            </svg>
            <div>
              <h2>{x.h}</h2>
              <p>{x.p}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomePage() {
  return (
    <PageShell active="home">
      <section className="hero" aria-labelledby="hero-h">
        <MemberHero>
        <div className="hero-in">
          <div className="hero-copy">
            <p className="orn">
              <span aria-hidden="true" /> हाम्रो इतिहास, हाम्रो पहिचान <span aria-hidden="true" />
            </p>
            <h1 id="hero-h">
              बराल
              <br />
              वंशावली
            </h1>
            <p className="rule" aria-hidden="true"><i /></p>
            <p className="intro">
              हाम्रो पुर्खाहरुले निर्माण गर्नुभएको पहिचान, संस्कार र परम्पराको सम्पूर्ण विवरणलाई संरक्षण गर्दै आगामी पुस्तासम्म पुर्‍याउने हाम्रो सामूहिक प्रयास।
            </p>
            <div className="row">
              <Link className="btn" href="/app?tab=tree">वंशावली हेर्नुहोस्</Link>
              <Link className="btn ghost" href="/history">हाम्रा पुस्ताहरु बुझ्नुहोस्</Link>
            </div>
            <p className="ai-note">
              तलको चित्रमा देखिएका व्यक्ति काल्पनिक हुन्, वास्तविक पुर्खा वा सदस्य होइनन्।
            </p>
          </div>
          <figure className="hero-art">
            <Image
              src="/home/hero.webp"
              alt="काल्पनिक चित्र: पुस्ताअनुसार सजाइएका पुराना फोटोका फ्रेम, पछाडि फैलिएको रूख, र तल खुला वंशावली-पुस्तक"
              width={906}
              height={772}
              priority
              unoptimized
            />
            <span className="ai-badge">यहाँ देखिएका व्यक्ति काल्पनिक हुन्</span>
          </figure>
        </div>
        </MemberHero>
        <Band cls="band-top" />
      </section>

      <MemberDash />

      <section className="sec glimpse" aria-labelledby="g-h">
        <div className="sec-in">
          <div className="g-copy">
            <h2 id="g-h">इतिहासको एक झलक</h2>
            <p className="lede">
              बराल पुर्खा कन्नौजबाट कुमाउँ हुँदै जुम्लाको सिञ्जा आए, अनि अछामको &lsquo;बारला&rsquo; गाउँ बिर्ता पाएपछि बराल थर चल्यो भन्ने वंशावलीगत कथन छ। वि.सं. २०३४ मा पं. शिवराज शर्माले काशीमा पहिलो लिखित वंशवृक्ष तयार गर्नुभयो।
            </p>
            <ol className="route-mini" aria-label="बसाइँको क्रम (वंशावलीगत कथन)">
              {ROUTE.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ol>
            <ul className="mini">
              {IDENTITY.filter((x) => ["गोत्र", "वेद", "प्रवर", "थरको स्रोत"].includes(x.k)).map((x) => (
                <li key={x.k}>
                  <b>{x.k}:</b> {x.v} <span className={"basis b-" + x.b} title={BASIS[x.b].t}>{BASIS[x.b].l}</span>
                </li>
              ))}
              <li><b>साझा गोत्र भएका थर:</b> {GOTRA_SURNAMES.join(", ")} <span className="basis b-web" title={BASIS.web.t}>{BASIS.web.l}</span></li>
              <li><b>कुलदेवता:</b> मष्टदेवता, विन्ध्यवासिनी तथा परम्परागत कुलदेवता</li>
              <li><b>पुस्ता:</b> चौधौँ शताब्दीका अनुक्रम दुवेदेखि सुरु</li>
            </ul>
            <details className="gloss">
              <summary>शब्द के हो? (गोत्र, प्रवर, वाजसनेयी…)</summary>
              <dl>
                {GLOSS.map((g) => (
                  <div key={g.t}>
                    <dt>{g.t}</dt>
                    <dd>{g.d}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <Link className="btn" href="/history">पूरा इतिहास पढ्नुहोस्</Link>
          </div>
          <figure className="g-art">
            <Image
              src="/vansh/baral-tree-root.jpg"
              alt="घृतकौशिक गोत्रीय बरालको मूल आधार — वि.सं. २०३४ को असली हस्तलिखित वंशवृक्ष"
              width={1200}
              height={2046}
              unoptimized
            />
            <span className="real-badge">हस्तलिखित</span>
            <figcaption>वि.सं. २०३४, काशी — पं. शिवराज शर्मा</figcaption>
          </figure>
        </div>
      </section>

      <section className="sec members" data-pub aria-labelledby="m-h">
        <div className="sec-in col">
          <h2 id="m-h">सदस्यका लागि के छ?</h2>
          <p className="lede">इतिहास सबैका लागि खुला छ। परिवारको व्यक्तिगत विवरण भने लगइन गरेका सदस्यले आफ्नो भूमिकाअनुसार देख्छन्।</p>
          <ul className="feat">
            {FEATURES.map((f) => (
              <li key={f.h}>
                <h3>{f.h}</h3>
                <p>{f.p}</p>
              </li>
            ))}
          </ul>
          <ol className="steps3" aria-label="दर्ता कसरी हुन्छ">
            <li><b>खाता बनाउनुहोस्</b><span>नाम, इमेल, र बुबा-हजुरबुबाको नाम भर्नुहोस्।</span></li>
            <li><b>इमेल पुष्टि गर्नुहोस्</b><span>इन्बक्स र स्पाम दुवै हेर्नुहोस्।</span></li>
            <li><b>एडमिनको स्वीकृति</b><span>वंशवृक्षमा मिलेपछि स्वीकृत हुन्छ; त्यसपछि साइट खुल्छ।</span></li>
          </ol>
          <div className="row">
            <Link className="btn" href="/app?mode=signup">नयाँ खाता बनाउनुहोस्</Link>
            <Link className="btn ghost" href="/app">पहिले नै खाता छ? लगइन</Link>
            <Link className="btn ghost" href="#faq">प्रश्न छ?</Link>
          </div>
        </div>
      </section>

      <Faq />
      <SiteTour />
    </PageShell>
  );
}
