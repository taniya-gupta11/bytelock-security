import Link from "next/link";

type CTASectionProps = {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
};

export default function CTASection({
  title = "Ready to Secure Your Business?",
  description = "Get a free consultation and discover how ByteLock Security can protect your applications, networks, and data.",
  buttonText = "Get a Free Quote",
  buttonHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent/10 via-accent-blue/10 to-accent/10" />
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl glow-text">
            {title}
          </h2>
          <p className="mt-4 text-base text-muted leading-relaxed">{description}</p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={buttonHref}
              className="inline-flex items-center rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-background hover:bg-accent/90 transition-colors glow-cyan"
            >
              {buttonText}
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-lg border border-border/50 px-6 py-3 text-sm font-semibold text-foreground hover:border-accent/30 hover:bg-surface-light/50 transition-colors"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
