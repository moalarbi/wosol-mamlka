import { cn } from "@/lib/utils";

export function Wordmark({
  className,
  scale = "default",
  invert = false,
}: {
  className?: string;
  scale?: "small" | "default" | "large";
  invert?: boolean;
}) {
  const sizes = {
    small: { name: "text-[14px]", sub: "text-[6.5px]" },
    default: { name: "text-[22px]", sub: "text-[8.5px]" },
    large: { name: "text-[36px] md:text-[44px]", sub: "text-[10px] md:text-[12px]" },
  } as const;
  const s = sizes[scale];
  return (
    <span className={cn("logo-block", className)} aria-label="WOSOL Concierge">
      <span
        className={cn(
          "logo-name",
          s.name,
          invert ? "text-beige-warm" : "text-navy-deep",
        )}
      >
        WOSOL
      </span>
      <span
        className={cn(
          "logo-sub",
          s.sub,
          invert ? "text-beige-sand" : "text-navy-light",
        )}
      >
        CONCIERGE
      </span>
    </span>
  );
}
