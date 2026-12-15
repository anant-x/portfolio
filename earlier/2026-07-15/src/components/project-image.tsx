"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

export function ProjectImage({
  src,
  alt,
  title,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  title: string;
  priority?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={cn(
          "project-image-fallback grid h-full w-full place-items-center",
          className,
        )}
        role="img"
        aria-label={`${title} image unavailable`}
      >
        <div className="text-center">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-primary">
            Preview unavailable
          </span>
          <p className="mt-3 text-xl font-semibold text-foreground">{title}</p>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px"
      className={cn("object-cover", className)}
      onError={() => setFailed(true)}
    />
  );
}
