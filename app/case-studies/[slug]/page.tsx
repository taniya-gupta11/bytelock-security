import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTASection from "@/components/CTASection";
import { caseStudies, getCaseStudyBySlug } from "@/lib/data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: study.title,
    description: study.summary,
    openGraph: {
      title: study.title,
      description: study.summary,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <>
      <section className="relative overflow-hidden grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to Case Studies
          </Link>
          <span className="mt-6 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            {study.industry}
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl glow-text">
            {study.title}
          </h1>
          <p className="mt-4 text-lg text-muted leading-relaxed">{study.summary}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted">
            <span>
              <span className="font-medium text-foreground">Duration:</span> {study.duration}
            </span>
            <span>
              <span className="font-medium text-foreground">Services:</span>{" "}
              {study.services.join(", ")}
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="space-y-10">
          <div>
            <h2 className="text-xl font-semibold text-accent">The Challenge</h2>
            <p className="mt-3 text-muted leading-relaxed">{study.challenge}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-accent">Our Approach</h2>
            <p className="mt-3 text-muted leading-relaxed">{study.approach}</p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-accent">The Outcome</h2>
            <p className="mt-3 text-muted leading-relaxed">{study.outcome}</p>
          </div>
          <div className="rounded-xl border border-border/50 bg-surface p-6">
            <h2 className="text-lg font-semibold text-foreground">Key Results</h2>
            <ul className="mt-4 space-y-3">
              {study.results.map((result) => (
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
          </div>
        </div>
      </section>

      <CTASection
        title="Want Results Like These?"
        description="Let's discuss how ByteLock Security can help your organization achieve similar outcomes."
        buttonText="Talk to an Expert"
      />
    </>
  );
}
