export const siteConfig = {
  name: "DuxOS",
  tagline: "One Platform. Every Operation.",
  title: "DuxOS — One Platform. Every Operation.",
  description:
    "DuxOS is an AI-powered business operating system that replaces Excel sheets, WhatsApp coordination, paper registers, and disconnected software with one intelligent cloud platform.",
  footerBlurb:
    "The operating system for businesses that run on more than a desk — fleets, sites, crews, and the books, all in one place.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://duxos.in",
  ogImage: "/opengraph-image",
  keywords: [
    "DuxOS",
    "business operating system",
    "AI operations copilot",
    "fleet management software",
    "construction ERP",
    "plant and asset management",
    "GPS tracking software",
    "HRMS and payroll",
    "enterprise workflow automation",
    "multi branch business platform",
    "housing society management software",
    "society ERP",
    "maintenance billing software",
  ],
  links: {
    haulLedger: "https://fleet.duxos.in/",
    societyErp: "https://society.duxos.in/",
  },
  contactEmail: "admin@duxos.in",
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Why DuxOS", href: "/#why-duxos" },
  { label: "Modules", href: "/#modules" },
  { label: "Industries", href: "/#industries" },
  { label: "AI Copilot", href: "/#ai-copilot" },
  { label: "Society ERP", href: "/society" },
  { label: "Our Apps", href: "/#apps" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Platform",
    items: [
      { label: "Why DuxOS", href: "/#why-duxos" },
      { label: "Core modules", href: "/#modules" },
      { label: "Enterprise features", href: "/#enterprise" },
      { label: "AI Copilot", href: "/#ai-copilot" },
      { label: "DuxOS Society", href: "/society" },
      { label: "Our Apps", href: "/#apps" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "Contact sales", href: "/#cta" },
      { label: siteConfig.contactEmail, href: `mailto:${siteConfig.contactEmail}` },
    ],
  },
];
