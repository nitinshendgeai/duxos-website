"use client";

import * as React from "react";
import Image, { type StaticImageData } from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { Expand, XIcon, ZoomIn, ZoomOut } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** A screenshot that opens in a full-screen popup, where it can be zoomed to full size. */
export function ZoomableImage({
  src,
  alt,
  title,
  sizes,
}: {
  src: StaticImageData;
  alt: string;
  title: string;
  sizes: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [zoomed, setZoomed] = React.useState(false);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen) setZoomed(false);
      }}
    >
      <Dialog.Trigger
        aria-label={`Enlarge screenshot: ${title}`}
        className="group focus-visible:ring-ring relative block w-full cursor-zoom-in outline-none focus-visible:ring-3 focus-visible:ring-inset"
      >
        <Image src={src} alt={alt} className="h-auto w-full" sizes={sizes} />
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-medium text-white transition-opacity pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-visible:opacity-100"
        >
          <Expand className="size-3.5" />
          View
        </span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/80 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 supports-backdrop-filter:backdrop-blur-xs" />
        <Dialog.Popup className="fixed inset-0 z-50 flex flex-col transition duration-200 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
          <div className="bg-popover text-popover-foreground flex items-center gap-2 border-b px-4 py-3">
            <Dialog.Title className="mr-auto truncate text-sm font-medium">{title}</Dialog.Title>
            <Button variant="outline" size="sm" onClick={() => setZoomed((value) => !value)}>
              {zoomed ? <ZoomOut aria-hidden="true" /> : <ZoomIn aria-hidden="true" />}
              {zoomed ? "Fit to screen" : "Full size"}
            </Button>
            <Dialog.Close render={<Button variant="ghost" size="icon-sm" />}>
              <XIcon />
              <span className="sr-only">Close</span>
            </Dialog.Close>
          </div>

          {/* Clicking the empty space around the screenshot closes the popup. */}
          <div className="relative min-h-0 flex-1">
            <div
              className="absolute inset-0 flex overflow-auto p-3 sm:p-8"
              onClick={(event) => event.target === event.currentTarget && setOpen(false)}
            >
              {/* Unoptimized: serve the original file so small text in the UI stays sharp.
                  Keyboard users zoom with the button in the header. */}
              <Image
                src={src}
                alt={alt}
                unoptimized
                onClick={() => setZoomed((value) => !value)}
                className={cn(
                  "m-auto h-auto rounded-lg",
                  zoomed
                    ? "max-w-none shrink-0 cursor-zoom-out"
                    : "max-h-full w-auto max-w-full cursor-zoom-in"
                )}
              />
            </div>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
