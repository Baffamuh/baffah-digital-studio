export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="relative overflow-hidden bg-navy text-navy-foreground">
      <div aria-hidden="true" className="blueprint-grid absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -top-56 right-[-10%] size-[32rem] rounded-full bg-primary/35 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-cyan uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-current" />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-muted sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}
