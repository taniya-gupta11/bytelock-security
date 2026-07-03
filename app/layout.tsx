import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ByteLock Security | Cybersecurity & Penetration Testing",
    template: "%s | ByteLock Security",
  },
  description:
    "ByteLock Security provides professional penetration testing, vulnerability assessment, and remediation support for web apps, mobile apps, networks, and APIs.",
  keywords: [
    "cybersecurity",
    "penetration testing",
    "web application security",
    "mobile app security",
    "API security",
    "vulnerability assessment",
    "network security",
  ],
  authors: [{ name: "ByteLock Security" }],
  openGraph: {
    title: "ByteLock Security | Cybersecurity & Penetration Testing",
    description:
      "Professional cybersecurity services to protect your applications, networks, and data.",
    type: "website",
    locale: "en_US",
    siteName: "ByteLock Security",
    url: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
