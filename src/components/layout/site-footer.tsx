import { Container } from "@/components/common/container";
import { Logo } from "@/components/common/logo";
import { footerNav, siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-border/60 border-t">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr]">
        <div className="flex flex-col gap-4">
          <Logo size={48} />
          <p className="text-muted-foreground max-w-sm text-sm">{siteConfig.footerBlurb}</p>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {footerNav.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold">{group.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      <Container className="border-border/60 flex flex-col items-center gap-2 border-t py-6 sm:flex-row sm:justify-between">
        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
        <p className="text-muted-foreground text-xs">{siteConfig.tagline}</p>
      </Container>
    </footer>
  );
}
