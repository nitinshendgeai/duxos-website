import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/common/container";
import { GlowOrb, GridBackground } from "@/components/common/grid-background";
import { Reveal } from "@/components/common/reveal";
import { AnimatedBars } from "@/components/common/animated-bars";
import { AnimatedStats } from "@/components/common/animated-stats";
import { siteConfig } from "@/config/site";

const barHeights = [40, 65, 45, 80, 55, 90, 70, 100, 60, 85, 50, 75];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
      <GridBackground />
      <GlowOrb className="top-[-8rem] left-1/2 -translate-x-1/2" />

      <Container className="relative flex flex-col items-center text-center">
        <Badge
          variant="outline"
          className="border-brand/30 bg-background/60 text-brand h-auto rounded-full px-3 py-1 backdrop-blur-sm"
        >
          AI-Powered Business Operating System
        </Badge>

        <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          One Platform. Every Operation.
        </h1>

        <p className="text-muted-foreground mt-6 max-w-2xl text-lg text-balance sm:text-xl">
          DuxOS replaces Excel sheets, WhatsApp groups, paper registers, and a dozen disconnected
          tools with one platform — built for teams who work on the ground, not just behind a desk.
        </p>

        <div className="mt-10 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            className="h-11 px-6 text-base"
            render={
              <a href={siteConfig.links.haulLedger} target="_blank" rel="noreferrer noopener" />
            }
          >
            Open Haul Ledger
            <ArrowUpRight aria-hidden="true" />
          </Button>
          <Button
            size="lg"
            className="h-11 px-6 text-base"
            render={
              <a href={siteConfig.links.societyErp} target="_blank" rel="noreferrer noopener" />
            }
          >
            Open Society ERP
            <ArrowUpRight aria-hidden="true" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-11 px-6 text-base"
            render={<a href="#modules" />}
          >
            Explore Platform
          </Button>
        </div>

        <Reveal delay={0.15} className="mt-20 w-full max-w-4xl">
          <DashboardPreview />
        </Reveal>
      </Container>
    </section>
  );
}

function DashboardPreview() {
  return (
    <div
      aria-hidden="true"
      className="ring-foreground/10 bg-card/60 rounded-2xl p-2 shadow-2xl ring-1 shadow-black/20 backdrop-blur"
    >
      <div className="bg-card ring-foreground/10 overflow-hidden rounded-xl ring-1">
        <div className="border-border/60 flex items-center justify-between border-b px-5 py-3">
          <span className="text-muted-foreground font-mono text-xs">app.duxos.in/overview</span>
          <span className="text-muted-foreground flex items-center gap-1.5 font-mono text-xs">
            <span className="bg-highlight animate-glow-pulse size-1.5 rounded-full" />
            Live
          </span>
        </div>
        <AnimatedStats />
        <div className="border-border/60 flex items-center justify-between border-t px-5 pt-4">
          <span className="text-muted-foreground text-xs font-medium">
            Revenue across active contracts
          </span>
          <span className="text-muted-foreground text-xs">Last 12 weeks</span>
        </div>
        <AnimatedBars heights={barHeights} />
      </div>
    </div>
  );
}
