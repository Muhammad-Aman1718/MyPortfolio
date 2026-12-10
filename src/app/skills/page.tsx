import { COPY, PAGE_META, SKILL_GROUPS } from "@/constants/constant";
import { pageMeta } from "@/lib/seo";
import CtaPanel from "@/components/ui/CtaPanel";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import DailyStack from "@/components/skills/DailyStack";
import SkillsExplorer from "@/components/skills/SkillsExplorer";
import { breadcrumbs } from "@/lib/structuredData";
import JsonLd from "@/components/ui/JsonLd";

export const metadata = pageMeta(PAGE_META.skills);

export default function Skills() {
  const { hero, cta } = COPY.skills;

  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Skills", path: "/skills" }])} />
      <PageHero {...hero} />

      <div className="container-site pb-6">
        <Reveal variant="fade-up">
          <SkillsExplorer groups={SKILL_GROUPS} />
        </Reveal>
      </div>

      <DailyStack />

      <CtaPanel title={cta.title} description={cta.description} />
    </>
  );
}
