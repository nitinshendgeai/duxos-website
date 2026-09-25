import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/components/sections/hero";
import { BusinessProblems } from "@/components/sections/business-problems";
import { WhyDuxos } from "@/components/sections/why-duxos";
import { CoreModules } from "@/components/sections/core-modules";
import { Industries } from "@/components/sections/industries";
import { EnterpriseFeatures } from "@/components/sections/enterprise-features";
import { AiCopilot } from "@/components/sections/ai-copilot";
import { OurApps } from "@/components/sections/our-apps";
import { Cta } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <Hero />
        <BusinessProblems />
        <WhyDuxos />
        <CoreModules />
        <Industries />
        <EnterpriseFeatures />
        <AiCopilot />
        <OurApps />
        <Cta />
      </main>
      <SiteFooter />
    </>
  );
}
