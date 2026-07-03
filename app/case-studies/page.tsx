import type { Metadata } from "next";
import CaseStudyCard from "@/components/CaseStudyCard";
import CTASection from "@/components/CTASection";
import { caseStudies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Explore real-world security engagements from ByteLock Security across fintech, healthcare, and SaaS industries.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="relative overflow-hidden grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl glow-text">
              Case Studies
            </h1>
            <p className="mt-4 text-lg text-muted leading-relaxed">
              See how ByteLock Security has helped organizations across industries
              identify vulnerabilities, achieve compliance, and strengthen their
              security posture.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.slug} {...study} />
          ))}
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
