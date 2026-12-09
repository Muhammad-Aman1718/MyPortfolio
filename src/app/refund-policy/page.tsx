import { LEGAL_PAGES } from "@/constants/constant";
import { pageMeta } from "@/lib/seo";
import LegalPage from "@/components/content/LegalPage";

export const metadata = pageMeta({ ...LEGAL_PAGES.refund, title: LEGAL_PAGES.refund.metaTitle ?? LEGAL_PAGES.refund.title });

export default function Page() {
  return <LegalPage content={LEGAL_PAGES.refund} />;
}
