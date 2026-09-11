interface SectionTitleProps { badge?: string; title: string; description?: string; }
export function TitleSection({ badge, title, description }: SectionTitleProps) {
  return <div className="mb-12 max-w-2xl">{badge && <p className="mb-3 text-sm font-extrabold uppercase tracking-[.16em] text-primary">{badge}</p>}<h2 className="font-display text-4xl font-extrabold tracking-[-.04em] text-slate-950 sm:text-5xl dark:text-white">{title}</h2>{description && <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-400">{description}</p>}</div>;
}
