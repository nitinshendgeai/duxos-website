import Image from "next/image";

import { cn } from "@/lib/utils";
import duxosMark from "@public/brand/duxos-mark.png";

export function Logo({
  className,
  size = 36,
  priority = false,
}: {
  className?: string;
  size?: number;
  priority?: boolean;
}) {
  return (
    <Image
      src={duxosMark}
      alt="DuxOS"
      width={size}
      height={size}
      priority={priority}
      className={cn("shrink-0 self-start rounded-lg", className)}
    />
  );
}
