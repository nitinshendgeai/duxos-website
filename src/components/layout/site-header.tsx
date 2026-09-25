import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { Logo } from "@/components/common/logo";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";
import { mainNav, siteConfig } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="border-border/60 bg-background/80 sticky top-0 z-40 border-b backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <a href="#top" aria-label={`${siteConfig.name} home`}>
          <Logo size={44} priority />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-muted-foreground hover:text-foreground hover:bg-muted rounded-md px-3 py-2 text-sm font-medium transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden items-center gap-2 sm:flex">
            <Button
              size="sm"
              variant="outline"
              render={
                <a href={siteConfig.links.haulLedger} target="_blank" rel="noreferrer noopener" />
              }
            >
              Haul Ledger
              <ArrowUpRight aria-hidden="true" />
            </Button>
            <Button
              size="sm"
              render={
                <a href={siteConfig.links.societyErp} target="_blank" rel="noreferrer noopener" />
              }
            >
              Society ERP
              <ArrowUpRight aria-hidden="true" />
            </Button>
          </div>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
