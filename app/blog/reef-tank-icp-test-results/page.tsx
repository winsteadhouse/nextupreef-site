import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";

const URL = "https://nextupreef.com/blog/reef-tank-icp-test-results";
const TITLE = "Reef Tank ICP Test Results: How to Read Them and What to Look For";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "What a reef tank ICP test measures, how to read the major, trace and heavy-metal sections, what normal looks like, the warning signs to check first, and how to act on results without overdosing.",
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description:
      "Read your ICP like a pro: the elements that matter, what heavy metals mean, why trace elements hit zero, and how to turn a lab report into one safe change at a time.",
    url: URL,
    images: [{ url: "/brand/og-image-v2.png", width: 1200, height: 630 }],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description:
    "How to read reef tank ICP test results: major elements, trace elements, heavy metals, nutrients, sampling, and acting on results safely.",
  image: "https://nextupreef.com/brand/og-image-v2.png",
  author: { "@type": "Organization", name: "NextUpReef" },
  publisher: {
    "@type": "Organization",
    name: "NextUpReef",
    logo: { "@type": "ImageObject", url: "https://nextupreef.com/brand/logo-v2.png" },
  },
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  mainEntityOfPage: URL,
};

const FAQS = [
  {
    q: "What is an ICP test for a reef tank?",
    a: "An ICP test sends a small sample of your tank water to a lab, which measures around 30 to 45 elements with ICP-OES (inductively coupled plasma optical emission spectrometry). It covers the major elements like calcium, magnesium and potassium, trace elements like iodine, iron and zinc, and heavy metals like copper and lead, most of which no hobby test kit can measure.",
  },
  {
    q: "How often should I do an ICP test?",
    a: "Every three to six months suits most established reefs. Test more often while you are correcting a problem, after starting a new trace-element dosing routine, after switching salt, or whenever corals decline and your regular tests look normal.",
  },
  {
    q: "What should I look at first on an ICP result?",
    a: "Heavy metals. Copper, lead, tin, zinc far above target, aluminium and the other unwanted metals should read zero or close to it. A detected heavy metal matters more than any trace element being a little low, and the source (a metal fitting, medication, old rock, salt or an additive) should be found before you dose anything.",
  },
  {
    q: "Does an ICP test measure alkalinity and nitrate?",
    a: "No. ICP measures elements, not alkalinity, nitrate, ammonia or pH. Some labs run those separately and add them to the report. Keep testing alkalinity and nitrate yourself, because they change from day to day.",
  },
  {
    q: "Why are my trace elements at zero?",
    a: "Very clean tanks often read zero for iron, manganese, zinc, nickel and similar trace metals. Corals use them up, and carbon, GFO and other media pull them out of the water along with organics. Water changes alone often cannot keep up. A complete trace-element product, started low and raised slowly, is the usual fix, checked with another ICP a few weeks later.",
  },
  {
    q: "Can I import ICP results into a reef tank app?",
    a: "Yes. NextUpReef Pro imports Triton ICP results from the CSV the lab provides. It shows all 45 elements against the lab's targets, flags heavy metals first, explains what is off using what you dose and the media you run, compares the lab's calcium, magnesium, phosphate and salinity with your own test kit, and gives the result to Goby and the Reef AI Advisor. With the 10 everyday parameters you log yourself, that is over 50 parameters tracked in one app.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

// Natural seawater at 35 ppt, rounded. Reef labs set their own targets, often a little above these.
const MAJORS = [
  { el: "Chloride (Cl)", nsw: "≈ 19,350", note: "Tracks salinity. Read it together with sodium." },
  { el: "Sodium (Na)", nsw: "≈ 10,780", note: "Tracks salinity. Both high or both low usually means salinity is off." },
  { el: "Sulfur (S)", nsw: "≈ 900", note: "Reported as sulfur; about 2,700 as sulfate. Rarely a problem." },
  { el: "Magnesium (Mg)", nsw: "≈ 1,290", note: "Reef targets usually 1,250–1,450. Check against your kit." },
  { el: "Calcium (Ca)", nsw: "≈ 410", note: "Reef targets usually 400–450. Check against your kit." },
  { el: "Potassium (K)", nsw: "≈ 400", note: "Often runs low in tanks that skim hard or dose kalk." },
  { el: "Bromide (Br)", nsw: "≈ 67", note: "Usually fine if salinity is right." },
  { el: "Strontium (Sr)", nsw: "≈ 8", note: "Used alongside calcium by stony corals." },
  { el: "Boron (B)", nsw: "≈ 4.4", note: "Helps buffer pH. Some salts run it high." },
  { el: "Fluoride (F)", nsw: "≈ 1.3", note: "Often low in kalk tanks: kalk drops it out of the water." },
];

export default function ReefTankIcpPost() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <article style={{ maxWidth: "760px", margin: "0 auto", padding: "80px 20px" }}>
        <p style={{ color: "var(--text-muted)", fontSize: "14px", fontWeight: "700", marginBottom: "32px" }}>
          <Link href="/" style={{ color: "var(--reef)" }}>Home</Link>
          {" › "}
          <Link href="/blog" style={{ color: "var(--reef)" }}>Blog</Link>
          {" › "}
          ICP Test Results
        </p>

        <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
          {["ICP", "Trace elements", "Testing"].map((tag) => (
            <span key={tag} style={{
              fontSize: "12px", fontWeight: "700", padding: "4px 12px", borderRadius: "999px",
              background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.12)", color: "var(--reef)",
            }}>{tag}</span>
          ))}
        </div>

        <h1 style={{ fontSize: "40px", fontWeight: "900", lineHeight: "1.2", marginBottom: "16px" }}>{TITLE}</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "14px", fontWeight: "700", marginBottom: "48px" }}>
          December 12, 2026 · 10 min read · By NextUpReef
        </p>

        <div style={{ color: "var(--text-muted)", fontSize: "17px", lineHeight: "1.8" }}>
          <p>
            Your test kits cover the handful of things that change every day: alkalinity, calcium, magnesium, nitrate, phosphate. An ICP test covers everything else. A lab measures around <strong style={strong}>30 to 45 elements</strong> in one small water sample, including trace elements and heavy metals no hobby kit can see.
          </p>
          <p>
            The catch is the report. It arrives as a wall of numbers in units you rarely use, and it is tempting to fix every value that is a little off. This guide shows you how to read it in the right order, what normal looks like, and how to act on it without making things worse.
          </p>

          <div style={{ background: "rgba(44,196,214,0.06)", border: "1px solid rgba(44,196,214,0.15)", borderRadius: "16px", padding: "24px", marginBottom: "32px" }}>
            <p style={{ fontWeight: "900", color: "var(--text-light)", margin: "0 0 8px 0" }}>Quick answer: read an ICP in this order</p>
            <ol style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <li><strong style={strong}>Heavy metals.</strong> Copper, lead, tin, aluminium and the rest should be zero or close to it. Anything detected comes first.</li>
              <li><strong style={strong}>Salinity check.</strong> Sodium and chloride both high or both low usually means your salinity is off, not your salt mix.</li>
              <li><strong style={strong}>Major elements.</strong> Calcium, magnesium, potassium, strontium. Compare calcium and magnesium with your own kit.</li>
              <li><strong style={strong}>Trace elements.</strong> Iodine, iron, manganese, zinc and friends. Zero across several of them is common in very clean tanks.</li>
              <li><strong style={strong}>Change one thing, then re-test.</strong> Never correct everything at once.</li>
            </ol>
          </div>

          <h2 style={h2Style}>What an ICP Test Is</h2>
          <p>
            ICP stands for <em>inductively coupled plasma</em>. The lab feeds your water sample into an extremely hot argon plasma, every element in it gives off light at its own wavelengths, and the instrument measures how much of each is there. Most reef labs use ICP-OES (optical emission spectrometry). Triton, ATI, Fauna Marin and Oceamo are popular reef ICP labs.
          </p>
          <p>
            You order a kit, fill a small tube with tank water, post it back, and get results online, usually within a week or two of the lab receiving it. Most reports group elements as major elements, minor or trace elements, nutrients, and unwanted elements or heavy metals, each with the lab&apos;s own target range.
          </p>

          <h3 style={h3Style}>What ICP does not measure</h3>
          <p>
            ICP measures <em>elements</em>, so it cannot tell you alkalinity, nitrate, ammonia, nitrite or pH. Some labs test those separately and add them to the report, but they change daily, so your own kit is still the right tool. Phosphorus at reef levels also sits near the low end of what ICP can measure, so treat the phosphate line as a cross-check on your kit, not a replacement.
          </p>

          <h2 style={h2Style}>Taking a Sample That Tells the Truth</h2>
          <ul style={{ paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li><strong style={strong}>Not right after a water change.</strong> Wait at least a few days so the result shows your tank, not your new salt.</li>
            <li><strong style={strong}>Not right after dosing.</strong> Sample before your daily dose, at the same time of day each time, so results can be compared.</li>
            <li><strong style={strong}>Follow the lab&apos;s kit exactly.</strong> Fill to the line, use only the tube they send, and post it the same day.</li>
            <li><strong style={strong}>Write down what you dose and run.</strong> The report only makes sense next to your dosing products, filter media and salt brand.</li>
            <li><strong style={strong}>Test your kits the same week.</strong> Log calcium, magnesium and salinity within a few days of the sample, so you can see how far your own kit reads from the lab.</li>
          </ul>

          <h2 style={h2Style}>Step 1: Heavy Metals and Unwanted Elements</h2>
          <p>
            This is the most important part of an ICP, and the part no hobby kit can do. Copper, lead, tin, cadmium, mercury, arsenic, antimony and similar elements should read zero, or very close to it. Aluminium is usually allowed a small amount.
          </p>
          <p>If something shows up, look for the source before you treat anything:</p>
          <ul style={{ paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li><strong style={strong}>Metal in the water.</strong> A screw, clip, magnet, pump part or fitting that has started to corrode. Check the sump as well as the display.</li>
            <li><strong style={strong}>Medications.</strong> Copper-based treatments linger in rock and sand long after a quarantine mistake.</li>
            <li><strong style={strong}>Rock, sand or decor.</strong> Old or reused rock, and some decor, can leach metals.</li>
            <li><strong style={strong}>Salt or an additive batch.</strong> Rare, but it happens. An ICP of freshly mixed saltwater settles it.</li>
          </ul>
          <p>
            Fresh activated carbon and water changes help remove many metals. Fix the source, then re-test. A heavy metal reading high on one ICP and normal on the next can also be a sampling error, which is one more reason to confirm before acting.
          </p>

          <h2 style={h2Style}>Step 2: Use Sodium and Chloride as a Salinity Check</h2>
          <p>
            Sodium and chloride make up most of the salt in seawater. If both read high, or both read low, by about the same proportion, the most likely cause is your salinity, not your salt mix. Calibrate your refractometer with a 35 ppt calibration fluid and check your top-off before changing anything else. Our{" "}
            <Link href="/blog/reef-tank-salinity-guide" style={link}>reef tank salinity guide</Link> covers how.
          </p>

          <h2 style={h2Style}>Step 3: The Major Elements</h2>
          <p>
            These are the elements present in the largest amounts. Values below are approximate natural seawater at 35 ppt in mg/L. Labs set their own reef targets, often slightly above these, so go by the target printed on your report.
          </p>
          <div style={{ overflowX: "auto", margin: "24px 0 32px" }}>
            <table style={tableStyle}>
              <thead>
                <tr><th style={th}>Element</th><th style={th}>Seawater (mg/L)</th><th style={th}>What to look for</th></tr>
              </thead>
              <tbody>
                {MAJORS.map((r) => (
                  <tr key={r.el}><td style={td}>{r.el}</td><td style={tdNum}>{r.nsw}</td><td style={td}>{r.note}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            <strong style={strong}>Calcium and magnesium</strong> are the two you already test, which makes them the best way to check your kit. If the lab says calcium is 440 and your kit said 410 the same week, your kit reads about 30 low, so do not raise calcium because of a kit reading alone. Alkalinity, calcium and magnesium move together; the{" "}
            <Link href="/blog/reef-tank-alkalinity-calcium-magnesium-guide" style={link}>alkalinity, calcium and magnesium guide</Link> explains why.
          </p>
          <p>
            <strong style={strong}>Potassium</strong> is the major element most often found low, especially in tanks that skim hard or dose kalkwasser. <strong style={strong}>Fluoride</strong> is often low in kalk tanks because the calcium in kalk binds it and drops it out of the water.
          </p>

          <h2 style={h2Style}>Step 4: Trace Elements</h2>
          <p>
            Trace elements are present in tiny amounts, usually reported in micrograms per litre (µg/L). The usual list includes iodine, lithium, barium, molybdenum, iron, manganese, zinc, nickel, vanadium, cobalt and chromium. Corals and coralline algae use several of them, and they are where an ICP earns its price.
          </p>
          <ul style={{ paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li><strong style={strong}>Several at zero at once</strong> (iron, manganese, zinc, nickel, cobalt) is common in very clean tanks. Corals use them, and carbon, GFO and similar media pull them out along with organics. Water changes alone often cannot keep up.</li>
            <li><strong style={strong}>One element high</strong> usually comes from something you dose or from the salt mix. Check the labels of what you add before blaming the tank.</li>
            <li><strong style={strong}>Iodine</strong> is hard to measure reliably and changes quickly. Treat a single low iodine reading with caution, and look at the trend across ICPs.</li>
          </ul>
          <p>
            The usual fix for low traces is a complete trace-element product or a targeted supplement, <strong style={strong}>started below the label dose and raised slowly</strong>, then checked with another ICP a few weeks later. Trace elements are harmful in excess, and many of them are the same metals that count as contamination at higher levels. Small, slow and confirmed is the rule.
          </p>

          <h2 style={h2Style}>Step 5: Nutrients</h2>
          <p>
            Many ICP reports include phosphorus (P) and phosphate (PO4). They are the same thing in different units: phosphate equals phosphorus × 3.066. Compare the lab&apos;s phosphate with your own kit, but keep managing nutrients from your regular tests, which you can repeat every week. Ideal ranges and how to move them are in the{" "}
            <Link href="/blog/reef-tank-nitrate-phosphate-guide" style={link}>nitrate and phosphate guide</Link>.
          </p>

          <h2 style={h2Style}>Turning a Report Into Action, Safely</h2>
          <ol style={{ paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <li><strong style={strong}>Look at the tank first.</strong> If corals are growing and colored, values slightly outside the lab&apos;s band may not need fixing at all.</li>
            <li><strong style={strong}>Fix causes, not numbers.</strong> A low value often has a cause: kalk, fresh carbon, heavy skimming, a new salt. Fixing the cause is safer than dosing around it.</li>
            <li><strong style={strong}>Change one thing at a time.</strong> If you add three supplements at once and something goes wrong, you will not know which one did it.</li>
            <li><strong style={strong}>Never correct a big gap in one go.</strong> Raise anything low over days or weeks, not hours.</li>
            <li><strong style={strong}>Re-test.</strong> Confirm with another ICP after a few weeks. One ICP is a snapshot; two or three show a trend.</li>
          </ol>

          <h2 style={h2Style}>How NextUpReef Reads Your ICP for You</h2>
          <p>
            NextUpReef tracks the <strong style={strong}>10 everyday parameters</strong> you log yourself: alkalinity, calcium, magnesium, nitrate, phosphate, salinity, pH, temperature, ammonia and nitrite. With <strong style={strong}>NextUpReef Pro</strong> you can also import your <strong style={strong}>Triton ICP</strong> results, adding <strong style={strong}>45 elements</strong> for <strong style={strong}>over 50 parameters</strong> in one app.
          </p>
          <ul style={{ paddingLeft: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <li><strong style={strong}>Import in seconds.</strong> Download the CSV from your Triton results page and open it in the app. The sample date and reference come from the file.</li>
            <li><strong style={strong}>Heavy metals first.</strong> Any unwanted metal above the lab&apos;s allowance is the first thing you see. If there are none, the app says so.</li>
            <li><strong style={strong}>Explained for your tank.</strong> NextUpReef reads the ICP against what it already knows about your tank: the products you dose, your filter media, your salt and your last ICP. Low fluoride while you dose kalk, trace metals at zero while you run carbon in a very clean tank, or a high element that one of your products adds: it tells you the likely cause and the usual fix.</li>
            <li><strong style={strong}>Your kit vs the lab.</strong> Calcium, magnesium, phosphate and salinity from the lab are lined up with your own kit tests from the same two weeks, so you know whether your kit reads high or low.</li>
            <li><strong style={strong}>Goby and the Reef AI Advisor use it.</strong> Ask Goby about your trace elements, or let the Reef AI Advisor include your latest ICP in its daily analysis.</li>
            <li><strong style={strong}>No dose math.</strong> The app explains causes and the usual fix, and always says to change one thing and re-test. It never tells you to add a set amount based on an ICP.</li>
          </ul>
          <p>
            Triton is supported today, and more labs are planned. See everything else the app does on the{" "}
            <Link href="/features" style={link}>features page</Link>.
          </p>

          <h2 style={h2Style}>Frequently Asked Questions</h2>
          {FAQS.map((f) => (
            <div key={f.q}>
              <p><strong style={strong}>{f.q}</strong></p>
              <p>{f.a}</p>
            </div>
          ))}

          <h2 style={h2Style}>Final Thought</h2>
          <p>
            An ICP is the closest thing a reefer has to a full blood test for their tank. Read it in order: heavy metals, salinity, the majors, then the traces. Fix causes before numbers, change one thing at a time, and confirm with the next test.
          </p>

          <div style={{ background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.2)", borderRadius: "16px", padding: "28px", marginTop: "48px", textAlign: "center" }}>
            <p style={{ fontSize: "18px", fontWeight: "900", color: "var(--text-light)", marginBottom: "8px" }}>
              Track your ICP and your everyday tests in one place.
            </p>
            <p style={{ color: "var(--text-muted)", marginBottom: "20px", fontSize: "15px" }}>
              Import your Triton ICP, see what is off and why, and check your test kits against the lab. iOS and Android, with a 30-day Pro trial and no credit card.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <a href="https://apps.apple.com/us/app/nextupreef/id6760728959" target="_blank" rel="noopener noreferrer" className="btn primary">Download on App Store</a>
              <a href="https://play.google.com/store/apps/details?id=com.nextupreef.app" target="_blank" rel="noopener noreferrer" className="btn secondary">Download on Google Play</a>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

const h2Style: CSSProperties = { fontSize: "28px", fontWeight: "900", color: "var(--text-light)", marginTop: "48px", marginBottom: "16px" };
const h3Style: CSSProperties = { fontSize: "20px", fontWeight: "900", color: "var(--text-light)", marginTop: "28px", marginBottom: "10px" };
const tableStyle: CSSProperties = { width: "100%", borderCollapse: "collapse", fontSize: "15px" };
const th: CSSProperties = { color: "var(--text-light)", textAlign: "left", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,0.12)" };
const td: CSSProperties = { padding: "10px 12px", borderTop: "1px solid rgba(255,255,255,0.06)", verticalAlign: "top" };
const tdNum: CSSProperties = { ...td, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };
const strong: CSSProperties = { color: "var(--text-light)" };
const link: CSSProperties = { color: "var(--reef)", fontWeight: 700 };
