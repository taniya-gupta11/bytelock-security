export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://bytelocksecurity.com";

export const services = [
  {
    title: "Web Application Penetration Testing",
    description:
      "Identify vulnerabilities in your web apps before attackers do. We test authentication, session management, input validation, and business logic flaws.",
    icon: "globe",
  },
  {
    title: "Mobile Application Penetration Testing",
    description:
      "Secure iOS and Android apps with deep testing of local storage, API communication, reverse engineering resistance, and platform-specific risks.",
    icon: "mobile",
  },
  {
    title: "Network Security Testing",
    description:
      "Evaluate your network perimeter, internal segments, and wireless infrastructure to uncover misconfigurations and exploitable weaknesses.",
    icon: "network",
  },
  {
    title: "API Security Testing",
    description:
      "Protect your APIs from broken authentication, excessive data exposure, injection attacks, and improper access controls across REST and GraphQL.",
    icon: "api",
  },
  {
    title: "Vulnerability Assessment",
    description:
      "Systematic scanning and manual verification to catalog security gaps, prioritize risk, and provide actionable remediation guidance.",
    icon: "shield",
  },
  {
    title: "Reporting & Remediation Support",
    description:
      "Clear, executive-ready reports with technical proof-of-concepts plus hands-on support to help your team fix findings efficiently.",
    icon: "report",
  },
];

export const processSteps = [
  {
    step: 1,
    title: "Discovery & Scoping",
    description:
      "We learn your environment, define test boundaries, and align on goals, timelines, and compliance requirements.",
  },
  {
    step: 2,
    title: "Reconnaissance",
    description:
      "Our team maps your attack surface using passive and active techniques to identify potential entry points.",
  },
  {
    step: 3,
    title: "Penetration Testing",
    description:
      "Skilled testers simulate real-world attacks to exploit vulnerabilities and validate their business impact.",
  },
  {
    step: 4,
    title: "Analysis & Reporting",
    description:
      "Findings are documented with severity ratings, evidence, and step-by-step remediation recommendations.",
  },
  {
    step: 5,
    title: "Remediation Support",
    description:
      "We work with your developers to retest fixes, answer questions, and ensure vulnerabilities are fully resolved.",
  },
];

export const caseStudies = [
  {
    slug: "fintech-platform",
    title: "FinTech Platform Security Overhaul",
    industry: "Financial Services",
    summary:
      "Discovered 23 critical vulnerabilities in a payment processing platform, enabling the client to secure $2M+ in daily transactions.",
    results: [
      "23 critical findings remediated",
      "PCI-DSS compliance achieved",
      "Zero breaches post-engagement",
    ],
    challenge:
      "A fast-growing payment processing platform needed to achieve PCI-DSS compliance before launching to enterprise clients. Their internal security team lacked offensive security expertise to identify hidden vulnerabilities.",
    approach:
      "We conducted a comprehensive web application and API penetration test over three weeks, combining automated scanning with manual testing of authentication flows, payment logic, and third-party integrations.",
    outcome:
      "All 23 critical and high-severity findings were remediated within 60 days. The platform passed its PCI-DSS audit on the first attempt and has maintained a clean security record since.",
    services: ["Web Application Penetration Testing", "API Security Testing"],
    duration: "3 weeks",
  },
  {
    slug: "healthcare-mobile",
    title: "Healthcare Mobile App Assessment",
    industry: "Healthcare",
    summary:
      "Comprehensive mobile penetration test uncovered PHI exposure risks in a patient-facing iOS and Android application.",
    results: [
      "HIPAA-aligned security posture",
      "Encrypted local storage implemented",
      "API auth hardened",
    ],
    challenge:
      "A healthcare startup's patient portal app stored sensitive health data on mobile devices. They needed assurance that PHI was protected before a hospital system partnership review.",
    approach:
      "Our mobile security specialists performed static and dynamic analysis on both iOS and Android builds, tested API endpoints, evaluated certificate pinning, and attempted local data extraction.",
    outcome:
      "We identified insecure local storage and weak API token handling. After remediation, the app met HIPAA technical safeguard requirements and passed the hospital system's security review.",
    services: ["Mobile Application Penetration Testing", "API Security Testing"],
    duration: "2 weeks",
  },
  {
    slug: "saas-api",
    title: "SaaS API Security Program",
    industry: "Technology",
    summary:
      "Built a recurring API security testing program for a B2B SaaS company serving 500+ enterprise customers.",
    results: [
      "40+ API endpoints secured",
      "OAuth implementation fixed",
      "Quarterly retest cadence established",
    ],
    challenge:
      "A B2B SaaS platform with 40+ API endpoints had no formal API security testing process. Enterprise customers were increasingly requesting proof of security assessments.",
    approach:
      "We mapped the full API surface, tested authentication and authorization across all endpoints, evaluated OAuth 2.0 implementation, and established a quarterly retest schedule integrated into their release cycle.",
    outcome:
      "Critical OAuth misconfiguration was fixed before exploitation. The company now provides customers with quarterly security attestation reports and has reduced security questionnaire response time by 70%.",
    services: ["API Security Testing", "Vulnerability Assessment"],
    duration: "Ongoing (quarterly)",
  },
];

