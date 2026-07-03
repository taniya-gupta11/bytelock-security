import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "ByteLock Security terms of service — the terms and conditions governing use of our website and services.",
};

const sections = [
  {
    title: "Acceptance of Terms",
    content:
      "By accessing or using the ByteLock Security website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website or services.",
  },
  {
    title: "Services Description",
    content:
      "ByteLock Security provides professional cybersecurity services including penetration testing, vulnerability assessments, and remediation support. Specific service terms, scope, and deliverables are defined in individual statements of work or service agreements.",
  },
  {
    title: "Use of Website",
    content:
      "You may use our website for lawful purposes only. You agree not to attempt to gain unauthorized access to our systems, interfere with the website's operation, scrape content without permission, or use the website in any way that could harm ByteLock Security or other users.",
  },
  {
    title: "Intellectual Property",
    content:
      "All content on this website — including text, graphics, logos, and design — is the property of ByteLock Security and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our written permission.",
  },
  {
    title: "Confidentiality",
    content:
      "Information shared during security engagements is treated as confidential. We maintain strict confidentiality regarding client systems, findings, and business information. Mutual non-disclosure agreements are available upon request.",
  },
  {
    title: "Limitation of Liability",
    content:
      "ByteLock Security provides services on a best-effort basis. While we strive for accuracy and thoroughness, no security assessment can guarantee the discovery of all vulnerabilities. Our liability is limited to the fees paid for the specific engagement, except where prohibited by law.",
  },
  {
    title: "Disclaimer",
    content:
      "Website content is provided for informational purposes only and does not constitute professional security advice. For specific security guidance tailored to your organization, please contact us directly to discuss a formal engagement.",
  },
  {
    title: "Governing Law",
    content:
      "These terms are governed by the laws of the State of California, United States. Any disputes arising from these terms or our services shall be resolved in the courts of San Francisco County, California.",
  },
  {
    title: "Changes to Terms",
    content:
      "We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated effective date. Continued use of our website after changes constitutes acceptance of the updated terms.",
  },
  {
    title: "Contact",
    content:
      "For questions about these terms, contact us at contact@bytelocksecurity.com or ByteLock Security, 123 Security Blvd, Suite 400, San Francisco, CA 94105.",
  },
];

export default function TermsOfServicePage() {
  return (
    <>
      <section className="relative overflow-hidden grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl glow-text">
            Terms of Service
          </h1>
          <p className="mt-4 text-muted">
            Last updated: July 3, 2026
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            Please read these terms carefully before using the ByteLock Security website
            or engaging our services.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="space-y-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-xl font-semibold text-accent">{section.title}</h2>
              <p className="mt-3 text-muted leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-sm text-muted">
          See also our{" "}
          <Link href="/privacy-policy" className="text-accent hover:text-accent/80 transition-colors">
            Privacy Policy
          </Link>
          .
        </p>
      </section>
    </>
  );
}
