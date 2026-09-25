import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import { GridBackground } from "@/components/common/grid-background";
import { siteConfig } from "@/config/site";

export function Cta() {
  return (
    <section id="cta" aria-labelledby="cta-heading" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="ring-primary/15 from-primary/20 via-card to-card relative overflow-hidden rounded-3xl bg-gradient-to-br px-8 py-20 text-center ring-1 sm:px-16">
            <GridBackground className="opacity-60" />
            <div
              aria-hidden="true"
              className="bg-brand/40 pointer-events-none absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="bg-highlight/25 pointer-events-none absolute right-0 bottom-0 h-64 w-64 translate-x-1/4 translate-y-1/4 rounded-full blur-[100px]"
            />
            <div className="relative flex flex-col items-center gap-6">
              <h2
                id="cta-heading"
                className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
              >
                One platform. Every operation.
                <br className="hidden sm:block" /> Ready when you are.
              </h2>
              <p className="text-muted-foreground max-w-xl text-lg text-balance">
                Haul Ledger and DUX OS Society ERP are live today — open either one and see DuxOS
                running on a real operation.
              </p>
              <div className="mt-2 flex flex-col items-center gap-3">
                <div className="flex flex-col items-center gap-3 sm:flex-row">
                  <Button
                    size="lg"
                    className="h-11 px-6 text-base"
                    render={
                      <a
                        href={siteConfig.links.haulLedger}
                        target="_blank"
                        rel="noreferrer noopener"
                      />
                    }
                  >
                    Open Haul Ledger
                    <ArrowUpRight aria-hidden="true" />
                  </Button>
                  <Button
                    size="lg"
                    className="h-11 px-6 text-base"
                    render={
                      <a
                        href={siteConfig.links.societyErp}
                        target="_blank"
                        rel="noreferrer noopener"
                      />
                    }
                  >
                    Open Society ERP
                    <ArrowUpRight aria-hidden="true" />
                  </Button>
                </div>
                <p className="text-muted-foreground text-sm">
                  No meeting to book — just open the app. Prefer to talk first? Email{" "}
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="text-foreground underline underline-offset-4"
                  >
                    {siteConfig.contactEmail}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
