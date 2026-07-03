import Link from "next/link";

type CaseStudyCardProps = {
  slug: string;
  title: string;
  industry: string;
  summary: string;
  results: string[];
};

export default function CaseStudyCard({
  slug,
  title,
  industry,
  summary,
  results,
}: CaseStudyCardProps) {
  return (
    <Link
      href={`/case-studies/${slug}`}
      className="group block rounded-xl border border-border/50 bg-surface overflow-hidden transition-all hover:border-accent/30 hover:glow-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      aria-label={`View case study: ${title}`}
    >
      <article>
        <div className="h-1.5 bg-gradient-to-r from-accent to-accent-blue" />
        <div className="p-6">
          <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            {industry}
          </span>
          <h3 className="mt-4 text-xl font-semibold text-foreground group-hover:text-accent transition-colors">
            {title}
          </h3>
          <p className="mt-2 text-sm text-muted leading-relaxed">{summary}</p>
          <ul className="mt-4 space-y-2">
            {results.map((result) => (
              <li key={result} className="flex items-start gap-2 text-sm text-foreground">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                {result}
              </li>
            ))}
          </ul>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
            View case study
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </span>
        </div>
      </article>
    </Link>
  );
}
