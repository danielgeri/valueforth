import React from "react";
import Image from "next/image";

interface LogoProps {
  inverted?: boolean;
  variant?: "horizontal" | "stacked" | "mark";
  className?: string;
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function Logo({
  inverted = false,
  variant = "horizontal",
  className = "",
}: LogoProps) {
  const suffix = inverted ? "-white" : "";

  if (variant === "mark") {
    return (
      <Image
        src={`${basePath}/brand/pacegro-mark${suffix}.png`}
        alt="PACEGRO"
        width={398}
        height={519}
        unoptimized
        priority
        className={`h-8 w-auto object-contain select-none ${className}`}
      />
    );
  }

  if (variant === "stacked") {
    return (
      <Image
        src={`${basePath}/brand/pacegro-lockup${suffix}.png`}
        alt="PACEGRO"
        width={780}
        height={698}
        unoptimized
        className={`h-24 w-auto object-contain select-none ${className}`}
      />
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <Image
        src={`${basePath}/brand/pacegro-mark${suffix}.png`}
        alt=""
        aria-hidden="true"
        width={398}
        height={519}
        unoptimized
        priority
        className="h-[30px] w-auto shrink-0 object-contain"
      />
      <Image
        src={`${basePath}/brand/pacegro-wordmark${suffix}.png`}
        alt="PACEGRO"
        width={760}
        height={120}
        unoptimized
        priority
        className="h-[15px] w-auto shrink-0 object-contain"
      />
    </span>
  );
}
