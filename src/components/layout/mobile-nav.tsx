"use client";

import * as React from "react";
import { ArrowUpRight, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "@/components/common/logo";
import { mainNav, siteConfig } from "@/config/site";

export function MobileNav() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" aria-label="Open menu" className="md:hidden" />}
      >
        <Menu aria-hidden="true" />
      </SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-xs">
        <SheetHeader>
          <SheetTitle>
            <Logo />
          </SheetTitle>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
          {mainNav.map((item) => (
            <SheetClose
              key={item.href}
              nativeButton={false}
              render={
                <a
                  href={item.href}
                  className="text-foreground hover:bg-muted rounded-md px-3 py-2.5 text-base font-medium"
                />
              }
            >
              {item.label}
            </SheetClose>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-2 p-4">
          <SheetClose
            nativeButton={false}
            render={
              <Button
                variant="outline"
                render={
                  <a href={siteConfig.links.haulLedger} target="_blank" rel="noreferrer noopener" />
                }
              />
            }
          >
            Open Haul Ledger
            <ArrowUpRight aria-hidden="true" />
          </SheetClose>
          <SheetClose
            nativeButton={false}
            render={
              <Button
                render={
                  <a href={siteConfig.links.societyErp} target="_blank" rel="noreferrer noopener" />
                }
              />
            }
          >
            Open Society ERP
            <ArrowUpRight aria-hidden="true" />
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  );
}
