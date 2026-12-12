import type { Metadata } from "next";
import Link from "next/link";
import YouTubeVideo from "@/components/YouTubeVideo";

export const metadata: Metadata = {
  title: "Best Reef Tank Apps for 2027 (Free & Paid Compared)",
  description:
    "Looking for a reef tank app or saltwater aquarium app for 2027? We compare price, charting, reminders, AI and controller support. Free and paid, iOS and Android.",
  alternates: {
    canonical: "https://nextupreef.com/blog/best-reef-tank-tracking-app",
  },
  openGraph: {
    title: "Best Reef Tank Apps for 2027 (Free & Paid Compared)",
    description:
      "An honest comparison of reef tank and saltwater aquarium apps for 2027, including AI advice and controller support.",
    url: "https://nextupreef.com/blog/best-reef-tank-tracking-app",
    images: [{ url: "/brand/og-image-v2.png", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Best Reef Tank Apps for 2027 (Free & Paid Compared)",
  description:
    "A comparison of reef tank and saltwater aquarium apps for 2027, including AI-powered options, free apps, and paid alternatives.",
  image: "https://nextupreef.com/brand/og-image-v2.png",
  author: { "@type": "Organization", name: "NextUpReef" },
  publisher: {
    "@type": "Organization",
    name: "NextUpReef",
    logo: { "@type": "ImageObject", url: "https://nextupreef.com/brand/logo-v2.png" },
  },
  datePublished: "2026-04-04",
  dateModified: "2026-12-12",
  mainEntityOfPage: "https://nextupreef.com/blog/best-reef-tank-tracking-app",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the best reef tank app?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on what you need. NextUpReef covers parameter logging, trend charts, dosing maths, reminders, equipment tracking and AI advice in one app, and connects to Apex, HYDROS, Jebao, Red Sea and Shelly hardware. Aquarimate covers freshwater and saltwater for a one-time price, and ReefBay adds a marketplace and community. Most reefers want charting and reminders rather than a spreadsheet, which is what separates the options.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a free reef tank tracking app?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. NextUpReef is free to use for parameter logging, trend charts, water change tracking and reminders, with a Pro tier for AI advice, multiple tanks and controller integrations. Several other reef apps offer a free tier with limits on how many tanks or logs you can keep.",
      },
    },
    {
      "@type": "Question",
      name: "What should a reef tank tracking app record?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "At minimum alkalinity, calcium, magnesium, nitrate, phosphate, salinity, pH and temperature, with the date of each test so you can see a trend rather than a single number. Water changes, dosing amounts and equipment maintenance are worth logging too, because most parameter swings trace back to one of those.",
      },
    },
    {
      "@type": "Question",
      name: "Can a reef app connect to an Apex or other controller?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Some can. NextUpReef reads from a Neptune Apex and CoralVue HYDROS over your home network, and controls Jebao wave pumps, Red Sea ReefRun pumps and Shelly smart outlets. Most log-only reef apps have no hardware integration at all, so readings have to be typed in by hand.",
      },
    },
  ],
};

