import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { SafeImage } from "./SafeImage";

export function Avatar() {
  const { image, fullName } = profile;
  const initials = fullName
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const shape = image.shape === "rounded" ? "rounded-[2.5rem]" : "rounded-full";

  return (
    <div className="relative mx-auto w-56 sm:w-72 lg:w-80">
      <div aria-hidden className={cn("absolute inset-0 translate-x-3 translate-y-3 border border-accent/40", shape)} />
      <div className={cn("relative aspect-square overflow-hidden border border-border bg-surface", shape)}>
        <SafeImage
          src={image.src}
          alt={image.alt}
          priority
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 288px, 224px"
          className="object-cover"
          style={{ objectPosition: image.objectPosition, transform: `scale(${image.zoom ?? 1})` }}
          fallback={
            <div role="img" aria-label={image.alt} className="flex h-full w-full items-center justify-center bg-accent/10 font-display text-6xl font-semibold text-accent">
              {initials}
            </div>
          }
        />
      </div>
    </div>
  );
}
