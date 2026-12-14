import type { Metadata } from "next";
import PageShell from "@/components/site/PageShell";
import HistoryPage from "@/components/history/HistoryPage";
import HeritageRoute from "@/components/site/HeritageRoute";

export const metadata: Metadata = {
  title: "इतिहास",
  description: "घृतकौशिक गोत्रीय बराल वंशको उत्पत्ति, चार थर, हस्तलिखित वंशवृक्ष र फैलावट — प्रमाणको स्तरसहित।",
};

export default function Page() {
  return (
    <PageShell active="history">
      <HistoryPage />
      <HeritageRoute />
    </PageShell>
  );
}