export default function BestReefAppPost() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <article style={{ maxWidth: "760px", margin: "0 auto", padding: "80px 20px" }}>
        {/* Breadcrumb */}
        <p style={{ color: "var(--text-muted)", fontSize: "14px", fontWeight: "700", marginBottom: "32px" }}>
          <Link href="/" style={{ color: "var(--reef)" }}>Home</Link>
          {" › "}
          <Link href="/blog" style={{ color: "var(--reef)" }}>Blog</Link>
          {" › "}
          Best Reef Tank Tracking App
        </p>

        {/* Tags */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
          {["App Comparison", "AI Features", "iOS & Android"].map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: "12px", fontWeight: "700", padding: "4px 12px",
                borderRadius: "999px", background: "rgba(44,196,214,0.08)",
                border: "1px solid rgba(44,196,214,0.12)", color: "var(--reef)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 style={{ fontSize: "40px", fontWeight: "900", lineHeight: "1.2", marginBottom: "16px" }}>
          Best Reef Tank Apps for 2027 (Free &amp; Paid Compared)
        </h1>
        <p style={{ color: "var(--text-muted)", fontSize: "14px", fontWeight: "700", marginBottom: "48px" }}>
          Updated November 25, 2026 · 8 min read · By NextUpReef
        </p>

        <div style={{ color: "var(--text-muted)", fontSize: "17px", lineHeight: "1.8" }}>
          <p>
            If you keep a saltwater reef tank, you already know: the difference between a thriving reef and a tank crash is almost always consistency. Consistent water changes. Consistent testing. Consistent logging. The right reef tank tracking app makes all of that easier — and going into 2027, AI has changed what these apps can do for you.
          </p>
          <p>
            We&apos;ve tested and compared the most popular reef aquarium apps available today, including the new generation that uses AI to analyze your tank data and give you personalized advice. Here&apos;s what actually matters — and which app comes out on top.
          </p>

          <h2 style={{ fontSize: "28px", fontWeight: "900", color: "var(--text-light)", marginTop: "48px", marginBottom: "16px" }}>
            What Makes a Great Reef Tank App for 2027?
          </h2>
          <p>
            Before comparing apps, it helps to know what to look for. These are the features that actually matter:
          </p>
          <ul style={{ paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li><strong style={{ color: "var(--text-light)" }}>Fast parameter logging.</strong> If it takes more than 30 seconds to log alkalinity, you won&apos;t do it consistently. Speed matters.</li>
            <li><strong style={{ color: "var(--text-light)" }}>Trend charts.</strong> Individual readings are less useful than trends. You need to see where your alk is heading, not just where it is today.</li>
            <li><strong style={{ color: "var(--text-light)" }}>AI-powered analysis.</strong> The newest reef apps use AI to spot problems in your data, recommend specific actions, and answer reef questions with full tank context.</li>
            <li><strong style={{ color: "var(--text-light)" }}>Reminders that actually work.</strong> Water change and test reminders should use push notifications, not just email.</li>
            <li><strong style={{ color: "var(--text-light)" }}>Tank-type awareness.</strong> SPS tanks have tighter target ranges than soft coral tanks. A good app knows the difference.</li>
            <li><strong style={{ color: "var(--text-light)" }}>Free or fair pricing.</strong> This is a hobby. Subscription apps for basic logging are hard to justify — but a Pro tier for AI features is reasonable if the free version still does the basics well.</li>
          </ul>

          <div style={{ display: "flex", justifyContent: "center", margin: "40px 0" }}>
            <img
              src="/screenshots/phone-home-v2.png"
              alt="NextUpReef dashboard showing reef score, parameters, and AI insights"
              style={{ width: "100%", maxWidth: "280px", borderRadius: "24px", boxShadow: "0 12px 32px rgba(0,0,0,0.3)" }}
            />
          </div>

          <h2 style={{ fontSize: "28px", fontWeight: "900", color: "var(--text-light)", marginTop: "48px", marginBottom: "16px" }}>
            The Best Reef Tank Apps for 2027
          </h2>

          {/* App 1 - NextUpReef */}
          <div style={{
            background: "rgba(44,196,214,0.06)", border: "1px solid rgba(44,196,214,0.2)",
            borderRadius: "20px", padding: "28px", marginBottom: "24px"
          }}>
            <h3 style={{ fontSize: "22px", fontWeight: "900", color: "var(--text-light)", marginBottom: "8px" }}>
              🏆 1. NextUpReef — Best Overall (Free + Pro)
            </h3>
            <p style={{ margin: "0 0 12px 0" }}>
              <strong style={{ color: "var(--text-light)" }}>Platforms:</strong> iOS &amp; Android &nbsp;|&nbsp;
              <strong style={{ color: "var(--text-light)" }}>Price:</strong> Free with optional Pro ($4.99/mo or $39.99/yr)
            </p>
            <p style={{ margin: "0 0 12px 0" }}>
              <strong style={{ color: "var(--text-light)" }}>In short:</strong> 50+ parameters with ICP import, Goby (a voice and chat reef assistant that logs tests, doses, water changes and journal notes for you), the Reef AI Advisor, and direct control of Apex, HYDROS, GHL, Red Sea ReefBeat, Jebao and Shelly gear. No other reef app combines all four.
            </p>
            <p style={{ margin: "0 0 12px 0" }}>
              NextUpReef is purpose-built for reef keepers, not general aquarium hobbyists. The free version tracks the 10 everyday reef parameters with real-time color feedback as you type (Pro adds Triton ICP lab results, for over 50 in total), calculates a Reef Score and Stability Score that tell you how your tank is actually doing, and organizes everything by tank type — SPS, LPS, Mixed Reef, Softies, Nano, ULNS, and Fish Only all have tailored default ranges.
            </p>
            <p style={{ margin: "0 0 12px 0" }}>
              <strong style={{ color: "var(--text-light)" }}>Goby, the reef assistant (Pro):</strong> Tap the mic and say &quot;alk 8.4, calcium 440&quot;, &quot;I dosed 10 mL of All For Reef&quot; or &quot;note I harvested the chaeto&quot;, and Goby logs it. Ask &quot;why is my alk dropping?&quot; and it answers using your own tank data. Typed chat works the same way.
            </p>
            <p style={{ margin: "0 0 12px 0" }}>
              <strong style={{ color: "var(--text-light)" }}>ICP lab results (Pro):</strong> Import a Triton ICP and see all 45 elements against the lab&apos;s targets, heavy metals flagged first, and each problem explained using what you actually dose and the media you run. Your own test kit is checked against the lab. See{" "}
              <Link href="/blog/reef-tank-icp-test-results" style={{ color: "var(--reef)", fontWeight: 700 }}>how to read ICP results</Link>.
            </p>
            <p style={{ margin: "0 0 12px 0" }}>
              <strong style={{ color: "var(--text-light)" }}>AI features (Pro):</strong> The Reef AI Advisor analyzes your full tank data — parameters, equipment, livestock, dosing, and journey phase — and gives you a prioritized list of action items based on what your tank actually needs. Ask Reef AI Chat answers reef questions with full tank context (no more generic Google answers). AI Photo Parameter Logging lets you snap a photo of a test kit and the app reads the values for you. Goby, the built-in assistant, also takes questions and logs results by voice.
            </p>
            <p style={{ margin: "0 0 12px 0" }}>
              On top of that: NO3:PO4 ratio tracker, peer comparison against tanks of the same type, 60+ achievement badges, an in-app New Tank Journey for beginners, and a community feed where you can see how your tank stacks up. Water change and maintenance reminders use push notifications with day-before, day-of, and overdue alerts.
            </p>
            <p style={{ margin: "0 0 12px 0" }}>
              <strong style={{ color: "var(--text-light)" }}>Equipment control:</strong> This is where NextUpReef goes
              furthest. It reads from a Neptune Apex (including Trident), CoralVue HYDROS and GHL ProfiLux, and directly controls{" "}
              <Link href="/blog/connect-jebao-pump" style={{ color: "var(--reef)", fontWeight: 700 }}>Jebao wave pumps</Link>,
              Red Sea ReefRun return pumps and skimmers, and{" "}
              <Link href="/blog/how-to-add-shelly-plug" style={{ color: "var(--reef)", fontWeight: 700 }}>Shelly smart outlets</Link>{" "}
              for heaters, lights and skimmers. A Shelly temperature probe gives you tank temp with alerts and no
              controller at all. One Feed Mode button pauses every connected device at once, each on its own timer,
              so closing the app can never strand a return pump in the off position.
            </p>
            <p style={{ margin: 0 }}>
              <strong style={{ color: "var(--text-light)" }}>Best for:</strong> Reefers who want a complete, intelligent, free reef tracking experience — with the option to unlock AI features if they want them.
            </p>
          </div>

          <div style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px", padding: "28px", marginBottom: "24px"
          }}>
            <h3 style={{ fontSize: "22px", fontWeight: "900", color: "var(--text-light)", marginBottom: "8px" }}>
              2. Reef Trak — Best for Lab Data on a Budget
            </h3>
            <p style={{ margin: "0 0 12px 0" }}>
              <strong style={{ color: "var(--text-light)" }}>Platforms:</strong> iOS &amp; Android &nbsp;|&nbsp;
              <strong style={{ color: "var(--text-light)" }}>Price:</strong> Free, with a one-time Premium unlock (about $9.99)
            </p>
            <p style={{ margin: 0 }}>
              Reef Trak tracks a long list of parameters including trace elements, imports ICP results from several labs, and reads Neptune Trident and HYDROS data. The one-time price is its biggest draw. It has no voice assistant, and its AI is a data export for use in another AI tool rather than an advisor built around your tank.
            </p>
          </div>

          <div style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px", padding: "28px", marginBottom: "24px"
          }}>
            <h3 style={{ fontSize: "22px", fontWeight: "900", color: "var(--text-light)", marginBottom: "8px" }}>
              3. ReefDiary — Best for Expense Tracking
            </h3>
            <p style={{ margin: "0 0 12px 0" }}>
              <strong style={{ color: "var(--text-light)" }}>Platforms:</strong> iOS &amp; Android &nbsp;|&nbsp;
              <strong style={{ color: "var(--text-light)" }}>Price:</strong> Free tier, Pro subscription
            </p>
            <p style={{ margin: 0 }}>
              ReefDiary tracks 30+ parameters including trace elements, reads ICP PDF reports with AI, and has budget and expense tracking plus AI chat. It does not control equipment or log by voice.
            </p>
          </div>

          {/* App 2 - ReefBay */}
          <div style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px", padding: "28px", marginBottom: "24px"
          }}>
            <h3 style={{ fontSize: "22px", fontWeight: "900", color: "var(--text-light)", marginBottom: "8px" }}>
              4. ReefBay — Best for Community + Marketplace
            </h3>
            <p style={{ margin: "0 0 12px 0" }}>
              <strong style={{ color: "var(--text-light)" }}>Platforms:</strong> iOS &amp; Android &nbsp;|&nbsp;
              <strong style={{ color: "var(--text-light)" }}>Price:</strong> Free
            </p>
            <p style={{ margin: 0 }}>
              ReefBay combines parameter tracking with a coral/fish marketplace and community features. If buying and selling frags through the app is important to you, ReefBay is worth considering. Its parameter tracking is solid for the basics, though it lacks AI-powered analysis and the scoring depth that NextUpReef offers.
            </p>
          </div>

          {/* App 3 - Aquarimate */}
          <div style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px", padding: "28px", marginBottom: "24px"
          }}>
            <h3 style={{ fontSize: "22px", fontWeight: "900", color: "var(--text-light)", marginBottom: "8px" }}>
              5. Aquarimate — Best Paid Option for General Aquarium Use
            </h3>
            <p style={{ margin: "0 0 12px 0" }}>
              <strong style={{ color: "var(--text-light)" }}>Platforms:</strong> iOS &amp; Android &nbsp;|&nbsp;
              <strong style={{ color: "var(--text-light)" }}>Price:</strong> Paid (~$10)
            </p>
            <p style={{ margin: 0 }}>
              Aquarimate is the most comprehensive paid option, supporting both saltwater and freshwater tanks. It includes dosing calculators, expense tracking, and Apple Watch support. For serious reefers who want every feature and don&apos;t mind paying upfront, it&apos;s a solid choice. It does not have AI-powered analysis. The flat price is the main barrier for casual hobbyists.
            </p>
          </div>

          {/* App 4 - Pocket Marine */}
          <div style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px", padding: "28px", marginBottom: "40px"
          }}>
            <h3 style={{ fontSize: "22px", fontWeight: "900", color: "var(--text-light)", marginBottom: "8px" }}>
              6. Pocket Marine — Best iOS-Only Paid Option
            </h3>
            <p style={{ margin: "0 0 12px 0" }}>
              <strong style={{ color: "var(--text-light)" }}>Platforms:</strong> iOS only &nbsp;|&nbsp;
              <strong style={{ color: "var(--text-light)" }}>Price:</strong> Paid
            </p>
            <p style={{ margin: 0 }}>
              Pocket Marine is made by a reefer and designed specifically for reef tanks. It supports trace element tracking beyond the core parameters. No AI features. iOS only, so Android users are out of luck.
            </p>
          </div>

          <YouTubeVideo
            id="F7B17A2MYhA"
            title="NextUpReef App Tour: The Reef Tank App That Does It All"
            description="A full tour of the NextUpReef reef tank app: Home, My Reef, lighting, logging, Reef Pulse, Community, the Reef AI Advisor, device connections and dosing."
            uploadDate="2026-11-25"
            duration="PT1M37S"
            caption="Video: a 99-second tour of NextUpReef."
          />

          <h2 style={{ fontSize: "28px", fontWeight: "900", color: "var(--text-light)", marginTop: "48px", marginBottom: "16px" }}>
            The AI Difference
          </h2>
          <p>
            The biggest shift in reef tank apps going into 2027 is AI. Until recently, all of these apps did the same fundamental thing — log data, plot charts, send reminders. The reefer was still on their own to interpret what the numbers meant.
          </p>
          <p>
            NextUpReef Pro changed that. Its Reef AI Advisor reads your full tank context — every parameter you&apos;ve logged, your equipment list, your livestock, your dosing routine, your journey phase if you&apos;re a new reefer — and tells you exactly what to do next. Not generic advice copied from forums. Specific advice citing your actual numbers, such as an alkalinity that has dropped from 9.2 to 7.8 dKH over 14 days, with what to check first and when to retest.
          </p>
          <p>
            For a quick photo of a Salifert test, the app reads the color and logs the value for you. Ask Reef AI Chat is like having a reefkeeping consultant in your pocket — it knows your tank because it can see your data, so &quot;why is my zoanthid melting&quot; gets an answer based on your actual parameters, not a generic article.
          </p>
          <p>
            Several reef apps now list AI features. What sets this one apart is that it reads your whole tank record, not a single reading.{" "}
            <Link href="/blog/ai-reef-tank-advisor" style={{ color: "var(--reef)", fontWeight: 700 }}>
              Read more about how the AI Advisor works →
            </Link>
          </p>

          <div style={{ display: "flex", justifyContent: "center", margin: "40px 0" }}>
            <img
              src="/screenshots/phone-ai-v2.png"
              alt="NextUpReef AI Reef Advisor giving personalized analysis"
              style={{ width: "100%", maxWidth: "280px", borderRadius: "24px", boxShadow: "0 12px 32px rgba(0,0,0,0.3)" }}
            />
          </div>

          <h2 style={{ fontSize: "28px", fontWeight: "900", color: "var(--text-light)", marginTop: "48px", marginBottom: "16px" }}>
            Quick Comparison Table
          </h2>
          <div style={{ overflowX: "auto", marginBottom: "40px" }}>
            <table style={{
              width: "100%", borderCollapse: "collapse", fontSize: "14px",
              border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", overflow: "hidden"
            }}>
              <thead>
                <tr style={{ background: "rgba(44,196,214,0.08)" }}>
                  {["App", "Price", "Parameters", "ICP import", "AI on your tank", "Voice logging", "Equipment control"].map(h => (
                    <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontWeight: "900", color: "var(--text-light)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["NextUpReef", "Free + Pro", "50+ (10 free)", "✅ Triton, explained for your tank", "✅ Advisor, chat, photo logging", "✅ Goby", "✅ Apex, HYDROS, GHL, ReefBeat, Jebao, Shelly"],
                  ["Reef Trak", "Free + one-time", "55+", "✅ Several labs", "Data export", "❌", "Reads Trident, HYDROS"],
                  ["ReefDiary", "Free + Pro", "30+", "✅ PDF upload", "✅ Chat", "❌", "❌"],
                  ["ReefBay", "Free", "Core", "❌", "❌", "❌", "❌"],
                  ["Aquarimate", "~$10", "Core", "❌", "❌", "❌", "❌"],
                  ["Pocket Marine", "Paid", "Core + traces", "❌", "❌", "❌", "❌"],
                ].map((row, i) => (
                  <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    {row.map((cell, j) => (
                      <td key={j} style={{
                        padding: "12px 16px",
                        color: j === 0 ? "var(--text-light)" : "var(--text-muted)",
                        fontWeight: j === 0 ? "800" : "600"
                      }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "-28px", marginBottom: "40px" }}>
            Based on each app&apos;s own website and store listing, checked in December 2026. Features change, so check the current listing before you choose. New to apps for a saltwater tank? Start with{" "}
            <Link href="/blog/saltwater-aquarium-app" style={{ color: "var(--reef)", fontWeight: 700 }}>what a saltwater aquarium app should do</Link>{" "}
            and{" "}
            <Link href="/blog/reef-tank-log" style={{ color: "var(--reef)", fontWeight: 700 }}>how to keep a reef tank log</Link>.
          </p>

          <h2 style={{ fontSize: "28px", fontWeight: "900", color: "var(--text-light)", marginTop: "48px", marginBottom: "16px" }}>
            What About Just Using Notes or a Spreadsheet?
          </h2>
          <p>
            A lot of reefers start with a Google Sheet or even paper notes. It works for the first month — and then it stops working. Numbers get logged inconsistently. Trends are invisible without charts. You can&apos;t compare your tank to anyone else&apos;s, and you definitely can&apos;t get AI advice on data scattered across rows.
          </p>
          <p>
            A dedicated reef app turns logging from a chore into a 30-second habit. That habit is what separates tanks that thrive from tanks that crash.
          </p>

          <h2 style={{ fontSize: "28px", fontWeight: "900", color: "var(--text-light)", marginTop: "48px", marginBottom: "16px" }}>
            Bottom Line
          </h2>
          <p>
            If you want the best reef tank app for 2027, NextUpReef is our pick, and it is also a strong saltwater aquarium app if you are just starting out. The free version covers a lot: parameter tracking with color feedback, Reef Score, Stability Score, push notification reminders, tank type awareness, peer comparisons, and a community feed.
          </p>
          <p>
            The Pro upgrade ($4.99/mo or $39.99/yr) adds the AI features: personalized analysis, AI chat with full tank context, photo-based test kit logging, journal photos, and connections to Apex, HYDROS, GHL ProfiLux, Jebao, Red Sea and Shelly gear. New users get a 30-day Pro trial automatically.
          </p>
          <p>
            If you want a marketplace to buy and sell coral alongside tracking, ReefBay is worth trying. If you&apos;re willing to pay upfront for a feature-complete option without AI, Aquarimate is excellent.
          </p>

          <div style={{
            background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.2)",
            borderRadius: "16px", padding: "28px", marginTop: "48px", textAlign: "center"
          }}>
            <p style={{ fontSize: "18px", fontWeight: "900", color: "var(--text-light)", marginBottom: "8px" }}>
              Ready to start tracking your reef?
            </p>
            <p style={{ color: "var(--text-muted)", marginBottom: "20px", fontSize: "15px" }}>
              Free on iOS and Android. 30-day Pro trial included — try the AI features risk free.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href="https://apps.apple.com/us/app/nextupreef/id6760728959"
                target="_blank" rel="noopener noreferrer"
                className="btn primary"
              >
                Download on App Store
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.nextupreef.app"
                target="_blank" rel="noopener noreferrer"
                className="btn secondary"
              >
                Download on Google Play
              </a>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}