import { BarChart3, Building2, Cloud, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

const clusters = [
  {
    title: "Mirrors how you're actually structured",
    icon: Building2,
    items: ["Multi Company", "Multi Branch", "Multi Tenant"],
  },
  {
    title: "Every action accounted for",
    icon: ShieldCheck,
    items: ["Role-Based Access", "Enterprise Security", "Audit Trail", "Activity Timeline"],
  },
  {
    title: "Infrastructure that scales with you",
    icon: Cloud,
    items: ["Cloud Native", "Mobile Friendly", "Scalable Architecture", "Workflow Automation"],
  },
  {
    title: "Decisions backed by live data",
    icon: BarChart3,
    items: ["Real-Time Dashboards", "Business Intelligence"],
  },
];

export function EnterpriseFeatures() {
  return (
    <section
      id="enterprise"
      aria-labelledby="enterprise-heading"
      className="border-border/60 border-y py-24 sm:py-32"
    >
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Enterprise ready"
          title={<span id="enterprise-heading">What your IT and compliance team will ask for</span>}
          description="Multi-entity structure, granular access control, and full auditability aren't premium add-ons here. They're there from the first company you set up."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {clusters.map((cluster, i) => (
            <Reveal key={cluster.title} delay={i * 0.05}>
              <div className="card-interactive bg-card flex h-full flex-col gap-4 rounded-2xl p-6 ring-1">
                <div className="icon-tile">
                  <cluster.icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight">{cluster.title}</h3>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {cluster.items.map((item) => (
                    <Badge
                      key={item}
                      variant="outline"
                      className="h-auto rounded-full px-2.5 py-1 font-normal"
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
