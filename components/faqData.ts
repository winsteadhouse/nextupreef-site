// FAQ content for /faq. Every answer was checked against the NextUpReef mobile app code.
// Plain text only (no markdown or HTML); answers feed the FAQPage schema as-is.

export type Faq = { q: string; a: string };
export type FaqCategory = { id: string; title: string; blurb: string; faqs: Faq[] };

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "getting-started",
    title: "Getting started",
    blurb: "Set up your first tank and find your way around the app.",
    faqs: [
      {
        q: "What is NextUpReef?",
        a: "NextUpReef is a free reef tank app for iOS and Android. You log your water tests, see them against targets for your tank type, track water changes, dosing and maintenance, and get a Reef Score and Stability Score for your tank. NextUpReef Pro adds AI tools, controller integrations, multiple tanks and full history.",
      },
      {
        q: "How do I get started?",
        a: "After you create an account, a two-step setup asks for your first name, a tank name, your tank type, display gallons, and optionally your sump size and refugium. Step two asks when you started the tank and which parameters you test. It takes about 30 seconds, and then the app offers the optional New Tank Guide.",
      },
      {
        q: "What do the five tabs do?",
        a: "Home is your at-a-glance view: a greeting, Goby, a Today card with what's due (reminders, doses and your monthly photo, each with a Done button), live vitals if you have a controller, your scores and your Next Up action. My Reef holds your tank profile, monthly photo, livestock, equipment, dosing and lights. Log is where you enter test results. Reef Pulse shows your scores, parameters and trend charts, and Community is the public leaderboard of reef tanks.",
      },
      {
        q: "Where are Reminders, Dosing and Settings?",
        a: "Tap the menu icon at the top left for Dosing, Reminders & Alerts, devices, Goby, Achievements and Settings. The bell icon in the top bar also opens Reminders and shows a count of anything overdue, and the gear icon opens Settings.",
      },
      {
        q: "What tank types are supported?",
        a: "Mixed Reef, SPS Dominant, LPS Dominant, Softies, Nano, ULNS, Fish Only, Quarantine and Frag Tank. Your tank type sets the default target ranges and how the scores judge your parameters. The first-tank setup offers the first seven; Quarantine and Frag Tank are available when you add or edit a tank.",
      },
      {
        q: "How do I add, switch or edit tanks?",
        a: "Open the menu and tap Add Tank. Multiple tanks are a Pro feature; the free plan includes one tank. To switch, tap the tank name at the top of the screen. To change a tank's name, type, size, refugium, salt mix or setup date, tap the pencil icon on your tank card in My Reef.",
      },
    ],
  },
  {
    id: "nextupreef-pro",
    title: "NextUpReef Pro",
    blurb: "What's free, what Pro adds, and how the trial and billing work.",
    faqs: [
      {
        q: "Is NextUpReef really free?",
        a: "Yes. The free plan includes one tank, parameter logging with color-coded targets, Reef and Stability Scores, Reef Pulse charts for up to 90 days, a water change schedule, up to 3 maintenance reminders, the Dosing screen for logging doses, the New Tank Guide, monthly tank photos and the Community leaderboard.",
      },
      {
        q: "What does Pro add?",
        a: "Pro adds Goby (voice and chat), the Reef AI Advisor, the Stocking Advisor and AI photo logging, the Tank Journal, ICP lab result import, multiple tanks, chart history beyond 90 days, unlimited reminders, the dose calculator and daily dosing reminder, Neptune Apex, CoralVue HYDROS and Shelly smart outlet integrations, deeper Community Insights and the web dashboard.",
      },
      {
        q: "How much does Pro cost?",
        a: "Pro is $4.99 a month or $39.99 a year. The yearly plan works out to about $3.33 a month, a 33% saving over paying monthly.",
      },
      {
        q: "How does the 30-day free trial work?",
        a: "Every new account gets full Pro access free for 30 days, with no credit card required. A banner in the app counts down the days left and lets you upgrade whenever you're ready.",
      },
      {
        q: "What happens when my trial ends?",
        a: "Your account moves to the free plan and Pro features lock until you subscribe. Nothing is deleted: if you created more than one tank, your first tank stays active and the others are kept but locked, and reminders beyond the free limit of 3 are kept but locked too. Because the trial never asks for payment details, nothing is charged when it ends.",
      },
      {
        q: "How do I cancel or restore my subscription?",
        a: "Subscriptions are billed and managed through the App Store or Google Play, so you cancel in your store account's subscription settings; they renew unless cancelled at least 24 hours before the period ends. On a new phone, sign in, open the upgrade screen from Settings and tap Restore Purchases.",
      },
    ],
  },
  {
    id: "logging-targets",
    title: "Logging & targets",
    blurb: "Entering test results, reading the colors and setting your own ranges.",
    faqs: [
      {
        q: "How do I log my test results?",
        a: "Open the Log tab. Each parameter you track has its own card showing your last value: type a new one, or use the + and - buttons to start from it. Leave any field blank to skip it (blanks are never saved as zero), then tap Save.",
      },
      {
        q: "Which parameters can I track?",
        a: "Over 50. You log 10 everyday parameters yourself: alkalinity (dKH), calcium, magnesium, nitrate, phosphate, salinity, pH, temperature (F), ammonia and nitrite. Salinity can be logged as specific gravity (SG) or PPT. On top of that, NextUpReef Pro imports Triton ICP lab results, which cover 45 elements: major elements like sodium, chloride, potassium, strontium, boron and bromide, trace elements like iodine, iron, manganese, zinc, nickel, molybdenum and cobalt, and heavy metals like copper, lead, tin, aluminium and mercury. ORP is not a logged parameter.",
      },
      {
        q: "Can I import ICP test results?",
        a: "Yes, with NextUpReef Pro. Download the CSV from your Triton ICP results page and open it in the app. NextUpReef shows every element against the lab's target, flags any heavy metals first, explains what is off in plain English using what you actually dose and run in your filter, and compares the lab's calcium, magnesium, phosphate and salinity with your own test kit so you know how far your kit reads off. Goby and the Reef AI Advisor read your latest ICP too, so their advice covers trace elements, not just the 10 everyday parameters. Triton is supported today; more labs are planned.",
      },
      {
        q: "What do the colors mean while I type?",
        a: "Each card is checked against your tank's target the moment you type. Green means in range, amber means just outside it, and red means well outside it, and a small tag tells you whether you're Low or High. If a value looks like a typo, such as alkalinity entered in ppm instead of dKH, the app asks before saving.",
      },
      {
        q: "Can I backdate or edit a log?",
        a: "Yes. Tap Log Previous on the Log tab to enter a test from an earlier date. Tap View History to see past logs: tap one to edit it, or swipe or long-press to delete it.",
      },
      {
        q: "How do I set custom targets or change what I track?",
        a: "On the Log tab, tap Edit. Tap a parameter to add or remove it, tap Set custom target to enter your own min and max (or Use recommended to go back), and switch salinity between SG and PPT. The six core parameters, alkalinity, calcium, magnesium, nitrate, phosphate and salinity, are recommended because the scores are built on them.",
      },
      {
        q: "What are the default ranges based on?",
        a: "Your tank type. For example, a mixed reef defaults to alkalinity 8.0-9.5 dKH, calcium 400-450 ppm and nitrate 2-10 ppm, while a ULNS tank targets nitrate 1-5 ppm and phosphate 0.02-0.05 ppm. You can override any of them with custom targets.",
      },
      {
        q: "What is the Tank Journal?",
        a: "The Tank Journal is a Pro feature for dated notes with photos about your reef. Open it from My Reef, from Journal in the menu, or from the Journal card on Home. Journal entries are private and never shown on your community profile.",
      },
    ],
  },
  {
    id: "scores-analytics",
    title: "Scores & analytics",
    blurb: "How the Reef Score and Stability Score work, and what Reef Pulse shows.",
    faqs: [
      {
        q: "What is the Reef Score?",
        a: "The Reef Score (0-100) measures overall tank health. 40% is how close your core six parameters sit to your tank type's targets, with alkalinity weighted most, and the rest is split evenly between maintenance (water changes), testing (how recently and regularly you test), setup (livestock, equipment, dosing and lighting logged) and tank maturity.",
      },
      {
        q: "What is the Stability Score?",
        a: "The Stability Score (0-100) measures consistency. 45% is how little your core parameters swing, with recent readings counting more, 20% is testing on a regular interval, 15% is keeping water changes on a steady schedule, and 20% checks for parameters drifting steadily toward or out of range over three weeks or more. A tank that holds 8.0 dKH scores better than one bouncing between 7.5 and 9.0.",
      },
      {
        q: "How often do the scores update?",
        a: "Both scores are recalculated nightly. When you only have a little data, the scoring uses neutral middle values instead of punishing a new tank.",
      },
      {
        q: "How can I raise my scores?",
        a: "Log the core six together, test on a steady weekly rhythm, and keep alkalinity steady above everything else. Do regular 10-25% water changes and mark them done, set the correct tank type, fill in your livestock and equipment, and keep logging, since maturity and stability both reward time.",
      },
      {
        q: "What is Reef Pulse?",
        a: "Reef Pulse is the tab for your tank's health at a glance: your Reef Score, Stability Score, the share of parameters in range, then a trend chart for each parameter with your target band and water change markers drawn in. Free accounts can view 7, 30 and 90 days; Pro unlocks 6 months, 1 year and all history.",
      },
      {
        q: "What do the numbers on a Reef Pulse chart card mean?",
        a: "The big number is your most recent reading. The card also shows a Stable, Variable or Unstable tag, your target, In range (the share of readings inside your target for the selected period), the average, and for alkalinity, calcium and magnesium an estimate of daily use. Tap a card to see the individual logs.",
      },
      {
        q: "What is the NO3:PO4 ratio card?",
        a: "If you track both nitrate and phosphate, Reef Pulse divides your latest nitrate by your latest phosphate and compares it to a 50-160:1 target. It labels the result Balanced, NO3 dominant or PO4 dominant, with a short tip on what to adjust.",
      },
    ],
  },
  {
    id: "dosing",
    title: "Dosing",
    blurb: "Logging doses, the product catalog, the dose calculator and dosing reminders.",
    faqs: [
      {
        q: "What is the Dosing screen?",
        a: "The Dosing screen is free for every account; open it from the menu. It puts everything due today in one list, whether you dose by hand, with your own pump, or with a Shelly plug or Apex outlet. It also shows your alk, calcium and magnesium balance, your products, recent doses and the dose calculator.",
      },
      {
        q: "How do I log a dose?",
        a: "On the Dosing screen, tap Dosed next to a product that is due. Products you dose only as needed have a Log dose button instead. Products set to every few days appear on the day they are due, and you can tap a dose in Recent doses to remove it if you logged it by mistake.",
      },
      {
        q: "How do I add a dosing product?",
        a: "Tap + on the Dosing screen, pick the brand, then the product. The catalog covers 80+ products across 19 brands \u2014 Red Sea, Seachem, Brightwell, Tropic Marin, BRS, ESV, Fritz, Aquaforest and more, plus basics like baking soda and kalkwasser \u2014 and the known label strength is filled in for you. Dosing something we don't list? Choose Other and type it in. Then pick which bottle it is, how it's dosed and how often (daily, every few days or as needed), and enter the amount.",
      },
      {
        q: "What does the alk, calcium and magnesium balance show?",
        a: "It looks at your tests from the last three weeks and tells you whether each parameter is steady, rising or falling, and by how much per day. Small wobbles that are just test noise are filtered out, and it needs at least three tests before it shows a trend.",
      },
      {
        q: "How does the dose calculator's Dial in mode work?",
        a: "Dial in (Pro) suggests a new daily dose from your own test trend since you last changed the dose. It needs at least 3 tests over at least 4 days since that change, otherwise it asks you to retest first. It never changes a dose by more than 30% in one step, so you retest and run it again.",
      },
      {
        q: "How does the Fix a low reading mode work?",
        a: "Fix (Pro) works out how much product it takes to raise a low reading to your target, then spreads it over as many days as needed so no day goes past a safe rise: 1 dKH of alkalinity, 25 ppm of calcium or 100 ppm of magnesium per day. Kalkwasser isn't offered for corrections because it is too slow and raises pH too much.",
      },
      {
        q: "Can the app remind me to dose?",
        a: "Yes, with Pro. In Reminders & Alerts, turn on the daily dosing reminder for a tank and pick the hour. You get one push a day listing the hand doses still due, and nothing is sent if you've already logged everything.",
      },
      {
        q: "Where can I see my dose history?",
        a: "The Dosing screen shows your last few doses, and History opens the full record: 90 days grouped by day, with a per-product total for each one, and every individual dose underneath with its time. Doses you logged by hand and doses your equipment confirmed are both there, labelled so you can tell them apart.",
      },
      {
        q: "Which dosing pumps can NextUpReef actually see?",
        a: "A pump on a Shelly smart plug or an Apex outlet is run by the app: it writes the schedule and confirms each dose. A Jebao doser or a CoralVue HYDROS keeps its own schedule, and the app reads back what it actually ran. Other pumps, including Red Sea ReefDose, Kamoer, Neptune DOS and DDR, GHL, Chihiros and the rest, can be recorded so your dosing is tracked and your advice is right, but the app cannot read or drive them.",
      },
      {
        q: "Why does the app ask which doser I have?",
        a: "Because some dosers can report back what they ran, and we have no way of knowing whether yours is one of them unless you say. Pick it when you add a dosing product and set How is it dosed to Auto Doser. If yours is not on the list, choose Other and type it in.",
      },
      {
        q: "My doser runs itself. Do I still need to log doses?",
        a: "No. If your pump is on a Shelly plug or an Apex outlet, or it is a Jebao or HYDROS doser you have connected, the app records the doses for you. Logging by hand is only for dosing you actually do by hand.",
      },
    ],
  },
  {
    id: "lighting-par",
    title: "Lighting & PAR map",
    blurb: "Mapping your tank's light with a PAR meter and placing corals from the readings.",
    faqs: [
      {
        q: "What is the PAR map?",
        a: "A picture of your tank with a PAR meter reading at each spot you measured. You tap where you held the meter on a front view of the tank, type the reading, and the app shades the map from dim to intense. It shows the lowest, average and highest reading and lists where each of your corals fits.",
      },
      {
        q: "Where is the PAR map?",
        a: "Open My Reef, tap the Lights tab, then tap PAR map. Pro users can also reach it from Lighting in the menu. Once a tank has a map, a PAR map row appears on the tank card in My Reef.",
      },
      {
        q: "Do I need a PAR meter?",
        a: "Yes. The map only shows readings you measured. NextUpReef does not estimate PAR from a fixture, a wattage or a percentage in a light's app, because those do not tell you what reaches the rock. Many local fish stores and reef clubs rent or lend PAR meters.",
      },
      {
        q: "Is the PAR map free?",
        a: "Yes. Entering readings, the shaded map and the coral fit list are free on every account. With NextUpReef Pro, Goby and the Reef AI Advisor also read your PAR map and answer placement questions from your own readings.",
      },
      {
        q: "What do Front, Middle and Back mean?",
        a: "How far back the meter was when you took the reading. The map is a front view, so it cannot show depth by itself, and the back of a tank often gets less light than the front. Tag each reading, then tap Front, Middle or Back above the map to see one depth on its own. Each chip shows the average for that depth.",
      },
      {
        q: "How many readings do I need?",
        a: "The map shades in after three readings, and more is better. A dozen or so covers a typical tank: the sand, the middle of the rockwork and the top, on the left, centre and right. The colour between readings is an estimate from the nearest ones, so add readings wherever you plan to put a coral.",
      },
      {
        q: "How does the app know where my corals fit?",
        a: "Each coral in the catalog has a general PAR range. The map shows how much of your tank falls inside that range, and tapping a coral lights up those areas. The ranges are approximate guidance, they vary by species and by tank, and a coral that is growing and coloured well where it sits does not need to move.",
      },
      {
        q: "Why does the map list my light settings?",
        a: "Each map saves the display lights it was measured under, with their channel levels and mounting height, so you can compare maps after a change. If a light in the list was not lighting the display, such as a sump light, remove it with the X beside it. Start a new map after you change your lights.",
      },
      {
        q: "Does my tank photo show behind the map?",
        a: "Yes, if the tank has a photo in My Reef. The readings and shading are drawn over your latest tank photo, which makes it easier to tap the right spot. Tap Photo on above the map to hide it.",
      },
      {
        q: "Can other people see my PAR map?",
        a: "Not the readings. If your tank is public, the Community feed shows that you mapped your tank's PAR, with the number of readings and the average. Private tanks never appear.",
      },
    ],
  },
  {
    id: "reminders-notifications",
    title: "Reminders & notifications",
    blurb: "Water change schedules, maintenance tasks and when push notifications arrive.",
    faqs: [
      {
        q: "How do I set up water change reminders?",
        a: "Open Reminders & Alerts and tap Set Up Water Changes. Choose Weekly, Every 2 Weeks or Monthly, pick the day, and enter the percentage you change. The app then shows whether your next change is upcoming, due today or overdue.",
      },
      {
        q: "How do I mark a reminder as done?",
        a: "Tap Done on the Today card at the top of Home, or on the reminder in Reminders & Alerts, and the next due date is calculated from its frequency. Marking a water change done logs it, and it shows as a marker on your Reef Pulse charts. Tap +1 Day to push a reminder back a day.",
      },
      {
        q: "What are maintenance reminders?",
        a: "Recurring tasks like filter socks, carbon or GFO, the skimmer cup, RO/DI filters and membrane, powerheads and refractometer calibration. Pick a preset or make your own, then choose Just did it to start the timer now or It's due on to pick a date. Free accounts can have up to 3 maintenance reminders; Pro is unlimited.",
      },
      {
        q: "What push notifications does the app send?",
        a: "Testing reminders if you haven't logged a test within 3 days, a week, 2 weeks or a month (your choice), water change and maintenance reminders the day before, the day they're due and when overdue, and Missed Dose Alerts if a smart-plug doser stops dosing. Turn each type on or off in Settings under Notifications.",
      },
      {
        q: "What are notification hours?",
        a: "In Settings under Notifications, set a start hour (6 to 10 am) and an end hour (5 to 9 pm). Testing, water change and maintenance reminders are only delivered inside that window; one that comes due outside it waits until you're back inside. The daily dosing reminder arrives at the hour you choose for it, and Missed Dose Alerts go out when a problem is detected.",
      },
    ],
  },
  {
    id: "ai-features",
    title: "AI features",
    blurb: "Goby, your reef assistant (voice and chat), plus the Reef AI Advisor, the Stocking Advisor and AI photo logging.",
    faqs: [
      {
        q: "Who is Goby?",
        a: "Goby is the reef assistant built into NextUpReef, part of Pro. You can talk to it or type to it. It logs things for you (test results, reminders, water changes, doses), and answers questions using your own tank's history. In older versions of the app, Goby's chat was called Reef AI Chat.",
      },
      {
        q: "How do I log a test by voice?",
        a: "Tap Goby at the top of Home, the microphone in the Goby chat, or Log with Goby on the Log tab, then say your results, for example \"alk 8.5, calcium 430 and nitrate 5\". Goby shows what it heard on a card and saves it after a few seconds unless you tap Cancel. You can undo it afterwards. If a number cannot be right, such as calcium 45, it will not save it.",
      },
      {
        q: "What else can I say to Goby?",
        a: "You can tick off a reminder (\"I fed the corals\", \"mark filter sock done\"), log a water change (\"I did a 10 percent water change\"), log a dose (\"I dosed my alk\", \"dosed 10 mL of calcium\"), or ask a question about your tank. Everything Goby saves is shown to you first and can be undone.",
      },
      {
        q: "Does talking to Goby use up my daily messages?",
        a: "No, not for logging. Test results, reminders, water changes and doses that you log by voice are handled on your phone and do not count. Questions, typed or spoken, count toward the 10 a day.",
      },
      {
        q: "Can Goby control my equipment by voice?",
        a: "No. Voice only records things. It cannot start feed mode or switch pumps, outlets, lights or dosers. Those stay on their own screens, where you tap to confirm.",
      },
      {
        q: "Does Goby record me?",
        a: "No. Your speech is turned into text by the speech service built into your phone (Apple's or Google's). NextUpReef never receives or stores the audio, only the text. Voice is optional, it asks for microphone permission the first time, and you can turn that off in your phone's settings and type to Goby.",
      },
      {
        q: "What AI features does NextUpReef have?",
        a: "Four, all part of Pro: the Reef AI Advisor (a full analysis of your tank), Goby (ask or tell it anything about your tank, by voice or by typing), the Stocking Advisor (livestock compatibility) and AI photo logging, which reads your test results from a photo.",
      },
      {
        q: "What does the Reef AI Advisor do?",
        a: "It reviews your tank's own data, including recent parameters and trends, water changes, livestock, equipment, dosing, lighting and maintenance, and gives you what's going well, what to watch this week, and ranked action items you can tap to mark done. It refreshes once every 24 hours. Open it from Reef Pulse, the Next Up card on Home, or the menu.",
      },
      {
        q: "What can I ask Goby?",
        a: "Anything about your reef, such as why your alkalinity is dropping, whether your nitrate is too high for your corals, or what to add next. The chat knows your tank's water chemistry and livestock, so answers are specific to your setup. You get 10 messages a day, and the count resets at midnight.",
      },
      {
        q: "What is the Stocking Advisor?",
        a: "Once you've added livestock, the Stocking Advisor on the My Reef tab checks compatibility, bioload and what you could add next. You can re-run the check once a day.",
      },
      {
        q: "How does AI photo logging work?",
        a: "On the Log tab, tap AI Scan and take or choose a photo of your test results. It works with Hanna checkers, API kits, Salifert and controller displays, and can read several parameters at once. The values fill in the log form for you to review before saving, and anything it can't read is flagged so you can enter it by hand.",
      },
    ],
  },
  {
    id: "controllers-devices",
    title: "Controllers & devices",
    blurb: "Jebao pumps, Neptune Apex, CoralVue HYDROS and Shelly smart outlets.",
    faqs: [
      {
        q: "Which controllers and devices work with NextUpReef?",
        a: "Jebao and Jecod WiFi pumps (the models that sign in to a Jebao Aqua account, not the controller-only ones), Neptune Apex, CoralVue HYDROS and Shelly Plug US Gen4 smart outlets. All device integrations are part of NextUpReef Pro. Jebao pumps and HYDROS work from anywhere; Apex and Shelly work over your home WiFi. More brands are being added.",
      },
      {
        q: "Can NextUpReef read my tank temperature without a controller?",
        a: "Yes. A Shelly Pill with a DS18B20 temperature probe reads your actual water and feeds it into your temperature log automatically, so your charts, Reef Score, Stability Score and the AI Advisor all use measured temperature instead of the last number you typed in. You can also set a high and a low and the app will warn you. It runs on any USB charger and needs no account or cloud service.",
      },
      {
        q: "Does the temperature probe control my heater?",
        a: "No, it reads. To switch the heater as well, put it on a Shelly smart plug: the probe sees the temperature and the plug can cut the power. Together those two do the job most people buy a controller for.",
      },
      {
        q: "How do I connect my Jebao or Jecod pump?",
        a: "Set the pump up in the free Jebao Aqua app first and make sure it is on your 2.4GHz WiFi, because pairing happens over Bluetooth between the pump and your phone. Then open Devices in NextUpReef, choose Jebao, and sign in with the same email or phone number and password you used in the Jebao app. Your pumps are listed and you pick which belong to this tank. You never have to find an IP address.",
      },
      {
        q: "What can I do with a Jebao pump in NextUpReef?",
        a: "Turn it on and off, set flow from 0 to 100 percent with a dial, pick any of the nine wave modes with a plain-English description of what each one does to your water, set pump linkage for multi-pump setups, and include it in Feed Mode. It also lands in My Reef as equipment with its real flow in GPH, so your turnover figure updates itself instead of being a number you typed once.",
      },
      {
        q: "Will NextUpReef tell me if a Jebao pump fails?",
        a: "Yes. The pumps report their own faults, and the two that matter most are a jammed impeller and running dry. Both show on the pump card and the dashboard. That is the real reason to connect a flow pump: a stopped powerhead is usually noticed hours later, by which time corals have suffered.",
      },
      {
        q: "Which Jebao pumps work?",
        a: "The WiFi models only. Jebao also sells pumps that come with a controller and no network, and those cannot be connected by any app. To check yours: turn WiFi off on your phone and open the Jebao Aqua app. If the pump still shows up, it is cloud-connected and will work here. A Bluetooth-only pump will not, because there is no account behind it. The GMP-40 is confirmed on real hardware; other WiFi models use the same platform and should work. This is not an official Jebao integration, so a firmware change on their side could interrupt it.",
      },
      {
        q: "How do I connect my Neptune Apex?",
        a: "Open the menu, tap Neptune Apex, and enter your Apex's local IP address or hostname plus its username and password. Your phone must be on the same WiFi as the Apex. It uses the Apex you already own, with no extra hardware.",
      },
      {
        q: "What does the Apex sync into my logs?",
        a: "Temperature, pH and salinity, plus alkalinity, calcium and magnesium if you have a Trident. ORP is not logged. On the Log tab, the Apex button pre-fills the latest values for you to review before saving.",
      },
      {
        q: "What can I control on my Apex?",
        a: "Outlets (On, Off or Auto), Feed Mode, and heater on and off temperatures. You can also dose with a pump on a regular Apex outlet, and every dosing program gets a built-in shutoff so a dose can't run long. Apex DOS and DDR dosing pumps aren't supported, and Apex dosing doesn't include per-dose confirmation or missed-dose alerts.",
      },
      {
        q: "How does the CoralVue HYDROS integration work?",
        a: "HYDROS is our newest integration and is in early access. Because it's cloud-connected, it works away from home, and readings sync every 15 minutes around the clock even with the app closed. pH, temperature, salinity and alkalinity tests from a HYDROS tester are saved to your logs; ORP is shown live on the HYDROS screen but not logged.",
      },
      {
        q: "How do I connect my HYDROS?",
        a: "In the HYDROS app, open your device's Properties, tap Manage API Keys and create a key with the Provider ID nextupreef. Choose Read & write, or Read only if you just want readings. Copy the key, then in NextUpReef open the menu, tap HYDROS and paste it in.",
      },
      {
        q: "What can I control on a HYDROS?",
        a: "With a Read & write key you can set outputs On, Off or Auto, adjust pump and light levels, switch between Feeding, Normal, Water Change and custom modes, start tests, and run a manual dose on HYDROS dosers. The app asks before any change and waits for the device to confirm it. Programs and schedules are still edited in the HYDROS app.",
      },
      {
        q: "What can a Shelly smart outlet do?",
        a: "Plug equipment into a Shelly Plug US Gen4, add it in NextUpReef (no Shelly app or hub needed) and control it from the app. Schedules are saved to the plug, so they run with your phone off or the internet down. For dosers, power draw confirms each dose and you get a missed-dose alert if doses stop. The plug needs 2.4 GHz WiFi, your phone must be on the same WiFi to change settings, and it has no water probes.",
      },
      {
        q: "Can I put NextUpReef full screen on a tablet?",
        a: "Yes. Open the menu on a tablet and choose Tank Display. The app fills the screen in landscape with your live temperature and pH gauges, every parameter and its trend, your Reef and Stability scores, your equipment, what your dosers have run today, and what maintenance is due. It keeps the screen awake so the tablet will not sleep while it is mounted, and it scales to the tablet you have rather than cutting anything off. Tank Display is part of Pro.",
      },
      {
        q: "What is a Tank Hub?",
        a: "A Tank Hub is a device you leave on your home WiFi, normally the same tablet running your tank display, that reads your equipment and relays it to your phone. An Apex, Red Sea ReefRun, GHL ProfiLux or Shelly plug only answers on the local network, so without a hub the app can only reach them while you are at home. With one, your readings and controls keep working from anywhere. You choose which device is the hub; the app never decides for you, and it shows you which device it is, when it last reported and what it can see.",
      },
      {
        q: "Can I use my phone as the hub?",
        a: "You can, but a phone leaves the house with you, which is exactly when the hub needs to be home on the WiFi. The app warns you if you try. A spare tablet left on a charger is the right device for it.",
      },
      {
        q: "What happens if my hub tablet sleeps, loses WiFi or gets updated?",
        a: "You lose remote readings and away-from-home control until it comes back, and nothing else changes. Your equipment keeps running on its own schedules, your controller keeps doing its job and your dosers keep dosing. A hub is for monitoring and convenience, not life support, which is why your controller should stay in charge of anything critical.",
      },
      {
        q: "Will NextUpReef control my heater?",
        a: "No, deliberately. You can see your heater's temperature and its on and off setpoints and get alerted when something is wrong, but the app will not switch a heater. An app on a phone with a dropped connection has no business holding a tank's temperature. Your controller does that.",
      },
      {
        q: "Can NextUpReef automate my dosing pump?",
        a: "Yes. Plug your pump into a Shelly outlet, calibrate it once, set a daily mL target, and the app saves the schedule to the plug. On an Apex, tag the outlet your pump is plugged into as a doser, then calibrate and schedule it. Automated doses show on the Dosing screen with everything else.",
      },
    ],
  },
  {
    id: "new-tank-guide",
    title: "New Tank Guide",
    blurb: "A six-phase, step-by-step path through your first year.",
    faqs: [
      {
        q: "What is the New Tank Guide?",
        a: "An optional, built-in guide that walks a new reef tank through six phases, from setup day to an established reef. It lives on your Home screen as a phase card with a checklist, explains what's happening in your tank, links to detailed guides, and adds the tests you need for each phase (such as ammonia and nitrite during the cycle) to your Log tab.",
      },
      {
        q: "What are the six phases?",
        a: "Tank Setup (equipment, saltwater, rock and sand), The Cycle (growing the bacteria that process ammonia and nitrite), The Ugly Phase (riding out normal algae blooms), First Livestock (hardy fish, added slowly), Coral Ready (first corals, starting soft) and Established Reef. Each phase has its own checklist and explanation.",
      },
      {
        q: "How do I start the guide?",
        a: "When you create a tank, the app asks whether it's a brand new tank (start at Phase 1), a tank already in progress (pick your phase, with a suggestion based on your setup date), or whether you're an experienced reefer who wants to skip the guide.",
      },
      {
        q: "Why does the guide ask about rock type?",
        a: "In Phase 1 you choose dry rock, live rock or a mix, and it changes your cycle checklist. Dry rock has no bacteria, so you dose ammonia to start the cycle; live rock produces its own ammonia from die-off, so no dosing is needed, but you inspect it for pests. A mix follows the dry rock path.",
      },
      {
        q: "Can I skip ahead?",
        a: "Yes. Each phase has required and suggested steps, and many are checked off automatically from your logs. If you try to advance with required steps unfinished, the app lists them and lets you tap Skip ahead anyway.",
      },
      {
        q: "Do I have to use the guide?",
        a: "No. Logging, scores, reminders, dosing and the community all work the same without it. If you leave the guide partway through, you keep your tank data and the badges you've earned.",
      },
    ],
  },
  {
    id: "photos-community",
    title: "Tank photos & community",
    blurb: "Monthly photos, badges, the leaderboard and who can see your tank.",
    faqs: [
      {
        q: "How do tank photos work?",
        a: "Tap the photo at the top of the My Reef tab to add one photo per month and build a growth timeline of your reef. You can replace the current month's photo any time without touching earlier months, and delete any photo from the timeline (deletes are permanent).",
      },
      {
        q: "What are badges?",
        a: "Badges are achievements for reefkeeping milestones, such as creating your tank, logging your first test, completing water changes, adding photos and finishing New Tank Guide phases. There's a badge for your first tank photo and another for 12 months of photos in a row. See yours under Achievements in the menu.",
      },
      {
        q: "What is the Community tab?",
        a: "A leaderboard of public reef tanks. Tap any tank to see its water chemistry over the last 90 days, dosing, equipment, lighting, livestock, water changes, photos and badges, so you can learn from what's working in real tanks. You can like and comment on tanks too.",
      },
      {
        q: "How is the leaderboard ranked?",
        a: "By combined score, the average of a tank's Reef Score and Stability Score. Only public tanks with at least one log in the past year appear. Your rank card shows your current rank, your movement since last week and your personal best.",
      },
      {
        q: "Is my tank public, and how do I make it private?",
        a: "Tanks are public by default. To change one tank, tap the Public or Private chip on your tank card in My Reef. To hide every tank at once, go to Settings, then Community & Profile, and tap Hide All.",
      },
      {
        q: "What can other reefers see on my public tank?",
        a: "Your display name, tank name, type and size, tank age, Reef and Stability Scores, recent water chemistry, salt mix, sump and refugium, dosing, equipment, lighting, livestock, water change habits, badges and monthly photos, plus any social links you add. Your email, password and Tank Journal are never shown.",
      },
      {
        q: "What are Community Insights?",
        a: "Community Insights compare your tank with other public tanks like yours. Pro unlocks the full picture of what those tanks run, including median parameters, popular salt mixes, fish and corals, top equipment and lights, water change habits and dosing products.",
      },
    ],
  },
  {
    id: "tank-builds",
    title: "Tank Builds & the Build Planner",
    blurb: "Plan a tank before you buy it, and share the build as it comes together.",
    faqs: [
      {
        q: "What is a Tank Build?",
        a: "A Tank Build is a public thread for one of your tanks. You post updates and questions as the build comes together, and other reefers reply. The equipment, livestock and photos you already log fill it in for you, so there is nothing to enter twice. Open it from Community, then Tank Builds.",
      },
      {
        q: "How do I start a tank build?",
        a: "Community, then Tank Builds, then Start a tank build. You can document a tank you already have or set up a new one to build from scratch. You can also turn it on while creating a tank during setup.",
      },
      {
        q: "Is Tank Builds free?",
        a: "Starting and posting to a build is free for everyone until 5 January 2027, then it becomes part of NextUpReef Pro. Browsing other people's builds stays free for everyone, always. A build you started during the free period stays readable whatever happens to your subscription.",
      },
      {
        q: "Who can see my build, and can I turn it off?",
        a: "A build is public once you start it, and appears on the Tank Builds list with your display name, tank size and how many days in you are. You can turn it off at any time: open your build and tap Turn off this build, or use the Tank Build row in Edit Tank. It comes straight off the list and nobody can see it. Your posts and replies are kept, so turning it back on brings the thread back exactly as it was.",
      },
      {
        q: "Does hiding my tanks from the Community hide my build too?",
        a: "Yes. Settings, then Community and Profile, then Hide All takes your tanks off the Leaderboard, the Feed and Insights, and takes any tank build off Tank Builds as well. Showing them again does not re-publish the build; you turn that back on from the build itself.",
      },
      {
        q: "What is the Build Planner?",
        a: "The Build Planner is for people who have not bought a tank yet. You pick a size and what you want to keep, and it gives you an upfront cost range and an honest first-year running cost, broken down line by line as essential, recommended or optional, plus what to buy in which order and what tanks like yours actually run \u2014 using real equipment data from other NextUpReef tanks. Choose \u201cI haven\u2019t bought my tank yet\u201d during setup and you land there instead of being asked for a tank size and setup date you do not have.",
      },
      {
        q: "Can I ask what to buy before I buy it?",
        a: "Yes. A build can carry a deciding on list: equipment you are weighing up rather than something you own. Other reefers can weigh in on it, and the question stays on the build instead of scrolling away, so somebody arriving three weeks later can still answer it.",
      },
    ],
  },
  {
    id: "web-dashboard",
    title: "Web dashboard",
    blurb: "Your tank data on a big screen at portal.nextupreef.com.",
    faqs: [
      {
        q: "Is there a web version of NextUpReef?",
        a: "Yes. The web dashboard at portal.nextupreef.com is built for a computer or tablet and uses the same account and tanks as the app, so everything stays in sync. It's included with NextUpReef Pro and during your 30-day free trial.",
      },
      {
        q: "How do I sign in to the web dashboard?",
        a: "Use the same email and password as the app. Accounts are created in the app, not on the web, so download NextUpReef and sign up there first. If you forget your password, use Reset password on the web sign-in page to get an email link.",
      },
      {
        q: "What's on the web dashboard?",
        a: "A dashboard with your scores, community rank, full-screen trend charts (average, standard deviation, time in range and a second-parameter overlay), your Reef AI Advisor report and a readings table with CSV export. There are also Log, My Reef, Analytics and Control (device status) pages, and Settings lets you download your full parameter history as a CSV.",
      },
    ],
  },
  {
    id: "account-privacy",
    title: "Account & privacy",
    blurb: "Passwords, your display name, deleting your account and how your data is used.",
    faqs: [
      {
        q: "What information is always private?",
        a: "Your email address, password and Tank Journal entries are never shown publicly. Your reef data appears in the Community only while a tank is set to public, and you can make any tank private at any time.",
      },
      {
        q: "How do I change my password?",
        a: "Go to Settings, then Account, and tap Change Password. We email you a link to set a new password.",
      },
      {
        q: "How do I change my display name?",
        a: "Your display name starts as the first name you entered during setup. To change it, go to Settings and tap Edit next to your name at the top. It's the name other reefers see on your public tanks and comments.",
      },
      {
        q: "Can I delete my account?",
        a: "Yes. Go to Settings, scroll to Danger Zone and tap Delete Account, then confirm twice. This permanently deletes your tanks, logs, equipment, livestock, reminders, photos and badges and cannot be undone. Subscriptions are billed by the App Store or Google Play, so cancel an active subscription there as well.",
      },
      {
        q: "Will my email be used for marketing?",
        a: "By creating an account you agree that NextUpReef may email you product updates, feature announcements, trial reminders and reef-keeping tips. You can unsubscribe from marketing emails at any time using the link in any email, and we do not sell your personal information to third parties.",
      },
    ],
  },
];