export const blogPosts = [
  {
    slug: "owasp-top-10-guide",
    title: "Understanding the OWASP Top 10 in 2026",
    excerpt:
      "A practical breakdown of the most critical web application security risks and how to defend against them.",
    date: "2026-06-15",
    category: "Web Security",
    readTime: "8 min read",
    author: "Sarah Mitchell",
    content: [
      "The OWASP Top 10 remains the most referenced standard for web application security risks. Understanding these categories helps development teams prioritize defenses and security teams focus testing efforts where they matter most.",
      "Broken access control continues to rank at the top. This includes users accessing data or functions they shouldn't — such as viewing another user's profile by changing an ID in the URL. Prevent it with server-side authorization checks on every request, not just hiding UI elements.",
      "Cryptographic failures involve sensitive data exposed due to weak or missing encryption. Always use TLS 1.2+ for data in transit and AES-256 or equivalent for data at rest. Never store passwords in plain text — use bcrypt, Argon2, or scrypt with appropriate work factors.",
      "Injection attacks — SQL, NoSQL, OS command, and LDAP injection — occur when untrusted data is sent to an interpreter. Use parameterized queries, ORMs with proper escaping, and input validation as defense-in-depth layers.",
      "Security misconfiguration is one of the easiest issues to fix but most commonly found in penetration tests. Disable default credentials, remove unnecessary features, keep frameworks patched, and follow hardening guides for your stack.",
      "At ByteLock Security, we test every OWASP Top 10 category during web application engagements. If you're unsure where your application stands, a focused assessment can identify your highest-risk gaps before attackers do.",
    ],
  },
  {
    slug: "api-security-checklist",
    title: "API Security Checklist for Developers",
    excerpt:
      "Essential security controls every developer should implement before shipping an API to production.",
    date: "2026-05-28",
    category: "API Security",
    readTime: "6 min read",
    author: "Alex Chen",
    content: [
      "APIs are the backbone of modern applications, and they're a prime target for attackers. Before you ship, run through this checklist to cover the fundamentals.",
      "Authentication: Use industry-standard protocols (OAuth 2.0, OpenID Connect). Avoid rolling your own auth. Implement short-lived access tokens and secure refresh token rotation.",
      "Authorization: Verify permissions on every endpoint, not just at the gateway. Test for horizontal privilege escalation (accessing another user's resources) and vertical escalation (gaining admin access).",
      "Input validation: Validate all input against a strict schema. Reject unexpected fields. Set maximum payload sizes. Rate-limit endpoints to prevent abuse and brute-force attacks.",
      "Error handling: Return generic error messages to clients. Log detailed errors server-side only. Never expose stack traces, database queries, or internal paths in API responses.",
      "Logging and monitoring: Log authentication events, authorization failures, and input validation errors. Set up alerts for anomalous patterns like credential stuffing or unusual data access volumes.",
      "Documentation security: Ensure your API docs don't expose internal endpoints or admin routes. Use separate environments for development, staging, and production with distinct credentials.",
    ],
  },
  {
    slug: "mobile-app-threats",
    title: "Top Mobile App Security Threats",
    excerpt:
      "From insecure data storage to certificate pinning bypass — the threats every mobile team should know.",
    date: "2026-05-10",
    category: "Mobile Security",
    readTime: "7 min read",
    author: "Marcus Johnson",
    content: [
      "Mobile applications face a unique threat landscape. Devices are physically accessible, apps can be reverse-engineered, and platform security models differ between iOS and Android.",
      "Insecure data storage is the most common finding in our mobile assessments. Sensitive data stored in SharedPreferences, NSUserDefaults, or SQLite without encryption can be extracted from rooted or jailbroken devices — and sometimes from non-rooted devices too.",
      "Insufficient transport layer protection means apps that don't enforce TLS, accept self-signed certificates, or disable certificate validation entirely. Always use certificate pinning for high-security apps, but implement it correctly with backup pins.",
      "Client-side code is not secret. Attackers can decompile Android APKs and analyze iOS binaries. Never embed API keys, encryption keys, or business logic that should remain server-side in the mobile app.",
      "Improper platform usage includes misusing Keychain, Android Keystore, biometric APIs, or deep linking. Each platform has security APIs designed for specific use cases — use them as intended.",
      "Regular mobile penetration testing should be part of your release cycle, especially before major feature launches or when handling sensitive data like payments or health information.",
    ],
  },
  {
    slug: "pentest-vs-vuln-scan",
    title: "Penetration Testing vs Vulnerability Scanning",
    excerpt:
      "Learn when you need automated scanning versus hands-on penetration testing for your security program.",
    date: "2026-04-22",
    category: "Industry",
    readTime: "5 min read",
    author: "Priya Sharma",
    content: [
      "Organizations often ask whether they need vulnerability scanning, penetration testing, or both. The answer depends on your goals, compliance requirements, and risk tolerance.",
      "Vulnerability scanning is automated and fast. Tools like Nessus, Qualys, or OpenVAS check for known CVEs, misconfigurations, and missing patches. It's ideal for continuous monitoring and baseline hygiene checks.",
      "Penetration testing is manual and deep. Certified testers think like attackers — chaining vulnerabilities, exploiting business logic flaws, and finding issues that scanners miss. It's ideal before launches, after major changes, and for compliance audits.",
      "Scanners produce false positives and miss context. A scanner might flag a finding as critical that isn't exploitable in your environment, or miss a critical auth bypass that requires human creativity to discover.",
      "Best practice: use automated scanning continuously for known vulnerabilities, and schedule penetration tests annually or after significant changes. Many compliance frameworks (PCI-DSS, SOC 2, HIPAA) require both.",
      "ByteLock Security offers both vulnerability assessments and full penetration testing. We can help you design a testing cadence that matches your risk profile and compliance needs.",
    ],
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: "500+", label: "Engagements Completed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "15+", label: "Years Combined Experience" },
  { value: "24/7", label: "Incident Response Ready" },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export const staticRoutes = [
  "",
  "/services",
  "/how-it-works",
  "/case-studies",
  "/about",
  "/blog",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
];
