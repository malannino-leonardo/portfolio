import type { ReactNode } from "react";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <main
      id="main-content"
      className="relative min-h-screen bg-background text-foreground"
    >
      <article className="mx-auto max-w-3xl px-4 pb-24 pt-32 sm:px-6 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-3 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:mt-1 [&_p]:mt-3 [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_li]:text-muted-foreground [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
        <p>Last updated: {updated}</p>
        {children}
      </article>
    </main>
  );
}
