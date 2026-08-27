"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Drumstick } from "lucide-react";

type FoodImageProps = Omit<ImageProps, "onError" | "alt"> & { alt: string };

/**
 * next/image wrapper with a branded fallback tile — a missing product
 * photo should never render as a broken-image icon.
 */
export function FoodImage({ alt, className = "", ...props }: FoodImageProps) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    // Inline position styles beat any `relative`/`static` utility the caller's
    // className carries — Tailwind's cascade order can't be trusted to do it,
    // since utility order in the generated stylesheet ignores class order in JSX.
    const fillPositioning: React.CSSProperties = props.fill
      ? { position: "absolute", inset: 0 }
      : { width: props.width, height: props.height };

    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-surface to-bg-elevated text-muted ${className}`}
        style={fillPositioning}
        role="img"
        aria-label={alt}
      >
        <Drumstick className="h-10 w-10 opacity-40" aria-hidden="true" />
      </div>
    );
  }

  return (
    <Image
      alt={alt}
      className={className}
      onError={() => setErrored(true)}
      {...props}
    />
  );
}
