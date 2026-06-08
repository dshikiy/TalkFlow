"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface TalkFlowLogoProps {
  href?: string;
  className?: string;
  markClassName?: string;
  textClassName?: string;
}

export function TalkFlowLogo({
  href,
  className,
  markClassName,
  textClassName,
}: TalkFlowLogoProps) {
  const content = (
    <>
      <Image
        src="/logo/logo.png"
        alt="TalkFlow"
        width={180}
        height={227}
        className={cn(
          "h-12 w-auto object-contain",
          markClassName
        )}
        priority
      />
      <span className={cn("sr-only", textClassName)}>
        TalkFlow
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cn("inline-flex items-center gap-3", className)} aria-label="TalkFlow home">
        {content}
      </Link>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-3", className)} aria-label="TalkFlow">
      {content}
    </div>
  );
}
