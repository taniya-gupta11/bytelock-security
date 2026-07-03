import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "ByteLock Security privacy policy — how we collect, use, and protect your personal information.",
};

const sections = [
  {
    title: "Information We Collect",
    content:
      "When you contact us through our website form, we collect the information you provide, including your name, email address, company name, and message content. We may also collect standard web analytics data such as browser type, pages visited, and referring URLs through server logs.",
  },
  {
    title: "How We Use Your Information",
    content:
      "We use the information you provide to respond to your inquiries, deliver our cybersecurity services, improve our website, and communicate with you about our services. We do not sell your personal information to third parties.",
  },
  {
    title: "Data Storage and Security",
    content:
      "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. Contact form submissions are handled securely and access is limited to authorized personnel.",
  },
  {
    title: "Third-Party Services",
    content:
      "Our website may use third-party services for hosting and analytics. These providers are bound by their own privacy policies and are selected based on their security practices. We do not share your personal data with third parties except as necessary to provide our services or as required by law.",
  },
  {
    title: "Cookies",
    content:
      "Our website uses essential cookies required for basic functionality. We do not use tracking cookies or third-party advertising cookies. You can control cookie settings through your browser preferences.",
  },
  {
    title: "Your Rights",
    content:
      "Depending on your location, you may have the right to access, correct, delete, or restrict the processing of your personal information. To exercise these rights, contact us at contact@bytelocksecurity.com.",
  },
  {
    title: "Changes to This Policy",
    content:
      "We may update this privacy policy from time to time. Changes will be posted on this page with an updated effective date. We encourage you to review this policy periodically.",
  },
  {
    title: "Contact Us",
    content:
      "If you have questions about this privacy policy or our data practices, please contact us at contact@bytelocksecurity.com or write to ByteLock Security, 123 Security Blvd, Suite 400, San Francisco, CA 94105.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="relative overflow-hidden grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl glow-text">
            Privacy Policy
          </h1>
          <p className="mt-4 text-muted">
            Last updated: July 3, 2026
          </p>
          <p className="mt-4 text-muted leading-relaxed">
            ByteLock Security (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting
            your privacy. This policy explains how we handle information when you visit
            our website or contact us.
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
          <Link href="/terms-of-service" className="text-accent hover:text-accent/80 transition-colors">
            Terms of Service
          </Link>
          .
        </p>
      </section>
    </>
  );
}
