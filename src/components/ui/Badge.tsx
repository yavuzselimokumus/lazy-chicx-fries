import type { MenuTag } from "@/lib/types";

const tagStyles: Record<MenuTag, string> = {
  BESTSELLER: "bg-accent text-on-accent",
  YENİ: "bg-primary text-on-primary",
  ACILI: "bg-primary text-on-primary",
  POPÜLER: "bg-accent text-on-accent",
  AVANTAJLI: "bg-text text-bg",
};

export function TagBadge({ tag }: { tag: MenuTag }) {
  return (
    <span
      className={`${tagStyles[tag]} inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide uppercase shadow-sm`}
    >
      {tag}
    </span>
  );
}

export function Badge({
  children,
  variant = "accent",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "accent" | "primary" | "muted";
  className?: string;
}) {
  const styles = {
    accent: "bg-accent text-on-accent",
    primary: "bg-primary text-on-primary",
    muted: "bg-white/10 text-text border border-white/15",
  } as const;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
