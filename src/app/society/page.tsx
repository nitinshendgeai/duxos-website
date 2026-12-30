import type { Metadata } from "next";
import {
  Activity,
  Bot,
  Building2,
  Calculator,
  ChartNoAxesCombined,
  Check,
  ClipboardList,
  CreditCard,
  FileText,
  Headset,
  Landmark,
  Mail,
  Smartphone,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "DuxOS Society | Society Management Software",
  description:
    "Explore DuxOS Society modules for administration, residents, maintenance billing, accounting, operations, communication, mobile access and AI-assisted workflows.",
  alternates: { canonical: `${siteConfig.url}/society` },
  openGraph: {
    title: "DuxOS Society | Society Management Software",
    description:
      "One connected platform for housing society administration, finance, operations and resident services.",
    url: `${siteConfig.url}/society`,
  },
};

const groups = [
  {
    title: "Society Management",
    description: "Keep your society structure, people and daily administration organised.",
    icon: Building2,
    modules: [
      ["Society Administration", "Manage society profiles, buildings, wings, flats, settings, administrators and access permissions."],
      ["Member Management", "Maintain owner, co-owner, tenant, family-member and occupant records with flat-wise history."],
      ["Visitor & Gate Management", "Record guests, deliveries and service visits, manage resident approvals and track who is inside the premises."],
    ],
  },
  {
    title: "Finance & Accounts",
    description: "Bring maintenance billing, financial records and payment visibility together.",
    icon: Calculator,
    modules: [
      ["Maintenance Management", "Configure maintenance charges, generate bills, track collections and monitor outstanding dues."],
      ["Accounting & Finance", "Record income, expenses, receipts, payments, ledgers, journals and financial statements."],
      ["Banking & Reconciliation", "Organise bank accounts and statements, match transactions and maintain reconciliation records."],
      ["Payment Management", "Connect supported payment methods and track transaction status, confirmations and collection records."],
    ],
  },
  {
    title: "Society Operations",
    description: "Coordinate service requests, people, suppliers and important records.",
    icon: Wrench,
    modules: [
      ["Complaint Management", "Register complaints, assign responsibility, follow progress and maintain resolution history."],
      ["Vendor Management", "Maintain vendor profiles, service categories, agreements and related documents."],
      ["Staff Management", "Organise staff profiles, attendance, responsibilities and work allocation."],
      ["Document Management", "Keep society, committee, resident and financial documents organised with controlled access."],
    ],
  },
  {
    title: "Resident Experience",
    description: "Make everyday society information and services easier to access.",
    icon: Smartphone,
    modules: [
      ["Communication Management", "Share notices, announcements, circulars, notifications and bill-related email communication."],
      ["Resident Mobile Application", "Give residents mobile access to bills, payment information, complaints, notices and society updates."],
    ],
  },
  {
    title: "Intelligence & Automation",
    description: "Turn operational information into clearer reporting and more efficient workflows.",
    icon: Bot,
    modules: [
      ["Dashboard & MIS", "View collection summaries, outstanding dues, income and expenses, operational indicators and management reports."],
      ["AI Agents", "Use AI-assisted capabilities for accounting questions, financial summaries, document assistance and information retrieval."],
      ["Workflow Automation", "Reduce repetitive work with configurable reminders, approvals, notifications and follow-up workflows."],
    ],
  },
];

const plans = [
  {
    name: "Basic",
    price: "₹6,999",
    description: "A practical starting point for societies moving to organised digital management.",
    points: ["Essential society administration", "Resident and flat records", "Maintenance management foundations"],
  },
  {
    name: "Professional",
    price: "₹7,999",
    description: "For societies that need broader financial and operational management.",
    points: ["Expanded finance and accounting capabilities", "More operational tools", "Advanced management visibility"],
    featured: true,
  },
  {
    name: "Pro",
    price: "₹9,999",
    description: "For societies looking for advanced capabilities and AI-assisted workflows.",
    points: ["Professional capabilities", "AI Agents access", "Advanced intelligent workflows"],
  },
];

