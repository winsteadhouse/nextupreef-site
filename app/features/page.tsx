import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Features: The Complete Reef Tank Tracking & AI App",
  description:
    "Every NextUpReef feature in one place: reef tank parameter logging (50+ parameters with ICP lab results), Reef AI Advisor, Reef AI Chat, Stocking Advisor, livestock and equipment tracking, cost tracking, Reef Score, a Dosing screen with reminders and a dose calculator, Shelly automation, Neptune Apex control, Tank Builds and the Build Planner.",
  alternates: { canonical: "https://nextupreef.com/features" },
  openGraph: {
    title: "Features — NextUpReef: The Complete Reef Tank Tracking & AI App",
    description:
      "Reef tank parameter tracking, built-in AI advisors, livestock and equipment tracking, cost tracking, automation, Tank Builds — everything NextUpReef does, in one place.",
    url: "https://nextupreef.com/features",
    images: [{ url: "/brand/og-image-v2.png", width: 1200, height: 630 }],
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NextUpReef",
  operatingSystem: "iOS, Android",
  applicationCategory: "LifestyleApplication",
  applicationSubCategory: "Aquarium Tracking",
  description:
    "The complete reef tank tracking and AI app. Log parameters, get AI-powered reef advice, track livestock, equipment, and cost, automate dosing and lighting, and monitor your tank 24/7.",
  url: "https://nextupreef.com/features",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: [
    "Reef tank parameter logging and trend charts",
    "Custom parameter target ranges",
    "Triton ICP lab result import: 45 elements, heavy metals and trace elements",
    "Reef AI Advisor chemistry analysis",
    "Reef AI Chat",
    "AI Stocking Advisor",
    "AI photo parameter logging",
    "Livestock, equipment, coral, and dosing tracking",
    "Reef tank cost and investment tracking",
    "Reef Score and Stability Score",
    "Water change and maintenance reminders",
    "Shelly smart outlet automation",
    "Dosing checklist, daily dosing reminder, and dose calculator",
    "Automated dosing and lighting",
    "Neptune Apex integration",
    "Jebao & Jecod pump control",
    "Shelly temperature probe",
    "Web dashboard for Pro members",
    "Community leaderboard",
    "Tank Builds public build threads",
    "Build Planner pre-purchase cost estimate",
    "Dosing brand and product catalog",
    "90-day dose history",
    "6-phase Tank Journey guided setup",
    "Monthly tank photo timeline",
    "Multiple tank support",
    "Achievement badges",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is NextUpReef free?",
      acceptedAnswer: { "@type": "Answer", text: "Yes. NextUpReef is free to download and the core of the app — parameter logging, trend charts, My Reef tracking, monthly tank photos, Reef and Stability scores, the community leaderboard, and the Tank Journey — is free to use. AI features and automation are part of NextUpReef Pro, which every new account can try free for 30 days with no credit card." },
    },
    {
      "@type": "Question",
      name: "What do I get with NextUpReef Pro?",
      acceptedAnswer: { "@type": "Answer", text: "Pro unlocks all four AI features (Reef AI Advisor, Reef AI Chat, Stocking Advisor, and AI Photo Logging), the dose calculator and daily dosing reminder, Shelly automation and device control, automated dosing and lighting, Neptune Apex control, the web dashboard, unlimited tanks and reminders, the Tank Journal, and extended history. It is $4.99/month or $39.99/year." },
    },
    {
      "@type": "Question",
      name: "What is Tank Builds?",
      acceptedAnswer: { "@type": "Answer", text: "Tank Builds is a build thread for your tank, inside the app. Share what you are running, what you are still deciding on, and photos as it comes together, and ask questions that other reefers answer. The equipment, livestock and photos you already log fill the timeline in for you, and an unanswered question is promoted to the top of your build rather than buried. Browsing and replying to other builds is free for everyone; starting your own is free until January 5, 2027 and part of Pro after that. You can turn a build off at any time and your posts are kept." },
    },
    {
      "@type": "Question",
      name: "Does NextUpReef work on iPhone and Android?",
      acceptedAnswer: { "@type": "Answer", text: "Yes. NextUpReef is a native app for both iOS and Android, and your data syncs to your account so it is available on any device you sign in to." },
    },
    {
      "@type": "Question",
      name: "Do I need any special hardware?",
      acceptedAnswer: { "@type": "Answer", text: "No. NextUpReef works as a tracking, dosing and AI app on its own, and the Dosing screen works even if you dose by hand. Hardware is optional: connect the Jebao pumps or Neptune Apex you already own, or add Shelly smart outlets for automated dosing and lighting. CoralVue HYDROS is supported too." },
    },
  ],
};

