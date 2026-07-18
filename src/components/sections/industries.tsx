import { Factory, HardHat, Route, Truck, Warehouse, Wrench } from "lucide-react";

import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

const industries = [
  {
    title: "Construction",
    description: "Track sites, contracts, and equipment from groundbreaking to handover.",
    icon: HardHat,
  },
  {
    title: "Fleet & Logistics",
    description: "Know where every vehicle and driver is, and what every trip costs.",
    icon: Truck,
  },
  {
    title: "Manufacturing",
    description: "Connect production, inventory, and finance so nothing runs blind.",
    icon: Factory,
  },
  {
    title: "Infrastructure",
    description: "Keep multi-year projects on schedule across every site and vendor.",
    icon: Route,
  },
  {
    title: "Equipment Rental",
    description: "See utilization, maintenance, and billing for every asset you rent out.",
    icon: Wrench,
  },
  {
    title: "Facility Management",
    description: "Run maintenance, compliance, and vendor work across every property.",
    icon: Warehouse,
  },
];

export function Industries() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="border-border/60 border-y py-24 sm:py-32"
    >
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Industries we serve"
          title={<span id="industries-heading">Where a spreadsheet was never enough</span>}
          description="From construction sites to distribution fleets, DuxOS runs where the work actually happens — not just where the paperwork gets filed."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, i) => (
            <Reveal key={industry.title} delay={i * 0.04}>
              <div className="card-interactive bg-card flex h-full flex-col gap-4 rounded-2xl p-6 ring-1">
                <div className="icon-tile">
                  <industry.icon className="size-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold tracking-tight">{industry.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {industry.description}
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
