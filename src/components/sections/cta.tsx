import { ArrowRight } from "lucide-react";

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
                Talk to our team about which modules fit how you operate today — and what replacing
                the spreadsheets, chats, and paper trail could change.
              </p>
              <div className="mt-2 flex flex-col items-center gap-3">
                <Button
                  size="lg"
                  className="h-11 px-6 text-base"
                  render={<a href={`mailto:${siteConfig.contactEmail}`} />}
                >
                  Book a Demo
                  <ArrowRight
                    aria-hidden="true"
                    className="transition-transform group-hover/button:translate-x-0.5"
                  />
                </Button>
                <p className="text-muted-foreground text-sm">
                  No commitment — just a walkthrough of your operation on DuxOS.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