export default function SocietyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden border-b py-20 sm:py-28">
          <div className="from-primary/15 pointer-events-none absolute inset-0 bg-gradient-to-br via-transparent to-cyan-500/10" />
          <Container className="relative flex max-w-5xl flex-col items-start gap-8">
            <div className="bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium">
              <Building2 className="size-4" aria-hidden="true" />
              DuxOS Society
            </div>
            <div className="max-w-4xl space-y-5">
              <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">
                Your society. <span className="text-primary">One connected platform.</span>
              </h1>
              <p className="text-muted-foreground max-w-3xl text-lg leading-relaxed sm:text-xl">
                Bring administration, residents, maintenance billing, accounts, gate
                operations and communication together with DuxOS Society.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" render={<a href={siteConfig.links.societyErp} target="_blank" rel="noreferrer noopener" />}>
                Open Live Society ERP
              </Button>
              <Button size="lg" variant="outline" render={<a href={`mailto:${siteConfig.contactEmail}?subject=DuxOS%20Society%20Enquiry`} />}>
                Request a quotation
              </Button>
            </div>
            <div className="text-muted-foreground flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <span className="inline-flex items-center gap-2"><Check className="text-primary size-4" /> Web and mobile access</span>
              <span className="inline-flex items-center gap-2"><Check className="text-primary size-4" /> Role-based permissions</span>
              <span className="inline-flex items-center gap-2"><Check className="text-primary size-4" /> Modular subscription model</span>
            </div>
          </Container>
        </section>

        <section className="py-20 sm:py-28" aria-labelledby="modules-heading">
          <Container className="flex flex-col gap-12">
            <div className="max-w-3xl space-y-4">
              <p className="text-primary text-sm font-semibold tracking-widest uppercase">Explore the platform</p>
              <h2 id="modules-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">Modules for every part of society management</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Start with the capabilities your society needs and extend the platform
                as your requirements grow.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {groups.map((group) => (
                <article key={group.title} className="bg-card flex flex-col gap-6 rounded-2xl p-6 ring-1 ring-border/70 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary rounded-xl p-3">
                      <group.icon className="size-6" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-semibold">{group.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{group.description}</p>
                    </div>
                  </div>
                  <div className="divide-border divide-y">
                    {group.modules.map(([name, description]) => (
                      <div key={name} className="flex gap-3 py-4 first:pt-0 last:pb-0">
                        <Check className="text-primary mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        <div className="space-y-1">
                          <h4 className="font-medium">{name}</h4>
                          <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Module and feature availability depends on the selected subscription,
              purchased add-ons, configuration and product rollout. Ask our team for
              the current availability matrix.
            </p>
          </Container>
        </section>

        <section className="bg-muted/30 border-y py-20 sm:py-28" aria-labelledby="pricing-heading">
          <Container className="flex flex-col gap-12">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <p className="text-primary text-sm font-semibold tracking-widest uppercase">Flexible subscriptions</p>
              <h2 id="pricing-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">Choose a plan that fits your society</h2>
              <p className="text-muted-foreground text-lg">
                Start with a core plan and extend it with additional modules and capabilities.
              </p>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {plans.map((plan) => (
                <article key={plan.name} className={`bg-card flex flex-col rounded-2xl p-7 ring-1 ${plan.featured ? "ring-primary shadow-lg shadow-primary/10" : "ring-border/70"}`}>
                  {plan.featured && <span className="text-primary mb-3 text-xs font-semibold tracking-widest uppercase">Popular choice</span>}
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  <p className="text-muted-foreground mt-2 min-h-12 text-sm leading-relaxed">{plan.description}</p>
                  <div className="mt-6">
                    <span className="text-3xl font-semibold tracking-tight">{plan.price}</span>
                    <span className="text-muted-foreground text-sm"> / month onwards</span>
                  </div>
                  <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm">
                    {plan.points.map((point) => (
                      <li key={point} className="flex gap-2"><Check className="text-primary size-4 shrink-0" />{point}</li>
                    ))}
                  </ul>
                  <Button className="mt-8 w-full" variant={plan.featured ? "default" : "outline"} render={<a href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(`DuxOS Society ${plan.name} Plan Enquiry`)}`} />}>
                    Enquire about {plan.name}
                  </Button>
                </article>
              ))}
            </div>
            <p className="text-muted-foreground text-center text-sm leading-relaxed">
              Prices shown are starting prices. Final pricing may vary based on society
              size, selected modules, add-ons and agreed commercial terms.
            </p>
          </Container>
        </section>

        <section className="py-20 sm:py-24">
          <Container className="bg-primary text-primary-foreground flex flex-col items-start justify-between gap-8 rounded-3xl p-8 sm:flex-row sm:items-center sm:p-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-primary-foreground/70 text-sm font-semibold tracking-widest uppercase">Get started</p>
              <h2 className="text-3xl font-semibold tracking-tight">See how DuxOS can work for your society.</h2>
              <p className="text-primary-foreground/80 leading-relaxed">
                Explore the live platform or contact our team to discuss your society's requirements.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button size="lg" variant="secondary" render={<a href={siteConfig.links.societyErp} target="_blank" rel="noreferrer noopener" />}>Open live app</Button>
              <Button size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground" render={<a href={`mailto:${siteConfig.contactEmail}`} />}>Contact us</Button>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
