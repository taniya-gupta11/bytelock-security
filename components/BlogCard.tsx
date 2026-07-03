import Link from "next/link";

type BlogCardProps = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
};

export default function BlogCard({
  slug,
  title,
  excerpt,
  date,
  category,
  readTime,
}: BlogCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link
      href={`/blog/${slug}`}
      className="group block rounded-xl border border-border/50 bg-surface overflow-hidden transition-all hover:border-accent/30 hover:glow-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      aria-label={`Read article: ${title}`}
    >
      <article>
        <div className="aspect-[16/9] bg-gradient-to-br from-surface-light to-surface flex items-center justify-center">
          <svg
            className="h-12 w-12 text-accent/20 group-hover:text-accent/40 transition-colors"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1}
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
            />
          </svg>
        </div>
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="rounded-full bg-accent/10 px-2.5 py-0.5 font-medium text-accent">
              {category}
            </span>
            <span>{formattedDate}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{readTime}</span>
          </div>
          <h3 className="mt-3 text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
            {title}
          </h3>
          <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">{excerpt}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
            Read more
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
