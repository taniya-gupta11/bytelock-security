import type { Metadata } from "next";
import ProcessStep from "@/components/ProcessStep";
import CTASection from "@/components/CTASection";
import { processSteps } from "@/lib/data";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Learn about ByteLock Security's five-step penetration testing process — from discovery and scoping to remediation support.",
};

export default function HowItWorksPage() {
  return (
    <>
      <section className="relative overflow-hidden grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl glow-text">
              How It Works
            </h1>
            <p className="mt-4 text-lg text-muted leading-relaxed">
              Our structured approach ensures thorough testing, clear communication,
              and measurable security improvements for your organization.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto max-w-2xl">
          {processSteps.map((step, index) => (
            <ProcessStep
              key={step.step}
              {...step}
              isLast={index === processSteps.length - 1}
            />
          ))}
        </div>
      </section>

      <section className="border-t border-border/50 bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              What You Receive
            </h2>
            <p className="mt-4 text-muted">
              Every engagement includes comprehensive deliverables designed for both
              technical teams and executive stakeholders.
            </p>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {[
                {
                  title: "Executive Summary",
                  desc: "High-level overview of findings, risk posture, and strategic recommendations.",
                },
                {
                  title: "Technical Report",
                  desc: "Detailed vulnerability descriptions with CVSS scores, evidence, and reproduction steps.",
                },
                {
                  title: "Remediation Roadmap",
                  desc: "Prioritized fix list organized by severity with estimated effort and impact.",
                },
                {
                  title: "Retest Validation",
                  desc: "Free retesting of remediated findings to confirm vulnerabilities are fully resolved.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-border/50 bg-surface-light/30 p-6 text-left"
                >
                  <h3 className="font-semibold text-accent">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Start Your Security Assessment"
        description="Tell us about your environment and we'll design a testing plan tailored to your needs."
      />
    </>
  );
}
