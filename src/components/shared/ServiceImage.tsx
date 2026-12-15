"use client";

import * as React from "react";
import Image from "next/image";
import { useLanguage } from "@/components/i18n/language-provider";
import { MEDIA_REGISTRY, type MediaAssetKey } from "@/data/media-registry";
import { cn } from "@/lib/cn";

export interface ServiceImageProps {
  assetKey: MediaAssetKey;
  sizes: string;
  priority?: boolean;
  fill?: boolean;
  className?: string;
  objectPosition?: string;
}

/**
 * Optimized next/image wrapper tied to NearFix's verified local photography registry.
 * Automatically picks localized English/Bengali alt text and individualized framing.
 */
export function ServiceImage({
  assetKey,
  sizes,
  priority = false,
  fill = true,
  className,
  objectPosition,
}: ServiceImageProps) {
  const { mode } = useLanguage();
  const asset = MEDIA_REGISTRY[assetKey];
  const alt = mode === "bn" ? asset.altBn : asset.altEn;
  const position = objectPosition ?? asset.objectPosition;

  if (fill) {
    return (
      <Image
        src={asset.localPath}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? undefined : "lazy"}
        sizes={sizes}
        style={{ objectPosition: position }}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <Image
      src={asset.localPath}
      alt={alt}
      width={asset.width}
      height={asset.height}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      sizes={sizes}
      style={{ objectPosition: position }}
      className={cn("object-cover", className)}
    />
  );
}
