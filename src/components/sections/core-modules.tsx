import { Boxes, Building2, Landmark, Sparkles, Truck, UsersRound } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";

const categories = [
  {
    title: "See every vehicle, driver, and job in real time",
    icon: Truck,
    modules: [
      "Fleet Management",
      "Trip Management",
      "GPS Tracking",
      "Driver Management",
      "Work Allocation",
      "Maintenance",
    ],
  },
  {
    title: "Run sites and equipment like they're next door",
    icon: Building2,
    modules: ["Construction ERP", "Plant & Asset Management", "Contracts"],
  },
  {
    title: "Close the books without chasing anyone",
    icon: Landmark,
    modules: ["Billing", "Accounts Receivable", "Accounts Payable", "General Ledger", "Finance"],
  },
  {
    title: "Payroll and attendance that run themselves",
    icon: UsersRound,
    modules: ["HRMS", "Payroll", "Attendance & Leave"],
  },
  {
    title: "From lead to vendor, one connected pipeline",
    icon: Boxes,
    modules: ["CRM", "Procurement", "Vendor Management", "Inventory"],
  },
  {
    title: "Stay compliant and see what's coming next",
    icon: Sparkles,
    modules: ["Compliance", "AI Operations Copilot", "Dashboards & Analytics"],
  },
];

export function CoreModules() {
  return (
    <section id="modules" aria-labelledby="modules-heading" className="py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Platform overview"
          title={<span id="modules-heading">Every part of the business, one platform</span>}
          description="Twenty-four modules that share a single dataset — so a change on the ground shows up in the boardroom the same second it happens."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <Reveal key={category.title} delay={i * 0.05}>
              <div className="card-interactive bg-card flex h-full flex-col gap-4 rounded-2xl p-6 ring-1">
                <div className="icon-tile">
                  <category.icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-base leading-snug font-semibold tracking-tight">
                  {category.title}
                </h3>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {category.modules.map((module) => (
                    <Badge
                      key={module}
                      variant="outline"
                      className="h-auto rounded-full px-2.5 py-1 font-normal"
                    >
                      {module}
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
