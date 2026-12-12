"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import SalePromo from "@/components/SalePromo";

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "NextUpReef",
  operatingSystem: "iOS, Android",
  applicationCategory: "LifestyleApplication",
  applicationSubCategory: "Aquarium Tracking",
  description: "The best reef tank tracking app. Log saltwater aquarium parameters, get AI-powered reef advice, track equipment and livestock, set maintenance reminders, and connect with the reef community.",
  url: "https://nextupreef.com",
  downloadUrl: [
    "https://apps.apple.com/us/app/nextupreef/id6760728959",
    "https://play.google.com/store/apps/details?id=com.nextupreef.app",
  ],
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  screenshot: "https://nextupreef.com/screenshots/phone-home-v2.png",
  featureList: [
    "Reef AI Advisor — AI chemistry analysis every 24 hours",
    "Reef AI Chat — chat with AI that knows your parameters and livestock",
    "Stocking Advisor — AI livestock compatibility and bioload checks",
    "AI photo parameter logging from any test kit",
    "Works with Jebao pumps, Apex, ProfiLux, ReefRun, HYDROS and Shelly",
    "Tank journal with photos",
    "Reef Score and Stability Score",
    "Parameter trend charts",
    "Water change and maintenance reminders",
    "Reef community leaderboard",
    "Equipment and livestock tracking",
    "Monthly tank photo timeline",
    "60+ achievement badges",
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NextUpReef",
  url: "https://nextupreef.com",
  logo: "https://nextupreef.com/brand/logo-v2.png",
  description: "NextUpReef builds mobile apps for the reef aquarium hobby.",
  sameAs: [
    "https://www.facebook.com/profile.php?id=61576553765840",
    "https://www.instagram.com/nextupreefapp/",
    "https://www.youtube.com/channel/UC4yuLjZ5ZigP-W0CditnYnw",
    "https://apps.apple.com/us/app/nextupreef/id6760728959",
    "https://play.google.com/store/apps/details?id=com.nextupreef.app",
  ],
  contactPoint: { "@type": "ContactPoint", email: "info@nextupreef.com", contactType: "customer support" },
};

const AppleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
);

const PlayIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M3.18 23.76c.3.17.64.24.99.2l13.29-13.29L13.9 7.1 3.18 23.76z" fill="#EA4335"/>
    <path d="M20.96 10.34L18.1 8.7l-3.66 3.66 3.66 3.66 2.89-1.66c.82-.47.82-1.55-.03-2.02z" fill="#FBBC04"/>
    <path d="M3.18.24C2.83.2 2.49.27 2.19.44.94 1.16.94 2.84 2.19 3.56L13.9 17.1l3.56-3.56L3.18.24z" fill="#34A853"/>
    <path d="M2.19.44C1.37.91 1 1.76 1 2.64v18.72c0 .88.37 1.72 1.19 2.2L13.9 12 2.19.44z" fill="#4285F4"/>
  </svg>
);

const DownloadButtons = ({ large }: { large?: boolean }) => (
  <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: large ? "center" : "flex-start" }}>
    <a href="https://apps.apple.com/us/app/nextupreef/id6760728959" target="_blank" rel="noopener noreferrer" className={large ? "btn primary large" : "btn primary"}>
      <AppleIcon /> App Store
    </a>
    <a href="https://play.google.com/store/apps/details?id=com.nextupreef.app" target="_blank" rel="noopener noreferrer" className={large ? "btn secondary large" : "btn secondary"}>
      <PlayIcon /> Google Play
    </a>
  </div>
);

