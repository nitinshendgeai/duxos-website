import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/container";
import { GridBackground } from "@/components/common/grid-background";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        className="relative flex flex-1 items-center justify-center overflow-hidden py-32"
      >
        <GridBackground />
        <Container className="flex flex-col items-center gap-6 text-center">
          <span className="text-brand font-mono text-sm font-medium">404</span>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Page not found</h1>
          <p className="text-muted-foreground max-w-md">
            The page you&rsquo;re looking for doesn&rsquo;t exist or has moved.
          </p>
          <Button render={<Link href="/" />}>
            <ArrowLeft aria-hidden="true" />
            Back to home
          </Button>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
