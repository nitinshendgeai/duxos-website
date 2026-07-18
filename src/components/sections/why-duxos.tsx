import { Container } from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";

const reasons = [
  {
    number: "01",
    title: "One system of record",
    description:
      "Every module — from a driver's trip log to the CFO's ledger — reads and writes to the same data. No exports, no reconciliation, no version conflicts.",
  },
  {
    number: "02",
    title: "AI with nothing to guess at",
    description:
      "Ask about an overdue invoice, a delayed site, or a driver's service history — the answer is instant, because the data was never scattered to begin with.",
  },
  {
    number: "03",
    title: "Built for the field and the office",
    description:
      "From a driver clocking in at a job site to a finance lead closing the month, it's the same platform — not five different logins for five different teams.",
  },
  {
    number: "04",
    title: "Set up right from the first company",
    description:
      "Multi-company, multi-branch, and multi-tenant support, role-based access, and full audit trails aren't afterthoughts. They're how DuxOS is built.",
  },
];

export function WhyDuxos() {
  return (
    <section id="why-duxos" aria-labelledby="why-heading" className="py-24 sm:py-32">
      <Container className="grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <span className="text-brand font-mono text-xs font-medium tracking-widest uppercase">
            Why DuxOS
          </span>
          <h2
            id="why-heading"
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Built to run the whole business, not one department
          </h2>
          <p className="text-muted-foreground text-lg text-balance">
            DuxOS isn&rsquo;t fleet software with an ERP bolted on, or an ERP with a tracking module
            tacked on. It&rsquo;s one platform, designed from the ground up for businesses that run
            on operations.
          </p>
        </div>

        <div className="flex flex-col">
          {reasons.map((reason, i) => (
            <Reveal key={reason.number} delay={i * 0.05}>
              <div className="border-border/60 group hover:bg-card -mx-4 flex gap-6 rounded-xl border-t px-4 py-8 transition-colors duration-300 first:border-t-0 first:pt-0">
                <span className="text-muted-foreground/40 group-hover:text-brand font-mono text-sm transition-colors duration-300">
                  {reason.number}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold tracking-tight">{reason.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {reason.description}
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
