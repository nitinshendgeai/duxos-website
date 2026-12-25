import {
  AlertTriangle,
  ArrowUpRight,
  DoorOpen,
  Gauge,
  HandCoins,
  LockKeyhole,
  MessageCircle,
  Receipt,
  Smartphone,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/common/reveal";
import { ZoomableImage } from "@/components/common/zoomable-image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import haulLedgerDashboard from "@public/apps/haul-ledger-dashboard.png";
import societyErpDashboard from "@public/apps/society-erp-dashboard.webp";
import societyErpBilling from "@public/apps/society-erp-billing.webp";
import societyErpVisitors from "@public/apps/society-erp-visitors.webp";
import societyErpComplaints from "@public/apps/society-erp-complaints.webp";
import societyErpResidents from "@public/apps/society-erp-residents.webp";
import societyErpAccessControl from "@public/apps/society-erp-access-control.webp";

const haulLedgerCapabilities = [
  {
    title: "Dashboard & P&L",
    description:
      "Active vehicles, trips, work orders, and outstanding dues at a glance — with revenue vs. vendor-expense profit tracking by day, week, month, or year.",
    icon: Gauge,
  },
  {
    title: "GST-ready billing",
    description:
      "Generate bills from one trip or several, track them from draft to paid, and record payments with a full receipt trail.",
    icon: Receipt,
  },
  {
    title: "Vendor bills",
    description:
      "Track what you owe transport partners and fuel or maintenance vendors, and record payments against them.",
    icon: HandCoins,
  },
  {
    title: "Fleet Assistant",
    description:
      "Ask plain-English questions — “how many vehicles are active?”, “what's our profit this month?” — answered instantly from your own live data.",
    icon: MessageCircle,
  },
];

const societyErpCapabilities = [
  {
    title: "Bye-law-based billing",
    description:
      "Service charges, sinking fund, property tax and more come preloaded from the model bye-laws — generate a full billing cycle in one click, with PDF invoices and interest on arrears.",
    icon: Receipt,
  },
  {
    title: "Visitor & gate log",
    description:
      "Residents approve guests and deliveries, security checks them in and out, and a live “inside now” view shows who's on the premises.",
    icon: DoorOpen,
  },
  {
    title: "Complaints & helpdesk",
    description:
      "Residents raise complaints by category and priority; the committee assigns, tracks, and closes them with a full comment trail.",
    icon: AlertTriangle,
  },
  {
    title: "Role-based access",
    description:
      "Fine-grained permissions for admin, committee, manager, security, staff, residents, and tenants — controlled from a single access matrix.",
    icon: LockKeyhole,
  },
];

const societyErpFeatures = [
  {
    title: "Bye-law-based billing",
    description:
      "Service charges, sinking fund, repair fund, property tax, water, lift, and parking come preloaded from the model bye-laws — fixed per flat, per sq ft, a percentage of construction cost, or an annual budget split equally or by area. Generate a whole month's bills in one click, with PDF invoices and interest tracked automatically on overdue dues.",
    icon: Receipt,
    image: societyErpBilling,
    imageAlt:
      "Maintenance Billing screen showing collected and outstanding totals and a list of billing cycles",
  },
  {
    title: "Visitor & gate management",
    description:
      "Log guests, deliveries, cabs, and service visits at the gate. Residents approve who comes in, security checks them in and out, and a live “inside now” view shows exactly who's on the premises.",
    icon: DoorOpen,
    image: societyErpVisitors,
    imageAlt:
      "Visitor Log screen listing guests, deliveries, and cabs with check-in and check-out times",
  },
  {
    title: "Complaints & helpdesk",
    description:
      "Residents raise complaints by category and priority. The committee assigns each one and tracks it from open to in progress, resolved, and closed, with a running comment trail.",
    icon: AlertTriangle,
    image: societyErpComplaints,
    imageAlt:
      "Society Complaints screen listing complaints with category, priority, assignee, and status",
  },
  {
    title: "Residents, tenants & flats",
    description:
      "A complete register of owners, co-owners, family members, and tenants for every flat — with tenant agreement expiry alerts and a record of every move-in and move-out.",
    icon: Users,
    image: societyErpResidents,
    imageAlt: "Residents screen listing owners, co-owners, family members, and dependents by flat",
  },
  {
    title: "Role-based access control",
    description:
      "Fine-grained permissions for admin, committee, manager, security, staff, residents, and tenants. Choose exactly which screens each role sees, with one tick in a single access matrix.",
    icon: LockKeyhole,
    image: societyErpAccessControl,
    imageAlt: "Forms Matrix screen showing which app screens are visible to each role",
  },
];

const comingSoonApps = [
  { name: "MandalApp", icon: Users },
  { name: "DuxOS Lite", icon: Smartphone },
];

export function OurApps() {
  return (
    <section id="apps" aria-labelledby="apps-heading" className="py-24 sm:py-32">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Our apps"
          title={<span id="apps-heading">More from DuxOS</span>}
          description="Purpose-built apps alongside the core platform — some live today, more on the way."
        />

        <Reveal>
          <div className="ring-foreground/10 bg-card overflow-hidden rounded-3xl ring-1">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="flex flex-col justify-center gap-6 p-8 sm:p-10">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-semibold tracking-tight">Haul Ledger</h3>
                  <Badge variant="outline" className="h-auto rounded-full px-2.5 py-1 font-normal">
                    Live
                  </Badge>
                </div>
                <p className="text-muted-foreground text-lg text-balance">
                  One place to run a tipper fleet — trips, billing, vendor bills, and an AI
                  assistant that answers from your own live data. Role-based for Admin, Accountant,
                  Dispatcher, and Site Supervisor, on web and Android.
                </p>

                <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
                  {haulLedgerCapabilities.map((capability) => (
                    <div key={capability.title} className="flex items-start gap-3">
                      <div className="bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg">
                        <capability.icon className="size-4" aria-hidden="true" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h4 className="text-sm font-semibold tracking-tight">{capability.title}</h4>
                        <p className="text-muted-foreground text-xs leading-relaxed">
                          {capability.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  size="lg"
                  className="mt-2 h-11 w-fit px-6 text-base"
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
              </div>

              <div className="border-border/60 bg-muted/30 relative border-t p-6 lg:border-t-0 lg:border-l lg:p-10">
                <div className="ring-foreground/10 overflow-hidden rounded-xl shadow-2xl ring-1 shadow-black/20">
                  <div className="border-border/60 bg-card flex items-center gap-1.5 border-b px-4 py-3">
                    <span className="size-2.5 rounded-full bg-red-400/70" />
                    <span className="size-2.5 rounded-full bg-amber-400/70" />
                    <span className="size-2.5 rounded-full bg-emerald-400/70" />
                    <span className="text-muted-foreground ml-3 font-mono text-xs">
                      fleet.duxos.in
                    </span>
                  </div>
                  <ZoomableImage
                    src={haulLedgerDashboard}
                    alt="Haul Ledger dashboard showing active vehicles, profit and loss, revenue trend, trip pipeline, and recent bills"
                    title="Haul Ledger dashboard"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="ring-foreground/10 bg-card overflow-hidden rounded-3xl ring-1">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="border-border/60 bg-muted/30 relative border-b p-6 lg:order-1 lg:border-r lg:border-b-0 lg:p-10">
                <div className="ring-foreground/10 overflow-hidden rounded-xl shadow-2xl ring-1 shadow-black/20">
                  <div className="border-border/60 bg-card flex items-center gap-1.5 border-b px-4 py-3">
                    <span className="size-2.5 rounded-full bg-red-400/70" />
                    <span className="size-2.5 rounded-full bg-amber-400/70" />
                    <span className="size-2.5 rounded-full bg-emerald-400/70" />
                    <span className="text-muted-foreground ml-3 font-mono text-xs">
                      society.duxos.in
                    </span>
                  </div>
                  <ZoomableImage
                    src={societyErpDashboard}
                    alt="DUX OS Society ERP dashboard showing total and occupied flats, residents, active staff, visitors today, open complaints, and maintenance dues"
                    title="DUX OS Society ERP dashboard"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-center gap-6 p-8 sm:p-10 lg:order-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-semibold tracking-tight">DUX OS Society ERP</h3>
                  <Badge variant="outline" className="h-auto rounded-full px-2.5 py-1 font-normal">
                    Live
                  </Badge>
                </div>
                <p className="text-primary text-sm font-medium">
                  Run your society, not spreadsheets.
                </p>
                <p className="text-muted-foreground text-lg text-balance">
                  One app for the managing committee, residents, security, and staff — maintenance
                  billing, the visitor gate, complaints, and staff duties, all in one place, with
                  each role seeing only what it should. On web and mobile.
                </p>

                <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
                  {societyErpCapabilities.map((capability) => (
                    <div key={capability.title} className="flex items-start gap-3">
                      <div className="bg-primary/10 text-primary flex size-8 shrink-0 items-center justify-center rounded-lg">
                        <capability.icon className="size-4" aria-hidden="true" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <h4 className="text-sm font-semibold tracking-tight">{capability.title}</h4>
                        <p className="text-muted-foreground text-xs leading-relaxed">
                          {capability.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  size="lg"
                  className="mt-2 h-11 w-fit px-6 text-base"
                  render={
                    <a
                      href={siteConfig.links.societyErp}
                      target="_blank"
                      rel="noreferrer noopener"
                    />
                  }
                >
                  Open DUX OS Society ERP
                  <ArrowUpRight aria-hidden="true" />
                </Button>
              </div>
            </div>

            {societyErpFeatures.map((feature, i) => (
              <div
                key={feature.title}
                className="border-border/60 grid grid-cols-1 border-t lg:grid-cols-2"
              >
                <div className={cn("p-6 sm:p-10", i % 2 === 1 && "lg:order-2")}>
                  <div className="ring-foreground/10 overflow-hidden rounded-xl ring-1">
                    <ZoomableImage
                      src={feature.image}
                      alt={feature.imageAlt}
                      title={feature.title}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  </div>
                </div>
                <div
                  className={cn(
                    "flex flex-col justify-center gap-3 p-6 sm:p-10",
                    i % 2 === 1 && "lg:order-1"
                  )}
                >
                  <div className="bg-primary/10 text-primary flex size-9 items-center justify-center rounded-lg">
                    <feature.icon className="size-4" aria-hidden="true" />
                  </div>
                  <h4 className="text-lg font-semibold tracking-tight">{feature.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {comingSoonApps.map((app, i) => (
            <Reveal key={app.name} delay={i * 0.05}>
              <div className="card-interactive bg-card flex h-full flex-col items-center gap-4 rounded-2xl p-6 text-center ring-1">
                <div className="icon-tile">
                  <app.icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold tracking-tight">{app.name}</h3>
                <Badge variant="secondary" className="h-auto rounded-full px-2.5 py-1 font-normal">
                  Coming soon
                </Badge>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
