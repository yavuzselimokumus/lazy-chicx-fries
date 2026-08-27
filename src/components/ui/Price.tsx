import { formatPrice } from "@/lib/format";

export function Price({
  amount,
  compareAt,
  size = "md",
  className = "",
}: {
  amount: number;
  compareAt?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-4xl sm:text-5xl",
  } as const;

  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      {compareAt ? (
        <span className="text-sm font-medium text-muted line-through">{formatPrice(compareAt)}</span>
      ) : null}
      <span className={`font-display text-accent ${sizeClasses[size]}`}>{formatPrice(amount)}</span>
    </span>
  );
}