export default function HomePage() {
  return (
    <main style={{ background: "var(--bg-dark)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />

      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero-inner">
        <div className="home-hero-text">
          {/* Shows only while a sale is running; see components/SalePromo.tsx */}
          <SalePromo />
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(44,196,214,0.08)", border: "1px solid rgba(44,196,214,0.18)",
            borderRadius: "999px", padding: "6px 16px",
            fontSize: "12px", fontWeight: 700, letterSpacing: "0.08em",
            textTransform: "uppercase", color: "var(--reef)",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--reef)", display: "inline-block" }} />
            Free &middot; iOS &amp; Android
          </div>

          <h1 style={{
            fontSize: "clamp(48px, 6.6vw, 88px)", fontWeight: 900,
            lineHeight: 1.0, letterSpacing: "-0.045em", margin: 0,
          }}>
            Track.<br />
            Analyze.<br />
            <span style={{
              background: "linear-gradient(135deg, var(--reef) 0%, var(--reef-soft) 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}>Control.</span>
          </h1>

          <p style={{ fontSize: "19px", lineHeight: 1.6, color: "var(--text-muted)", margin: 0, maxWidth: "440px" }}>
            The reef tank app for parameter logging, built-in Reef AI, and your pumps and controllers.
          </p>

          <DownloadButtons />
        </div>

        <div className="home-hero-phones">
          <Image
            src="/screenshots/hero-phones.png"
            alt="NextUpReef app: dashboard with live temperature, pH and Apex status, and Reef Pulse tank health scores"
            width={1195} height={1370}
            priority
            sizes="(max-width: 900px) 90vw, 560px"
          />
        </div>
        </div>
      </section>

      {/* WHAT IT DOES */}
      <section className="phone-trio-section">
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <h2 style={{ fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 900, margin: 0, letterSpacing: "-0.03em" }}>
            Everything your reef needs
          </h2>
        </div>
        <div className="phone-trio">
          { [
            { img: "/screenshots/site-v3/phone-log.png", alt: "Log Parameters screen with alkalinity and calcium entered and shown in range", title: "Log in seconds", desc: "Alk, Ca, Mg, NO3, PO4, salinity, pH, and more. Last values pre-filled. Color-coded against your targets." },
            { img: "/screenshots/site-v3/phone-reef-pulse.png", alt: "Reef Pulse showing Reef Score, Stability Score and parameter averages", title: "See the trends", desc: "Reef Score, Stability Score, and every parameter's average and trend at a glance. Tap any one for its full chart with target bands." },
            { img: "/screenshots/site-v3/phone-reminders.png", alt: "Maintenance reminders for a water change, filter socks and feeding", title: "Stay on schedule", desc: "Water changes, filter socks, dosing, skimmer \u2014 set it once, get push notifications on time, every time." },
          ].map((item) => (
            <div key={item.title} className="phone-trio-item">
              <Image src={item.img} alt={item.alt} width={777} height={1557} style={{ width: "100%", height: "auto" }} />
              <div style={{ textAlign: "center", maxWidth: "260px" }}>
                <h3 style={{ fontSize: "18px", fontWeight: 900, margin: "0 0 8px", color: "var(--text-light)" }}>{item.title}</h3>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65, margin: 0 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI SECTION */}
      <section style={{ borderTop: "1px solid rgba(44,196,214,0.1)", background: "linear-gradient(160deg, rgba(88,28,196,0.04) 0%, transparent 60%)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }} className="feature-spotlight reverse">
          <div className="feature-spotlight-phone">
            <Image src="/screenshots/site-v3/phones-integrations.png" alt="Neptune Apex screen with live temperature and pH gauges, Feed Mode and outlet status, in front of the Devices and Automation list" width={1227} height={1434} style={{ height: "auto" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <div className="section-label">Integrations</div>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 46px)", fontWeight: 900, margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1 }}>One app.<br />
              <span style={{ background: "linear-gradient(135deg, var(--reef) 0%, var(--reef-soft) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Every device.</span>
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: 0, maxWidth: "420px" }}>Connect the gear you already own and run the whole tank from one app - flow, probes, dosing, lighting and equipment, next to your parameters and scores.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "10px 18px" }}>
              {[
                "Neptune Apex",
                "GHL ProfiLux",
                "CoralVue HYDROS",
                "Red Sea ReefLED & ReefRun",
                "Red Sea ReefATO+, ReefMat & ReefWave",
                "Jebao & Jecod Pumps",
                "Shelly Smart Outlets",
                "Shelly Temp Probe",
                "More being added",
              ].map((name, i, arr) => (
                <div key={name} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: i === arr.length - 1 ? "var(--text-muted)" : "var(--reef)", flexShrink: 0 }} />
                  <div style={{ fontSize: "15px", fontWeight: i === arr.length - 1 ? 700 : 900, color: i === arr.length - 1 ? "var(--text-muted)" : "var(--text-light)" }}>{name}</div>
                </div>
              ))}
            </div>
            <div>
              <Link href="/devices" style={{ display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "13px 26px", borderRadius: "10px",
                background: "var(--reef)", border: "1px solid var(--reef)",
                color: "#04222B", fontWeight: 900, fontSize: "15px", textDecoration: "none" }}>
                Explore integrations →
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* TABLET DISPLAY + TANK HUB */}
      <section style={{ borderTop: "1px solid rgba(44,196,214,0.1)", background: "linear-gradient(200deg, rgba(44,196,214,0.07) 0%, transparent 55%)" }}>
        <div className="tablet-showcase">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div className="section-label">Tablet mode</div>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 46px)", fontWeight: 900, margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1 }}>Your whole tank,<br />
              <span style={{ background: "linear-gradient(135deg, var(--reef) 0%, var(--reef-soft) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>on the wall.</span>
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: "22px 0 0", maxWidth: "620px" }}>
              Stand any tablet next to the tank and NextUpReef fills the screen - live temperature and pH,
              every parameter with its trend, what your dosers have run today, and what is due next.
              No scrolling, no tapping. Just look up.
            </p>
          </div>

          <div className="tablet-showcase-screen">
            <Image src="/screenshots/site-v3/tablet-display.png" alt="NextUpReef tank display filling a tablet screen: live temperature and pH gauges, Reef and Stability scores, Apex outlets, six water parameters with trend charts, dosing progress and upcoming maintenance" width={1548} height={970} style={{ height: "auto" }} priority={false} />
          </div>

          <div className="tablet-points">
            {[
              { t: "Readable across the room", d: "Big gauges, and anything off target turns amber so you catch it walking past." },
              { t: "Feed mode in one tap", d: "Pauses your return pump, skimmer and powerheads, then turns them back on by itself." },
              { t: "A tablet you already own", d: "No extra hardware to buy. Any spare Android tablet or iPad works." },
            ].map((p) => (
              <div key={p.t}>
                <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>{p.t}</div>
                <div style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.65 }}>{p.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TANK HUB — the pitch, the proof and the chain, in one section. This used to be
          two: a flow diagram headed "One tablet does both jobs." and a spotlight headed
          "One tablet. Two jobs." that explained the same mechanism again in prose. */}
      <section style={{ borderTop: "1px solid rgba(44,196,214,0.1)", background: "linear-gradient(160deg, rgba(88,28,196,0.05) 0%, transparent 60%)", padding: "72px 24px" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "48px" }}>

          <div className="feature-spotlight is-compact is-bare">
            <div className="feature-spotlight-phone">
              <Image src="/screenshots/site-v3/phone-tank-hub-crop.png" alt="Tank Hub screen showing a Galaxy Tab reporting in as online, and the water chemistry, Apex alarm and smart outlets it is watching" width={777} height={910} style={{ height: "auto" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div className="section-label">Tank Hub</div>
              <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 900, margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1 }}>One tablet.<br />
                <span style={{ background: "linear-gradient(135deg, var(--reef) 0%, var(--reef-soft) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Two jobs.</span>
              </h2>
              <p style={{ fontSize: "16.5px", color: "var(--text-muted)", lineHeight: 1.65, margin: 0, maxWidth: "440px" }}>
                The tablet showing your dashboard never leaves the house - so it can also read your
                Apex, ReefRun, ProfiLux or Shelly and relay them to your phone. Set it up once and
                you get both.
              </p>
              <p style={{ fontSize: "14.5px", color: "var(--text-muted)", lineHeight: 1.6, margin: 0, maxWidth: "440px" }}>
                Monitoring and convenience, not life support. Your controller stays in charge.
              </p>
              <div>
                <Link href="/blog/reef-tank-tablet-dashboard" style={{ display: "inline-flex", alignItems: "center", gap: "8px",
                  padding: "12px 24px", borderRadius: "10px",
                  background: "var(--reef)", border: "1px solid var(--reef)",
                  color: "#04222B", fontWeight: 900, fontSize: "14.5px", textDecoration: "none" }}>
                  How to set one up →
                </Link>
              </div>
            </div>
          </div>

          <div className="hub-flow">
            <div className="hub-flow-step">
              <span className="hub-flow-role">Your gear</span>
              <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Apex, ReefRun, ProfiLux, Shelly</div>
              <div style={{ fontSize: "14.5px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                All of it answers on your home WiFi and nowhere else. That is the hardware&apos;s rule, not ours.
              </div>
            </div>

            <div className="hub-flow-arrow" aria-hidden="true">→</div>

            <div className="hub-flow-step is-hub">
              <span className="hub-flow-role">The tablet by the tank</span>
              <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Display on the front, hub in the background</div>
              <div style={{ fontSize: "14.5px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                It shows you the dashboard. Because it never leaves the house, it also reads your gear
                over that WiFi and passes it on.
              </div>
            </div>

            <div className="hub-flow-arrow" aria-hidden="true">→</div>

            <div className="hub-flow-step">
              <span className="hub-flow-role">Your phone</span>
              <div style={{ fontSize: "16px", fontWeight: 900, color: "var(--text-light)", marginBottom: "8px" }}>Anywhere you happen to be</div>
              <div style={{ fontSize: "14.5px", color: "var(--text-muted)", lineHeight: 1.6 }}>
                Readings and controls arrive through the tablet, so the app keeps working from the
                office or a week away.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MY REEF SECTION */}
      <section style={{ borderTop: "1px solid rgba(44,196,214,0.1)", borderBottom: "1px solid rgba(44,196,214,0.1)", background: "linear-gradient(160deg, rgba(44,196,214,0.05) 0%, transparent 60%)", padding: "100px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }} className="feature-spotlight">
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <div className="section-label">AI-Powered</div>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 46px)", fontWeight: 900, margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1 }}>Your reef advisor<br />is already in the app.</h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: 0, maxWidth: "380px" }}>Most reef apps just store your data — or export it so you can paste it into some other AI. NextUpReef builds the AI in, and it already knows your parameters, equipment, livestock, dosing, and full history. Not generic advice. Yours.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              { [
                { title: "Reef AI Advisor", desc: "A full AI chemistry analysis of your reef tank, refreshed every 24 hours. What’s dialed in, what needs attention, and the exact next steps." },
                { title: "Reef AI Chat", desc: "AI chat that knows your parameters and your livestock, so why your alk is dropping or whether a tang fits gets a real answer about your tank." },
                { title: "Stocking Advisor", desc: "AI compatibility, bioload, and aggression checks across your fish, corals, and inverts, then suggests what to add next." },
                { title: "AI Photo Logging", desc: "AI photo scan: point your camera at any test kit and it reads the values and logs them for you." },
              ].map((f) => (
                <div key={f.title} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--reef)", flexShrink: 0, marginTop: "7px" }} />
                  <div>
                    <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "4px" }}>{f.title}</div>
                    <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="feature-spotlight-phone">
            <Image src="/screenshots/site-v3/phones-ai.png" alt="AI Reef Advisor tank analysis and Reef AI Chat explaining why pH drops at night" width={1227} height={1434} style={{ height: "auto" }} />
          </div>
        </div>
      </section>

      {/* AUTOMATION SECTION - Part 1: Dosing */}
      <section style={{ borderTop: "1px solid rgba(44,196,214,0.1)", background: "linear-gradient(160deg, rgba(14,165,233,0.06) 0%, transparent 60%)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }} className="feature-spotlight">
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <div className="section-label">Automation &amp; Control</div>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 46px)", fontWeight: 900, margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1 }}>Your reef runs itself.<br />
              <span style={{ background: "linear-gradient(135deg, var(--reef) 0%, var(--reef-soft) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Even when you’re not home.</span>
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: 0, maxWidth: "440px" }}>However you dose — by hand, with your own pump, or fully automated — NextUpReef keeps it on track. A daily dosing checklist, reminders, a dose calculator, and schedules that run on your Shelly plug or Apex 24/7.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                { title: "Every Dose, One Checklist", desc: "Track alk, calcium, magnesium and traces however you dose. Tap Dosed to log it, get a reminder at your time, and see alk, Ca and Mg balance trends at a glance." },
                { title: "Dose Calculator", desc: "Dial in your daily dose from your own test trend, or fix a low reading safely — split over days so alkalinity never jumps more than 1 dKH a day." },
                { title: "Automated Dosing", desc: "Put your pump on a Shelly smart plug or an Apex outlet. Calibrate once, set a daily mL target, and NextUpReef writes the schedule to the device — it keeps dosing through internet outages and travel." },
              ].map((f) => (
                <div key={f.title} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--reef)", flexShrink: 0, marginTop: "7px" }} />
                  <div>
                    <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "4px" }}>{f.title}</div>
                    <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="feature-spotlight-phone">
            <Image src="/screenshots/site-v3/phones-dosing.png" alt="NextUpReef Dosing screen with alkalinity, calcium and magnesium balance, today's doses and the dose calculator, in front of an automated doser confirming 20 of 30 mL today" width={1227} height={1434} style={{ height: "auto" }} />
          </div>
        </div>
      </section>

      {/* AUTOMATION SECTION - Part 2: Control */}
      <section style={{ padding: "80px 24px", maxWidth: "1200px", margin: "0 auto" }}>
        <div className="feature-spotlight">
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <div className="section-label">My Reef</div>
            <h2 style={{ fontSize: "clamp(26px, 4.2vw, 38px)", fontWeight: 900, margin: 0, letterSpacing: "-0.03em", lineHeight: 1.15 }}>Everything in your tank,<br />
              <span style={{ background: "linear-gradient(135deg, var(--reef) 0%, var(--reef-soft) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>in one place.</span>
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: 0, maxWidth: "420px" }}>My Reef is the home base for everything in your tank — every fish, coral, and invert, every piece of gear, your dosing, your lighting, your monthly photos, and what it all cost. It is not a static list. It powers your scores, your reminders, and the AI that knows your tank.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              { [
                { title: "Livestock, coral by coral", desc: "Track every fish, coral, and invert with catalog care data, health status, acquisition date, and what you paid. Frag or split a colony and keep the lineage." },
                { title: "Equipment and dosing", desc: "Log skimmer, pumps, reactors, ATO, and dosing products — brands, settings, flow rates, and cost — so your whole setup is documented in one place." },
                { title: "Monthly photo timeline", desc: "One photo per month builds a growth timeline you can scroll back through to see how far your reef has come." },
                { title: "Investment tracking", desc: "See what your reef actually costs — livestock, equipment, and lighting totaled up and broken down by category." },
                { title: "AI Stocking Advisor built in", desc: "Your livestock list feeds the Stocking Advisor, which flags compatibility and bioload issues and suggests what to add next." },
              ].map((f) => (
                <div key={f.title} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--reef)", flexShrink: 0, marginTop: "7px" }} />
                  <div>
                    <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "4px" }}>{f.title}</div>
                    <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/blog/my-reef-tank-tracking" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--reef)", fontWeight: 900, fontSize: "15px", textDecoration: "none" }}>
              See everything My Reef tracks →
            </Link>
          </div>
          <div className="feature-spotlight-phone">
            <Image src="/screenshots/site-v3/phone-my-reef.png" alt="NextUpReef My Reef page showing livestock, equipment, dosing, and total tank investment" width={777} height={1568} style={{ height: "auto" }} />
          </div>
        </div>
      </section>

      {/* COMMUNITY SECTION */}
      <section style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "80px 24px", maxWidth: "1200px", margin: "0 auto" }}>
        <div className="feature-spotlight reverse">
          <div className="feature-spotlight-phone">
            <Image src="/screenshots/site-v3/phone-community.png" alt="Community leaderboard showing a ranked tank with Reef and Stability scores and water chemistry" width={777} height={1557} style={{ height: "auto" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <div className="section-label">Community</div>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 46px)", fontWeight: 900, margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1 }}>Build in the open.<br />Learn from real reefs.</h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: 0, maxWidth: "380px" }}>Share your build as it comes together and ask what to buy before you buy it. The leaderboard ranks public tanks by combined Reef and Stability score, so you can see where you stand and learn from the reefs at the top.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              { [
                { title: "Tank Builds", desc: "A build thread for your tank, where your equipment, livestock and photos fill the timeline in for you — and an unanswered question goes to the top of the page, not the bottom." },
                { title: "Community Leaderboard", desc: "See where your tank ranks. Browse top tanks — their params, salt mix, equipment, and lighting setups." },
                { title: "Reef Score and Stability Score", desc: "Two 0-100 scores grade your parameter health and how stable you keep alk, calcium, magnesium, and salinity over time." },
                { title: "Learn from real reefs", desc: "Every public tank is a real setup you can study — no theory, just what is actually working for other reefers." },
              ].map((f) => (
                <div key={f.title} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--reef)", flexShrink: 0, marginTop: "7px" }} />
                  <div>
                    <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "4px" }}>{f.title}</div>
                    <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/blog/reef-tank-build-planner" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--reef)", fontWeight: 900, fontSize: "15px", textDecoration: "none" }}>
              Plan a build, then share it →
            </Link>
          </div>
        </div>
      </section>

      
      {/* JOURNEY SECTION */}
      <section style={{ borderTop: "1px solid rgba(44,196,214,0.1)", padding: "60px 24px", background: "linear-gradient(160deg, rgba(88,28,196,0.06) 0%, transparent 60%)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }} className="feature-spotlight">
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <div className="section-label">New to Reefing?</div>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 46px)", fontWeight: 900, margin: 0, letterSpacing: "-0.03em", lineHeight: 1.1 }}>
              Your dream reef,<br />without the guesswork.
            </h2>
            <p style={{ fontSize: "17px", color: "var(--text-muted)", lineHeight: 1.7, margin: 0, maxWidth: "420px" }}>
              Most people who leave this hobby leave in the first year. They bought the wrong tank, or nobody told them the algae was normal. We help you plan the reef you actually want, then stay with you through every phase of the first year.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                { title: "We help you plan it", desc: "How big, what you want to keep, and what each choice really means — with the gear, salt and livestock that reefers with tanks like that actually run. Most first tanks get bought twice." },
                { title: "Then we walk you through it", desc: "Six phases from first fill to established reef, step by step. Every one tells you what to do now, what to ignore, and when you are genuinely ready for the next." },
                { title: "Especially the parts that make people quit", desc: "The cycle. The algae. The first fish. We tell you when the tank is ready for a living thing — and, more importantly, when it is not." },
              ].map((f) => (
                <div key={f.title} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--reef)", flexShrink: 0, marginTop: "7px" }} />
                  <div>
                    <div style={{ fontSize: "15px", fontWeight: 900, color: "var(--text-light)", marginBottom: "4px" }}>{f.title}</div>
                    <div style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.65 }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/blog#journey" style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--reef)", fontWeight: 900, fontSize: "15px", textDecoration: "none" }}>
              Read the six-phase series →
            </Link>
          </div>
          <div className="feature-spotlight-phone">
            <Image src="/screenshots/site-v3/phones-planner.png" alt="The Ugly Phase screen explaining that the algae is supposed to happen, behind the Build Planner working out which tank size suits a first reef" width={1227} height={1434} style={{ height: "auto" }} />
          </div>
        </div>
      </section>
      {/* CTA */}
      <section className="cta-section" id="get-the-app">
        <div className="container-narrow">
          <div className="cta-card">
            <h2>Stop guessing.<br />Start tracking.</h2>
            <p>Free to download. No credit card required.</p>
            <DownloadButtons large />
            <div className="cta-sub">Free to download &middot; iOS &amp; Android &middot; 30-day Pro trial on every new account</div>
          </div>
        </div>
      </section>
    </main>
  );
}