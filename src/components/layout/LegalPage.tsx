import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { restaurant } from "@/data/restaurant";

export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <Container className="flex flex-1 flex-col gap-6 py-16">
        <Link href="/" className="focus-ring w-fit text-sm font-bold uppercase tracking-wide text-accent">
          ← Ana Sayfaya Dön
        </Link>
        <h1 className="text-display text-4xl uppercase text-text sm:text-5xl">{title}</h1>
        <div className="flex max-w-2xl flex-col gap-4 text-muted [&_a]:text-accent [&_h2]:mt-4 [&_h2]:text-lg [&_h2]:font-extrabold [&_h2]:uppercase [&_h2]:text-text [&_p]:leading-relaxed">
          {children}
        </div>
        <p className="mt-8 max-w-2xl rounded-lg border border-dashed border-border-strong bg-surface p-4 text-sm text-muted">
          Bu sayfa yer tutucu içerik barındırır. {restaurant.legalName} tarafından resmi metinlerle
          değiştirilmelidir.
        </p>
      </Container>
    </div>
  );
}