export default function FeaturesPage() {
  return (
    <main style={{ background: "var(--bg-dark)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* HERO */}
      <section style={{ padding: "88px 24px 56px", maxWidth: "1080px", margin: "0 auto", textAlign: "center" }}>
        <div className="section-label" style={{ justifyContent: "center" }}>Features</div>
        <h1 style={{ fontSize: "clamp(34px, 6vw, 60px)", fontWeight: 900, margin: "16px 0 20px", letterSpacing: "-0.04em", lineHeight: 1.05 }}>
          Everything NextUpReef does,<br />
          <span style={{ background: "linear-gradient(135deg, var(--reef) 0%, var(--reef-soft) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>in one place.</span>
        </h1>
        <p style={{ fontSize: "18px", color: "var(--text-muted)", lineHeight: 1.7, maxWidth: "640px", margin: "0 auto 36px" }}>
          NextUpReef is the complete reef tank app — parameter tracking, built-in AI advisors, livestock and equipment tracking, cost tracking, automation, and 24/7 monitoring. Free to download, with a 30-day Pro trial on every new account.
        </p>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center", maxWidth: "760px", margin: "0 auto" }}>
          <a href="#compare" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>Free vs Pro</a>
          <a href="#tracking" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>Tracking</a>
          <a href="#ai" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>AI</a>
          <a href="#my-reef" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>My Reef</a>
          <a href="#par-map" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>PAR Map</a>
          <a href="#scores" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>Scores</a>
          <a href="#maintenance" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>Reminders</a>
          <a href="#dosing" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>Dosing</a>
          <a href="#automation" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>Automation</a>
          <a href="#community" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>Community</a>
          <a href="#builds" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>Tank Builds</a>
          <a href="#journey" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>Tank Journey</a>
          <a href="/faq" style={{ fontSize: "13px", fontWeight: 700, color: "var(--reef)", textDecoration: "none", padding: "6px 14px", borderRadius: "999px", background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)" }}>FAQ</a>
        </div>
      </section>

      {/* FREE VS PRO */}
      <section id="compare" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "64px 24px", maxWidth: "880px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">Free vs Pro</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>What’s free, what’s Pro.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>
          The core of NextUpReef is free forever. Pro adds the AI features, automation, and power-user tools. It is $4.99/month or $39.99/year, and every new account gets a free 30-day Pro trial with no credit card.
        </p>
        <div style={{ overflowX: "auto", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ padding: "16px", textAlign: "left", fontSize: "13px", fontWeight: 900, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Feature</th>
                <th style={{ padding: "16px 12px", textAlign: "center", fontSize: "13px", fontWeight: 900, color: "var(--text-light)" }}>Free</th>
                <th style={{ padding: "16px 12px", textAlign: "center", fontSize: "13px", fontWeight: 900, color: "var(--reef)" }}>Pro</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Parameter logging & trend charts (10 everyday parameters)</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>ICP lab results: 45 more elements, 50+ parameters in all</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Custom target ranges</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>My Reef: livestock, equipment, dosing, cost</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>PAR map: your meter readings on your tank, and where corals fit</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Dosing screen: daily checklist & one-tap logging</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Reef Score & Stability Score</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Community leaderboard</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Build Planner</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Tank Builds: browse &amp; reply</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Tank Builds: start your own</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--text-light)", fontWeight: 700, fontSize: "13px" }}>Free until Jan 5</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Tank Journey guided setup</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Monthly tank photos</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Water change & maintenance reminders</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--text-light)", fontWeight: 700, fontSize: "13px" }}>Up to 3</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--text-light)", fontWeight: 700, fontSize: "13px" }}>Unlimited</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Daily dosing reminder</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Dose calculator</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Multiple tanks</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--text-light)", fontWeight: 700, fontSize: "13px" }}>1 tank</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--text-light)", fontWeight: 700, fontSize: "13px" }}>Unlimited</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Tank Journal with photos</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Reef AI Advisor (AI chemistry analysis)</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Reef AI Chat</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Stocking Advisor</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>AI Photo Logging</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Shelly automation & device control</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Automated dosing & lighting</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Integrations (Jebao, Apex, Shelly, HYDROS)</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Web dashboard (portal.nextupreef.com)</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
              <tr style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <td style={{ padding: "13px 16px", fontSize: "14px", color: "var(--text-light)", fontWeight: 600 }}>Extended history (6 months+)</td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "rgba(139,158,179,0.4)" }}>—</span></td>
                <td style={{ padding: "13px 12px", textAlign: "center" }}><span style={{ color: "var(--reef)", fontWeight: 900 }}>✓</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* PARAMETER TRACKING */}
      <section id="tracking" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">Parameter Tracking</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>Log every parameter,<br />see every trend.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>NextUpReef is built around fast, accurate logging. Record alkalinity, calcium, magnesium, nitrate, phosphate, salinity, pH, temperature, ammonia and nitrite — color-coded against your targets the moment you type, with last values pre-filled so a full test session takes seconds. Add a Triton ICP lab test and you&apos;re tracking over 50 parameters, down to the trace elements and heavy metals.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Fast parameter logging</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Alk, Ca, Mg, NO3, PO4, salinity, pH, temp, ammonia and nitrite. Last values pre-fill automatically and each entry is color-coded green / amber / red against your target the instant you type it. Upload your ICP results and you&apos;re tracking over 50 parameters.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Custom target ranges</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Set your own ideal range for every parameter, or use research-backed defaults. The whole app — colors, scores, and AI — grades against your targets, not someone else’s.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Add or remove parameters</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Track only what you test. Turn parameters on or off so your log stays clean and relevant to your tank.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Trend charts</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>A chart for every parameter with your target range banded in and water-change markers overlaid, so you can see exactly when and why something shifted.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Backdate and edit</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Forgot to log yesterday? Backdate any entry, or edit and correct past logs so your history stays honest.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>ICP lab results <span style={{ fontSize: "11px", fontWeight: 800, color: "#0EA5E9", marginLeft: "6px" }}>PRO</span></div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Import your Triton ICP and see all 45 elements against the lab&apos;s targets. Heavy metals are flagged first, anything off is explained using what you dose and the media you run, and your own kit is checked against the lab. Goby and the Reef AI Advisor use it too. <Link href="/blog/reef-tank-icp-test-results" style={{ color: "var(--reef)", fontWeight: 700 }}>How to read an ICP</Link></div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Apex auto-import</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Running a Neptune Apex? Pull pH, salinity, temperature and Trident alk, calcium and magnesium straight into your log — no manual re-entry.</div>
          </div>
        </div>
      </section>

      {/* AI FEATURES */}
      <section id="ai" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">AI Features</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>AI that knows<br />your actual tank.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>Most reef apps just store your data, or export it so you can paste it into some other AI. NextUpReef builds the AI in — and it already knows your parameters, equipment, livestock, dosing, and full history. Every AI feature is part of NextUpReef Pro.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Reef AI Advisor</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>A full AI chemistry analysis of your reef tank, refreshed every 24 hours. What’s dialed in, what needs attention, and the exact next steps — ranked by priority, written for your tank.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Reef AI Chat</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>AI chat that knows your parameters and your livestock. Ask why your alk is dropping or whether a tang fits, and get a real answer about your tank instead of a generic web search.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Stocking Advisor</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>AI compatibility, bioload, and aggression checks across your fish, corals, and inverts. It flags real conflicts before they happen and suggests what to add next.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>AI Photo Logging</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Point your camera at any test kit — Hanna checkers, API, Red Sea, Salifert, Milwaukee — and AI reads the values and fills in your parameter log. You review before saving.</div>
          </div>
        </div>
      </section>

      {/* MY REEF */}
      <section id="my-reef" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">My Reef</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>Everything in your tank,<br />in one place.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>My Reef is the home base for everything in your tank — every fish, coral, and invert, every piece of gear, your dosing, your lighting, your monthly photos, and what it all cost. It is not a static list: it powers your scores, your reminders, and the AI.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Livestock tracking</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Every fish, coral, and invert linked to catalog care data — adult size, temperament, reef-safety, placement, and flow. Track health status, acquisition date, and cost per animal.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Frag and lineage</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Split or frag a colony and keep the lineage connected, so a mother colony and its frags stay linked over time.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Equipment tracking</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Log skimmer, pumps, reactors, ATO, heater, and controllers with brand, model, and settings like flow rate — your whole hardware setup documented in one place.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Dosing products</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Pick the brand then the product from a catalog of 80+ supplements, or add your own, with the part (alk, Ca, Mg), label strength, daily amount, and how you dose it: by hand, your own dosing pump, a Shelly plug or Apex outlet, or through your ATO.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Lighting</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Track your fixtures and their schedules so your whole light setup lives alongside the rest of your reef.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Monthly photo timeline</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>One photo per month builds a growth timeline you can scroll back through to watch your reef mature.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Investment tracking</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>See what your reef actually costs — livestock, equipment, and lighting totaled up and broken down by category.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Tank Journal</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Keep dated, private journal entries with photos to record what you did and what changed. (Pro)</div>
          </div>
        </div>
      </section>

      {/* PAR MAP */}
      <section id="par-map" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">PAR Map</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>Map your light.<br />Place corals from real numbers.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>Have a PAR meter, or borrowed one for the afternoon? Put every reading on a front view of your own tank and keep it. Free for every account. <Link href="/blog/reef-tank-par-map" style={{ color: "var(--reef)", fontWeight: 700 }}>See how it works</Link>.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px", alignItems: "center" }}>
          <div style={{ maxWidth: "320px", margin: "0 auto", borderRadius: "22px", overflow: "hidden", border: "1px solid rgba(44,196,214,0.25)", boxShadow: "0 20px 60px rgba(0,0,0,0.45)" }}>
            <Image src="/screenshots/par/par-map-overview.png" alt="NextUpReef PAR map with PAR meter readings placed over a photo of a reef tank and the lowest, average and highest reading below" width={1080} height={1470} style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
          <div style={{ display: "grid", gap: "16px" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Readings on your own tank</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Tap where you held the meter and type the number. The map is drawn over your tank photo, top of the tank to the sand, and shades in after three readings.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Front, middle and back</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Tag each reading by how far back it was. The back of a tank often gets less light than the front, and the map shows that as a number.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Where each coral fits</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Your corals are listed with the PAR range they generally do well in. Tap one and the map lights up the parts of the tank that suit it.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Light settings saved with every map</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Fixtures, channel levels and mounting height are stored with each dated map, so you can compare before and after a change.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Measured, never guessed</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>The app only maps readings you took. It does not estimate PAR from a fixture or a setting.</div>
          </div>
          </div>
        </div>
      </section>

      {/* REEF SCORE & STABILITY */}
      <section id="scores" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">Reef Score & Stability</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>Two scores that grade<br />how you keep your reef.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>NextUpReef turns your logs into two simple 0—100 scores so you always know where your tank stands — and whether it’s trending the right way.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Reef Score</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>A 0-100 grade of your overall parameter health, logging consistency, water-change cadence, equipment, and tank maturity. One number for how well the tank is being kept.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Stability Score</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>A 0-100 grade of how steady you hold the big four — alkalinity, calcium, magnesium, and salinity — over time. In reef keeping, stability beats perfection, and this rewards it.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Score history</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Both scores are snapshotted over time so you can see the effect of a new doser, a schedule change, or a rough week at a glance.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Score breakdown</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Tap into either score to see exactly what is helping and what is dragging it down, so you know what to fix next.</div>
          </div>
        </div>
      </section>

      {/* MAINTENANCE & REMINDERS */}
      <section id="maintenance" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">Maintenance & Reminders</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>Never miss a water change<br />or a filter sock again.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>Set your routine once and let the app keep you on schedule with push notifications — water changes, filter socks, carbon, RO/DI, skimmer cleaning, and anything else you run. Dosing gets its own single daily reminder (see below).</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Water change schedules</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Set frequency, day, and percentage. NextUpReef reminds you when one is due and logs it on your charts when you mark it done.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Maintenance reminders</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Recurring reminders for filter socks, carbon swaps, RO/DI filters, skimmer cleaning, probe calibration, and any custom task.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Push notifications</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>On-time reminders delivered to your phone, with quiet hours so you’re never pinged in the middle of the night.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Mark done, see it logged</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Check off a task and it is recorded, so you have a real maintenance history instead of a guess.</div>
          </div>
        </div>
      </section>

      {/* DOSING */}
      <section id="dosing" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">Dosing</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>However you dose,<br />keep it on track.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>By hand, with your own dosing pump, or fully automated, every dose lives on one Dosing screen. See what&rsquo;s due, log it with one tap, and watch whether alkalinity, calcium and magnesium are holding steady. No controller required.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px", alignItems: "center" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
              <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Daily checklist</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Everything due today in one list: hand doses, your own pump, and automated doses. Tap Dosed to log one. Doses due every few days show up on the right day.</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
              <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Alk, Ca & Mg balance</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>A quick read on whether each one is steady, rising or falling across your recent tests, with test noise filtered out so one odd reading doesn’t fool you.</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
              <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Dose calculator (Pro)</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Dial in your daily dose from your own test trend, or fix a low reading safely, split over days so alkalinity never rises more than 1 dKH a day.</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
              <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Daily dosing reminder (Pro)</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>One push a day at the time you pick, listing what’s still due. If everything is logged, it stays quiet.</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
              <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>A real product catalog</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>80+ products from 19 brands &mdash; Red Sea, Seachem, Brightwell, Tropic Marin, ESV, BRS, plain baking soda and more. Pick the brand, then the product, and the known label strength fills in so the math is right. Dosing something we don&rsquo;t list? Type it in.</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
              <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Dose history</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Ninety days of doses, grouped by day and totalled per product, with where each one came from &mdash; logged by hand, run by a schedule, or read back off your doser.</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
              <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Already have a doser?</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Connect a Jebao doser or a CoralVue HYDROS and the app reads what it actually dosed, in millilitres, instead of asking you to confirm a pump you already trust. Nothing to log.</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
              <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Knows your dosing</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Reef AI Advisor and Reef AI Chat know your dosing products and amounts, so advice about a falling alk reading starts from what you actually dose.</div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <Image src="/screenshots/site-v3/phones-dosing.png" alt="NextUpReef Dosing screen with alkalinity, calcium and magnesium balance, today’s doses and the dose calculator, in front of an automated doser confirming 20 of 30 mL today" width={1227} height={1434} style={{ width: "100%", maxWidth: "420px", height: "auto" }} />
          </div>
        </div>
      </section>

      {/* AUTOMATION & DEVICE CONTROL */}
      <section id="automation" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">Automation & Device Control</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>Your reef runs itself,<br />even when you’re away.</h2>
        <p style={{ fontSize: '17px', color: 'var(--text-muted)', lineHeight: 1.7, margin: '0 0 32px', maxWidth: '680px' }}>Connect your Jebao pumps, a Neptune Apex, Shelly smart outlets or CoralVue HYDROS and run your reef from one app: set flow and wave modes, sync probes, control equipment, and automate dosing and lighting. Schedules are saved to the device, so they keep going 24/7 even when your phone is off. More brands are being added. Control and automation are part of NextUpReef Pro.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Jebao &amp; Jecod pumps</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Set flow and wave mode from anywhere, run Feed Mode, and get told the moment a pump jams or runs dry. Your real flow in GPH feeds your turnover automatically. Jebao dosers are read too &mdash; their schedule and what each head put in.</div>
          </div>
          <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "16px", padding: "22px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Shelly temperature probe</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>A Shelly Pill with a temperature probe reads your actual water and feeds it into your log, charts and scores, with high and low alerts. No controller needed.</div>
          </div>
          <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "16px", padding: "22px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Shelly smart outlets</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Connect any Shelly Plug US Gen4 in minutes — no Shelly app needed. Tag it as a doser, heater, light, skimmer, or return pump and control it directly from NextUpReef.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Automated dosing</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Calibrate your pump once, set a daily mL target, pick a schedule. NextUpReef writes it to the outlet so doses run on time even if your internet drops. On a Shelly plug, power draw confirms each dose and you get an alert if one is missed.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Lighting automation</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Set on/off times and ramp schedules per fixture. Link a Shelly outlet and the schedule is pushed to the plug automatically.</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '22px 24px' }}>
            <div style={{ fontSize: '16px', fontWeight: 900, color: 'var(--text-light)', marginBottom: '8px' }}>Neptune Apex</div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.65 }}>Connect the Apex you already own. Sync probes into your logs, control every outlet, run Feed Mode, set heater temperatures, and schedule dosing on a regular outlet and pump. Every dosing program gets a built-in shutoff so a dose can’t run long.</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '14px', padding: '22px 24px' }}>
            <div style={{ fontSize: '16px', fontWeight: 900, color: 'var(--text-light)', marginBottom: '8px' }}>CoralVue HYDROS <span style={{ fontSize: '11px', fontWeight: 800, color: '#A78BFA', marginLeft: '6px' }}>EARLY ACCESS</span></div>
            <div style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.65 }}>Cloud-connected, so it works from anywhere: pH, temperature, salinity and alkalinity tests sync into your logs around the clock. Switch outputs, set pump levels, and run Feeding or Water Change mode. Dose history reads back off the doser in millilitres, and the app tells you when a doser has been suspended.</div>
          </div>
          <div style={{ background: "rgba(44,196,214,0.06)", border: "1px solid rgba(44,196,214,0.3)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Tank Display</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Stand a tablet by the tank and NextUpReef fills the screen: live temperature and pH, every parameter and its trend, your equipment, today&apos;s doses and what&apos;s due next. One tap for Feed Mode. No scrolling, no tapping.</div>
          </div>
          <div style={{ background: "rgba(44,196,214,0.06)", border: "1px solid rgba(44,196,214,0.3)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Tank Hub</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>An Apex, ReefRun, ProfiLux or Shelly plug only answers on your home WiFi. Leave that same tablet on the network and it reads them for you and relays it to your phone, so the app keeps working from anywhere. Monitoring and convenience, not life support &mdash; your controller stays in charge.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Control Center</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>A unified dashboard of every outlet: status, live power draw, and quick on/off controls, all in one place.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Runs on the device</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Schedules live on the plug or the Apex, not on our servers or your phone. Your reef stays dosed and lit through internet outages, router reboots, and travel.</div>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section id="community" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">Community</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>Compare with<br />the best tanks.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>The community leaderboard ranks public tanks by their combined Reef and Stability score. See where you stand, browse the setups at the top, and learn from real reefs instead of forum theory. <Link href="#builds" style={{ color: "var(--reef)", fontWeight: 700 }}>Tank Builds</Link> lives here too.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Leaderboard</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>See where your tank ranks. Browse top tanks and study their parameters, salt mix, equipment, and lighting setups.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Tanks like yours</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Compare your parameters against tanks of a similar type and size, so the benchmark actually fits your reef.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Public or private</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>You choose. Keep a tank private, or make it public to join the leaderboard and community feed. Some details are always private.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Likes and comments</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Share progress, get feedback, and connect with other reefers around real tanks and real data.</div>
          </div>
        </div>
      </section>


      {/* TANK BUILDS */}
      <section id="builds" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">Tank Builds</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>Build it in the open.<br />Get answers before you buy.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>Reefers have kept build threads on forums for twenty years, because a reef is slow and a thread is the only format that matches it. Tank Builds is that inside the app — except the equipment, livestock and photos you already log write most of it for you. Free for everyone until January 5, 2027, then part of Pro. Reading and replying stays free.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Build in the open</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Share a build as it comes together — what you’re running, what you’re still deciding on, and how it looks along the way. Browsing other people’s builds is free for everyone.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>It fills itself in</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Equipment install dates and the day each animal went in land on the build’s timeline automatically, so the thread stays true whether or not you felt like writing that week.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Questions that can’t get buried</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Post an update or ask a question. An unanswered question is promoted to the top of your build instead of sitting at post #47, and a Needs answers filter sends readers straight to people who are stuck.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Still deciding on</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Mark a piece of gear as undecided and it joins a standing list on your build. Someone arriving three weeks later can still tell you what they think of that light.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>What builds your size ran</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>What other builds in your gallon range actually run, drawn from real tanks in the app. What people ran — not a recommendation.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Off whenever you want</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>One tap takes a build off Tank Builds and nobody can see it. Your posts and replies are kept, so turning it back on brings the thread with it.</div>
          </div>
        </div>
      </section>

      {/* TANK JOURNEY */}
      <section id="journey" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">Tank Journey</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>Built for day one.<br />Grows with your reef.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>New to reefing? It starts before you own a tank, with a Build Planner that prices the whole thing, then guides you through every phase — from first fill to established reef — with step-by-step checklists, what to do next, and why it matters. Experienced reefers can skip it and go straight to advanced tracking.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Build Planner</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Phase 0, before you spend anything. Pick a size and what you want to keep, and get an upfront range and an honest first-year running cost, broken down line by line as essential, recommended or optional — plus what to buy in which order. You don’t need a tank yet to use it.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>6-phase guided setup</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Tank setup, cycling, the ugly phase, first fish, first coral, and established reef. Always know where you are and what comes next.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Step-by-step checklists</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Required and suggested tasks for each phase, with the reasoning behind them. Check them off as you go.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Scales with experience</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Advanced parameter tracking, stability scoring, and AI analysis are there from the start for reefers who want them.</div>
          </div>
        </div>
      </section>

      {/* MORE */}
      <section id="more" style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "1080px", margin: "0 auto", scrollMarginTop: "80px" }}>
        <div className="section-label">More</div>
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: "12px 0 16px", letterSpacing: "-0.03em", lineHeight: 1.12, color: "var(--text-light)" }}>The details that<br />add up.</h2>
        <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "0 0 32px", maxWidth: "680px" }}>Smaller features that make day-to-day reefing easier across the whole app.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Multiple tanks</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Run more than one system? Track each tank separately with its own livestock, equipment, logs, and scores. (Multiple tanks are a Pro feature.)</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Web dashboard</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>See your reef on a big screen. Go to portal.nextupreef.com on a computer or tablet for full-screen trends, every chart, your readings table and CSV export. (Pro)</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Achievement badges</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Dozens of badges for milestones, consistency, and growth, so your progress is recognized as your reef matures.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Multiple tank types</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Mixed reef, SPS, LPS, softie, nano, ULNS, and fish-only systems are all supported, and the app tailors targets and guidance to your type.</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "14px", padding: "22px 24px" }}>
            <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Your data stays yours</div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>Your tank data is never used to train AI models. Private details stay private, and you can delete your account and data whenever you want.</div>
          </div>
        </div>
      </section>

      {/* RECENTLY SHIPPED */}
      <section style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "880px", margin: "0 auto" }}>
        <div className="section-label">What’s new</div>
        <h2 style={{ fontSize: "clamp(24px, 3.5vw, 32px)", fontWeight: 900, margin: "12px 0 28px", letterSpacing: "-0.03em", color: "var(--text-light)" }}>New in NextUpReef.</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>November 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>PAR map</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Put your PAR meter readings on a front view of your own tank, tagged front, middle or back. See where each coral fits, and keep your light settings with every map.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>November 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Dose history, and dosers that report back</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Ninety days of doses, grouped by day and totalled per product, with where each came from. Connect a Jebao doser or a CoralVue HYDROS and the app reads what it actually dosed in millilitres &mdash; no confirming a pump you already trust.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>November 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>A dosing catalog worth picking from</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>80+ products across 19 brands. Pick the brand, then the product, and the label strength fills in so the math is right. Dosing something we don&rsquo;t list? Type it in.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>October 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Tank Builds</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Share your build as it comes together, and ask what light to get before you buy it. Your equipment, livestock and photos fill the timeline in for you, and an unanswered question goes to the top of the page instead of the bottom. Free for everyone until January 5, 2027.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>October 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Build Planner</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Phase 0, before you spend anything: pick a size and what you want to keep, and get an upfront range, an honest first-year running cost, and what to buy in which order. You don&rsquo;t need a tank yet to use it.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>September 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Tablet display and Tank Hub</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Put your whole tank full screen on a spare tablet, and leave it on your WiFi so it relays your Apex, ReefRun, ProfiLux and Shelly plugs to your phone from anywhere. No extra hardware. (Pro)</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>September 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>The Dosing screen</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Every dose in one place, with or without a controller: a daily checklist with one-tap logging, alk, calcium and magnesium balance, and a catalog of 80+ products with label strengths built in.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>September 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Dose calculator and daily dosing reminder</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Set your daily dose from your own test trend or fix a low reading safely, and get one push a day at your time listing what’s still due. (Pro)</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>September 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Web dashboard</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Your reef on a big screen at portal.nextupreef.com: full-screen trends, every chart, your readings table and CSV export. (Pro)</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>September 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Smarter AI advice</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Reef AI Advisor now weighs your tank’s age and ranks what’s urgent. Reef AI Chat knows your dosing and checks the math. Stocking Advisor accounts for tank age and size before suggesting livestock.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>September 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Safer Apex dosing</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Every Apex dosing program now gets a built-in shutoff so a dose can’t run long, and doses you run with Dose Now are logged.</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: '12px', fontWeight: 900, color: 'var(--reef)', textTransform: 'uppercase', letterSpacing: '0.04em', minWidth: '84px', paddingTop: '2px' }}>September 2026</div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 900, color: 'var(--text-light)', marginBottom: '3px' }}>Neptune Apex full control</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6 }}>Control every outlet on, off or auto, run Feed Mode, set heater temperatures, and dose. Name and tag each outlet to unlock the right controls, right from the app.</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: '12px', fontWeight: 900, color: 'var(--reef)', textTransform: 'uppercase', letterSpacing: '0.04em', minWidth: '84px', paddingTop: '2px' }}>September 2026</div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 900, color: 'var(--text-light)', marginBottom: '3px' }}>CoralVue HYDROS (early access)</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6 }}>Connect with your HYDROS device key: readings and alkalinity tests sync from the cloud around the clock, and you can switch outputs, set pump levels, change modes and start tests from the app.</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: '12px', fontWeight: 900, color: 'var(--reef)', textTransform: 'uppercase', letterSpacing: '0.04em', minWidth: '84px', paddingTop: '2px' }}>September 2026</div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 900, color: 'var(--text-light)', marginBottom: '3px' }}>Parameter trends and graphs</div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6 }}>Visual trend charts for temperature, pH and more, with your target range built in so you can spot drift at a glance.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>June 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Reef AI Chat</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>A full chat advisor that knows your parameters and your livestock, now with cleaner, easier-to-read replies.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>June 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Stocking Advisor</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>AI compatibility, bioload, and aggression checks across everything in your tank, built into My Reef.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>June 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>My Reef redesign</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>A cleaner home base for livestock, equipment, dosing, monthly photos, and total tank investment.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>May 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Catalog expansion</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>226 species and a full equipment catalog, every entry with complete care data and specs.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>May 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Control Center & Shelly</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Connect Shelly smart outlets and control your dosing, lighting, and equipment from the app.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>May 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Automated dosing</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Calibrate once, set a daily target, and let schedules run on the device even if your internet drops.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>May 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Neptune Apex auto-sync</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Pull pH, salinity, temperature, and Trident values automatically every 15 minutes.</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "16px", alignItems: "flex-start", paddingBottom: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div style={{ fontSize: "12px", fontWeight: 900, color: "var(--reef)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: "84px", paddingTop: "2px" }}>May 2026</div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "3px" }}>Tanks Like Yours</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>Compare your tank against similar reefs in the community to see how you stack up.</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "72px 24px", maxWidth: "760px", margin: "0 auto" }}>
        <div className="section-label">Questions</div>
        <h2 style={{ fontSize: "clamp(24px, 3.5vw, 32px)", fontWeight: 900, margin: "12px 0 28px", letterSpacing: "-0.03em", color: "var(--text-light)" }}>Common questions.</h2>
          <div key={0} style={{ marginBottom: "24px" }}>
            <h3 style={{ fontSize: "17px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px", lineHeight: 1.4 }}>Is NextUpReef free?</h3>
            <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7, margin: 0 }}>Yes. NextUpReef is free to download and the core of the app — parameter logging, trend charts, My Reef tracking, monthly tank photos, Reef and Stability scores, the community leaderboard, and the Tank Journey — is free to use. AI features and automation are part of NextUpReef Pro, which every new account can try free for 30 days with no credit card.</p>
          </div>
          <div key={1} style={{ marginBottom: "24px" }}>
            <h3 style={{ fontSize: "17px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px", lineHeight: 1.4 }}>What do I get with NextUpReef Pro?</h3>
            <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7, margin: 0 }}>Pro unlocks all four AI features (Reef AI Advisor, Reef AI Chat, Stocking Advisor, and AI Photo Logging), the dose calculator and daily dosing reminder, Shelly automation and device control, automated dosing and lighting, Neptune Apex control, the web dashboard, unlimited tanks and reminders, the Tank Journal, and extended history. It is $4.99/month or $39.99/year.</p>
          </div>
          <div key={2} style={{ marginBottom: "24px" }}>
            <h3 style={{ fontSize: "17px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px", lineHeight: 1.4 }}>Does NextUpReef work on iPhone and Android?</h3>
            <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7, margin: 0 }}>Yes. NextUpReef is a native app for both iOS and Android, and your data syncs to your account so it is available on any device you sign in to.</p>
          </div>
          <div key={3} style={{ marginBottom: "24px" }}>
            <h3 style={{ fontSize: "17px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px", lineHeight: 1.4 }}>Do I need any special hardware?</h3>
            <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7, margin: 0 }}>No. NextUpReef works as a tracking, dosing and AI app on its own, and the Dosing screen works even if you dose by hand. Hardware is optional: connect the Jebao pumps or Neptune Apex you already own, or add Shelly smart outlets for automated dosing and lighting. CoralVue HYDROS is supported too.</p>
          </div>
        <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.7, marginTop: "8px" }}>
          Looking for how-to answers and details on every screen? See the full{" "}
          <Link href="/faq" style={{ color: "var(--reef)", fontWeight: 700 }}>FAQ</Link>.
        </p>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container-narrow">
          <div className="cta-card">
            <h2>Start tracking your<br />whole reef free.</h2>
            <p>Free to download. 30-day Pro trial on every new account. No credit card required.</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap", marginTop: "8px" }}>
              <a href="https://apps.apple.com/us/app/nextupreef/id6760728959" target="_blank" rel="noopener noreferrer" className="btn primary large">App Store</a>
              <a href="https://play.google.com/store/apps/details?id=com.nextupreef.app" target="_blank" rel="noopener noreferrer" className="btn secondary large">Google Play</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}