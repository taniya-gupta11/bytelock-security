import type { Metadata } from "next";
import BlogCard from "@/components/BlogCard";
import CTASection from "@/components/CTASection";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Cybersecurity insights, penetration testing guides, and security best practices from the ByteLock Security team.",
};

export default function BlogPage() {
  return (
    <>
      <section className="relative overflow-hidden grid-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl glow-text">
              Security Blog
            </h1>
            <p className="mt-4 text-lg text-muted leading-relaxed">
              Insights, guides, and best practices from our team of cybersecurity
              professionals to help you stay ahead of threats.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} {...post} />
          ))}
        </div>
      </section>

      <CTASection
        title="Need Expert Security Help?"
        description="Our team is ready to assess your security posture and help you build a stronger defense."
        buttonText="Contact Us"
      />
    </>
  );
}
