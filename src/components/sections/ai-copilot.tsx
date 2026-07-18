import { Bot, MessagesSquare, Sparkles, Zap } from "lucide-react";

import { Container } from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import { GlowOrb } from "@/components/common/grid-background";

const capabilities = [
  {
    title: "Understands your operations data",
    description:
      "Not a generic assistant bolted onto a dashboard. It reasons over your live fleet, project, and financial records.",
    icon: Sparkles,
  },
  {
    title: "Answers across every module",
    description:
      "One question can span trips, invoices, and compliance records at once — because it all lives in the same system.",
    icon: MessagesSquare,
  },
  {
    title: "Takes action, not just answers",
    description:
      "Draft a work order, flag an overdue invoice, or assign a task — right from the conversation, not a separate screen.",
    icon: Zap,
  },
];

const serviceRows = [
  { vehicle: "MH12 AB 4521", due: "Due tomorrow", cost: "₹8,200" },
  { vehicle: "MH14 CD 7788", due: "Due in 3 days", cost: "₹5,400" },
  { vehicle: "GJ05 EF 1290", due: "Due in 5 days", cost: "₹12,000" },
];

export function AiCopilot() {
  return (
    <section
      id="ai-copilot"
      aria-labelledby="copilot-heading"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <GlowOrb className="top-1/3 right-[-10rem]" />
      <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <Reveal className="flex flex-col gap-8">
          <span className="text-brand font-mono text-xs font-medium tracking-widest uppercase">
            AI Operations Copilot
          </span>
          <h2
            id="copilot-heading"
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Ask your business a question. Get a real answer.
          </h2>
          <p className="text-muted-foreground text-lg text-balance">
            DuxOS Copilot sits on top of every module — fleet, finance, HR, compliance — so it can
            answer questions no dashboard was built to answer, and take action when you ask it to.
          </p>

          <div className="flex flex-col gap-6">
            {capabilities.map((capability) => (
              <div key={capability.title} className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-lg">
                  <capability.icon className="size-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold tracking-tight">{capability.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {capability.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <CopilotMockup />
        </Reveal>
      </Container>
    </section>
  );
}

function CopilotMockup() {
  return (
    <div
      aria-hidden="true"
      className="ring-foreground/10 bg-card overflow-hidden rounded-2xl shadow-2xl ring-1 shadow-black/20"
    >
      <div className="border-border/60 flex items-center gap-2 border-b px-5 py-4">
        <div className="bg-primary/10 text-primary flex size-7 items-center justify-center rounded-md">
          <Bot className="size-4" />
        </div>
        <span className="text-sm font-medium">DuxOS Copilot</span>
        <span className="bg-highlight animate-glow-pulse ml-auto size-1.5 rounded-full" />
      </div>

      <div className="flex flex-col gap-4 p-5">
        <div className="bg-muted ml-auto max-w-[85%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm">
          Which vehicles are due for maintenance this week, and what will it cost?
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm leading-relaxed">
            3 vehicles are due for service this week, totaling an estimated{" "}
            <span className="font-medium">₹25,600</span>.
          </p>

          <div className="border-border/60 divide-border/60 divide-y overflow-hidden rounded-lg border">
            {serviceRows.map((row) => (
              <div
                key={row.vehicle}
                className="flex items-center justify-between px-4 py-2.5 text-sm"
              >
                <div className="flex flex-col">
                  <span className="font-mono text-xs font-medium">{row.vehicle}</span>
                  <span className="text-muted-foreground text-xs">{row.due}</span>
                </div>
                <span className="font-mono text-sm">{row.cost}</span>
              </div>
            ))}
          </div>

          <span className="bg-primary/10 text-primary w-fit rounded-lg px-3 py-2 text-xs font-medium">
            Schedule all 3 services →
          </span>
        </div>
      </div>
    </div>
  );
}
