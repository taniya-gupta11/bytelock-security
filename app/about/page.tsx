import type { Metadata } from "next";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about ByteLock Security — our mission, values, and the team behind our professional cybersecurity and penetration testing services.",
};

const values = [
  {
    title: "Integrity",
    description:
      "We operate with transparency and honesty in every engagement, providing accurate findings without exaggeration.",
  },
  {
    title: "Excellence",
    description:
      "Our team pursues the highest standards in testing methodology, reporting quality, and client communication.",
  },
  {
    title: "Partnership",
    description:
      "We work alongside your team as trusted advisors, not just auditors, to build lasting security improvements.",
  },
  {
    title: "Innovation",
    description:
      "We stay ahead of emerging threats and continuously refine our techniques to protect against the latest attack vectors.",
  },
];

const team = [
  {
    name: "Alex Chen",
    role: "Founder & Lead Penetration Tester",
    bio: "15+ years in offensive security with OSCP, OSCE, and CISSP certifications.",
  },
  {
    name: "Sarah Mitchell",
    role: "Senior Security Consultant",
    bio: "Specializes in web application and API security with a background in secure SDLC.",
  },
  {
    name: "Marcus Johnson",
    role: "Mobile Security Specialist",
    bio: "Expert in iOS and Android penetration testing with experience across healthcare and fintech.",
  },
  {
    name: "Priya Sharma",
    role: "Network Security Engineer",
    bio: "Focused on network infrastructure testing, wireless assessments, and cloud security.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl glow-text">
              About ByteLock Security
            </h1>
            <p className="mt-4 text-lg text-muted leading-relaxed">
              We are a team of passionate cybersecurity professionals dedicated to
              helping organizations identify and fix vulnerabilities before
              attackers can exploit them.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-center">
            Our Mission
          </h2>
          <p className="mt-6 text-muted leading-relaxed text-center">
            ByteLock Security was founded with a simple belief: every organization
            deserves access to world-class security testing, regardless of size.
            We combine deep technical expertise with clear communication to deliver
            penetration testing, vulnerability assessments, and remediation support
            that actually makes a difference. Our goal is to be the security partner
            you trust — one that finds real vulnerabilities, explains them clearly,
            and helps you fix them fast.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border/50 bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-center">
            Our Values
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-border/50 bg-surface-light/30 p-6 text-center"
              >
                <h3 className="font-semibold text-accent">{value.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl text-center">
          Meet the Team
        </h2>
        <p className="mt-4 text-muted text-center max-w-2xl mx-auto">
          Certified professionals with decades of combined experience in offensive
          security, application security, and network defense.
        </p>
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.name}
              className="rounded-xl border border-border/50 bg-surface p-6 text-center transition-all hover:border-accent/30"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent text-xl font-bold">
                {member.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <h3 className="font-semibold text-foreground">{member.name}</h3>
              <p className="mt-1 text-sm text-accent">{member.role}</p>
              <p className="mt-3 text-sm text-muted leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        title="Work With Us"
        description="Partner with a security team that cares about your success as much as you do."
        buttonText="Get in Touch"
      />
    </>
  );
}
