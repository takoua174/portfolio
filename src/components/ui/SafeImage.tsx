"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";

interface Props {
  src: string;
  alt: string;
  sizes: string;
  fallback: ReactNode;
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
}

/** Fills its (relative) parent. Shows `fallback` if the file is missing or fails. */
export function SafeImage({ src, alt, sizes, fallback, priority, className, style }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
      style={style}
      onError={() => setFailed(true)}
    />
  );
}
