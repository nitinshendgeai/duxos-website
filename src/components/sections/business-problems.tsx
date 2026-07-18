import { FileSpreadsheet, MessageCircleWarning, Puzzle, ScrollText } from "lucide-react";

import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

const problems = [
  {
    title: "Excel sheets that are already outdated",
    description:
      "Data lives in a dozen files, owned by a dozen people, updated on a dozen different schedules. By the time anyone compiles it, it's already wrong.",
    icon: FileSpreadsheet,
  },
  {
    title: "WhatsApp and phone calls running your operations",
    description:
      "Site updates, driver check-ins, and approvals happen over chat threads and calls no one can search, audit, or hold anyone accountable to.",
    icon: MessageCircleWarning,
  },
  {
    title: "Paper registers as the system of record",
    description:
      "Attendance, maintenance logs, and compliance checklists exist on paper — until they're lost, damaged, or simply never filled in.",
    icon: ScrollText,
  },
  {
    title: "Software that doesn't talk to each other",
    description:
      "A fleet tool here, an accounting tool there, a separate HR system on top — none of it connected, so leadership never sees the full picture.",
    icon: Puzzle,
  },
];

export function BusinessProblems() {
  return (
    <section aria-labelledby="problems-heading" className="py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="The reality"
          title={<span id="problems-heading">Your business outgrew the tools running it</span>}
          description="Most operations-heavy businesses run on a patchwork that was never built to scale — and it shows up as delays, blind spots, and decisions made on stale information."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {problems.map((problem, i) => (
            <Reveal key={problem.title} delay={i * 0.05}>
              <div className="card-interactive bg-card flex h-full flex-col gap-4 rounded-2xl p-6 ring-1">
                <div className="bg-muted text-muted-foreground flex size-10 items-center justify-center rounded-lg">
                  <problem.icon className="size-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold tracking-tight">{problem.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {problem.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
