import type { CaseStudy } from "@/lib/case-studies";
import { CaseStudyScrollToTop } from "./case-study-scroll-to-top";
import {
  CaseStudyAssetCaption as AssetCaption,
  CaseStudyAssetPanel as AssetPanel,
  CaseStudyEndNav,
  CaseStudyMetaItem as MetaItem,
  CaseStudySectionHeading as SectionHeading,
  CaseStudySharpFrame as SharpFrame,
} from "./case-study-template";
import { ReadingProgress } from "./reading-progress";
import { Reveal } from "./reveal";
import { SectionRail, type RailItem } from "./section-rail";
import { BackLink, ComponentButton, Container } from "./ui";

const assets = {
  hero: "/projects/PakPower/PakPower Multi-Device Showcase.png",
  mobile: "/projects/PakPower/Mobile Finance App Showcase.png",
  dashboard: "/projects/PakPower/PakPower Dashboard in Warm Studio Light.png",
  landing: "/projects/PakPower/PakPower Devices Studio Showcase.png",
  palette: "/projects/PakPower/derived/Colorpalette.png",
  typography: "/projects/PakPower/derived/Typography.png",
  radius: "/projects/PakPower/derived/Radius and elevation.png",
  spacing: "/projects/PakPower/derived/Spacing and layout.png",
  components: "/projects/PakPower/derived/Components.png",
};

const railItems: RailItem[] = [
  { id: "intro", label: "Overview" },
  { id: "brief", label: "Brief" },
  { id: "platforms", label: "Platforms" },
  { id: "journey", label: "Journey" },
  { id: "architecture", label: "IA" },
  { id: "system", label: "System" },
  { id: "outcome", label: "Outcome" },
];

const summary = [
  {
    label: "The challenge",
    body: "Electricity top-ups and meter management can become fragmented, especially when people manage multiple properties or support family members remotely.",
  },
  {
    label: "What I designed",
    body: "A connected mobile app, web management dashboard, and responsive landing page in Figma.",
  },
  {
    label: "Design focus",
    body: "Clear purchase journeys, understandable meter information, transparent payment summaries, and consistent experiences across platforms.",
  },
];

const platformGroups = [
  {
    id: "mobile-app",
    index: "A",
    label: "Consumer Mobile App",
    title: "A simpler way to manage electricity.",
    body: "The mobile experience helps users manage saved meters, check available credit, explore consumption, and complete a guided top-up journey.",
    image: assets.mobile,
    width: 1448,
    height: 1086,
    alt: "PakPower consumer mobile app mockup",
    caption: "Saved meters, credit overview, guided top-ups, and payment status.",
    highlights: [
      "Saved meters and meter details",
      "Balance and consumption overview",
      "Guided top-up and payment review",
      "Payment status, top-up code, and receipt",
      "History and low-credit alerts",
    ],
  },
  {
    id: "web-dashboard",
    index: "B",
    label: "Web Management Dashboard",
    title: "Built for managing multiple meters.",
    body: "The web dashboard extends the experience to households, businesses, landlords, and property managers who need a broader view of meters, spending, consumption, and payment records.",
    image: assets.dashboard,
    width: 1672,
    height: 941,
    alt: "PakPower web management dashboard mockup",
    caption: "Organization, meter inventory, payments, and operational information.",
    highlights: [
      "Organization and meter overview",
      "Meter inventory and individual details",
      "Bulk top-up management",
      "Payments, receipts, and records",
      "Consumption and operational information",
    ],
  },
  {
    id: "marketing-website",
    index: "C",
    label: "Responsive Marketing Landing Page",
    title: "Introducing the product across devices.",
    body: "The landing page explains the PakPower concept, communicates its key features, and introduces the mobile and professional management experiences through a responsive marketing layout.",
    image: assets.landing,
    width: 1672,
    height: 941,
    alt: "PakPower responsive marketing landing page mockup",
    caption: "Product introduction, feature presentation, and download calls to action.",
    highlights: [
      "Product introduction",
      "Feature presentation",
      "How-it-works content",
      "Use cases and FAQs",
      "Download calls to action where visible",
    ],
  },
];

const journeySteps = [
  {
    number: "01",
    title: "Select Meter",
    body: "Choose a saved meter or enter a new meter number.",
  },
  {
    number: "02",
    title: "Choose Amount",
    body: "Select a preset or enter a custom top-up amount.",
  },
  {
    number: "03",
    title: "Payment Method",
    body: "Choose a represented payment option.",
  },
  {
    number: "04",
    title: "Review Summary",
    body: "Check the amount, illustrative fee, estimate, and total.",
  },
  {
    number: "05",
    title: "Checkout",
    body: "Review the designed payment interaction.",
  },
  {
    number: "06",
    title: "Top-up Status",
    body: "Show the designed payment and fulfilment states.",
  },
  {
    number: "07",
    title: "Receipt & Code",
    body: "Present the designed receipt and top-up code.",
  },
];

const architectureGroups = [
  {
    title: "Mobile app",
    items: [
      "Home and meter overview",
      "Meter management",
      "Top-ups and payments",
      "Consumption and history",
      "Alerts and account settings",
    ],
  },
  {
    title: "Web dashboard",
    items: [
      "Organization overview",
      "Meter inventory",
      "Bulk top-ups",
      "Payments and records",
      "Consumption and operations",
      "Team and workspace settings",
    ],
  },
  {
    title: "Marketing website",
    items: [
      "Product introduction",
      "Features and benefits",
      "How it works",
      "Use cases",
      "FAQs and download calls to action",
    ],
  },
];

export function PakPowerCaseStudy({
  caseStudy,
  index,
  next,
  previous,
}: {
  caseStudy: CaseStudy;
  index: number;
  next: CaseStudy;
  previous?: CaseStudy | null;
}) {
  return (
    <>
      <CaseStudyScrollToTop />
      <main className="relative w-full overflow-hidden bg-[#070b16]">
        <ReadingProgress />
        <SectionRail items={railItems} />

        <section
          id="intro"
          className="relative scroll-mt-20 overflow-hidden pb-16 pt-24 md:pb-20 md:pt-28"
          style={{
            background:
              "linear-gradient(180deg, #080d1a 0%, #0a1020 48%, #0b1120 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-[0.22] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 left-1/2 h-[460px] w-[820px] -translate-x-1/2 rounded-full opacity-60 blur-[130px]"
            style={{
              background:
                "radial-gradient(circle, rgba(76,29,149,0.45), rgba(30,27,75,0.12) 58%, transparent 76%)",
            }}
          />

          <Container className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <BackLink />
              <span className="font-['Space_Mono'] text-[10px] uppercase tracking-[0.24em] text-slate-500">
                Case study {String(index + 1).padStart(2, "0")} / Multi-platform
                product
              </span>
            </div>

            <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span className="font-['Space_Mono'] text-[10px] uppercase tracking-[0.26em] text-orange-300/80">
                    Concept project · Fintech / Utilities · Multi-platform product
                  </span>
                </div>

                <h1 className="mt-5 font-['Rajdhani'] text-[clamp(2.15rem,4.5vw,3.8rem)] font-bold leading-[0.9] tracking-[-0.04em] text-slate-50">
                  PakPower — Electricity Top-up &amp; Management Platform
                </h1>
                <p className="mt-5 max-w-3xl font-['Rajdhani'] text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-[1.1] text-slate-300">
                  One connected experience for electricity top-ups, meter
                  monitoring, and multi-property management.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <ComponentButton href="#platforms">
                    View the Three Surfaces
                  </ComponentButton>
                  <ComponentButton href="#system" variant="outline">
                    Review the Handoff
                  </ComponentButton>
                </div>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-white/[0.08] lg:pl-9">
                <div className="border-t border-white/[0.08] pt-5">
                  <p className="font-['Space_Mono'] text-[9px] uppercase tracking-[0.22em] text-slate-500">
                    Project record
                  </p>
                  <dl className="mt-5 space-y-4">
                    <MetaItem label="Project" value="PakPower" />
                    <MetaItem label="Type" value="Unofficial product concept" />
                    <MetaItem label="Role" value="UI/UX Designer" />
                    <MetaItem label="Tool" value="Figma" />
                    <MetaItem
                      label="Platforms"
                      value="Mobile app, web dashboard, responsive website"
                    />
                    <MetaItem label="Market context" value="Pakistan" />
                  </dl>
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-8 border-t border-white/[0.08] pt-8 md:grid-cols-3 md:gap-10">
              {summary.map((item) => (
                <Reveal key={item.label}>
                  <div>
                    <p className="font-['Space_Mono'] text-[9px] uppercase tracking-[0.22em] text-orange-300/80">
                      {item.label}
                    </p>
                    <p className="mt-3 font-sans text-[13px] leading-relaxed text-slate-300">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={100} className="mt-12">
              <SharpFrame
                src={assets.hero}
                alt="Combined PakPower mockup showing the mobile app, web dashboard, and responsive website"
                width={1672}
                height={941}
                sizes="(max-width: 768px) 100vw, 1180px"
              />
            </Reveal>
          </Container>
        </section>

        <SectionHeading
          id="brief"
          index="01"
          label="Brief"
          title="Making electricity management feel more connected."
          intro={
            <p>
              PakPower explores how people could purchase prepaid electricity
              credit, monitor meters, and manage multiple properties through one
              connected digital service.
            </p>
          }
        >
          <Reveal className="mt-7 max-w-3xl">
            <p className="font-sans text-[15px] leading-relaxed text-slate-400">
              The concept brings meter selection, top-ups, payment summaries,
              receipts, consumption views, and low-credit alerts into a more
              understandable experience. It also considers people supporting
              family members remotely and businesses or property managers
              handling multiple meters.
            </p>
          </Reveal>
        </SectionHeading>

        <SectionHeading
          id="platforms"
          index="02"
          label="Three Connected Experiences"
          title="Three surfaces, one product direction."
          intro={
            <p>
              The mobile app, web dashboard, and marketing website each support
              a different job while sharing one visual and interaction language.
            </p>
          }
          background="linear-gradient(180deg, #080d1a 0%, #0a1020 100%)"
        >
          <div className="mt-12 space-y-16 md:space-y-20">
            {platformGroups.map((group) => (
              <section key={group.id} id={group.id} className="scroll-mt-20">
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-5">
                    <Reveal>
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center border border-orange-400/30 font-['Space_Mono'] text-[10px] text-orange-300">
                          {group.index}
                        </span>
                        <span className="font-['Space_Mono'] text-[9px] uppercase tracking-[0.22em] text-orange-300/80">
                          {group.label}
                        </span>
                      </div>
                      <h3 className="mt-5 font-['Rajdhani'] text-2xl font-bold leading-tight text-slate-100 md:text-[28px]">
                        {group.title}
                      </h3>
                      <p className="mt-4 font-sans text-[14px] leading-relaxed text-slate-400">
                        {group.body}
                      </p>
                      <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-5">
                        {group.highlights.map((item) => (
                          <li
                            key={item}
                            className="font-sans text-[13px] leading-relaxed text-slate-300"
                          >
                            <span className="mr-3 text-orange-400/70">—</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </Reveal>
                  </div>
                  <div className="lg:col-span-7">
                    <Reveal delay={80}>
                      <figure className="m-0">
                        <SharpFrame
                          src={group.image}
                          alt={group.alt}
                          width={group.width}
                          height={group.height}
                          sizes="(max-width: 1024px) 100vw, 680px"
                        />
                        <AssetCaption
                          label={group.label}
                          detail={group.caption}
                        />
                      </figure>
                    </Reveal>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </SectionHeading>

        <SectionHeading
          id="journey"
          index="03"
          label="Key User Journeys"
          title="From meter selection to a clear top-up outcome."
          intro={
            <p>
              The designed mobile journey moves from meter choice through
              payment review to a receipt and top-up code.
            </p>
          }
        >
          <Reveal className="mt-10">
            <figure className="m-0">
              <AssetPanel
                src={assets.mobile}
                alt="PakPower mobile top-up journey mockup"
                width={1448}
                height={1086}
                sizes="(max-width: 768px) 100vw, 1100px"
              />
              <AssetCaption
                label="Designed Mobile Journey"
                detail="The supplied mobile app mockup supports the top-up flow shown below."
              />
            </figure>
          </Reveal>

          <div className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden="true"
              className="absolute left-6 right-6 top-[17px] hidden h-px bg-white/10 lg:block"
            />
            {journeySteps.map((step) => (
              <Reveal key={step.number}>
                <div className="relative">
                  <span className="relative z-10 flex h-9 w-9 items-center justify-center border border-orange-400/40 bg-[#080d1a] font-['Space_Mono'] text-[10px] text-orange-300">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-['Rajdhani'] text-xl font-semibold text-slate-100">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-sans text-[13px] leading-relaxed text-slate-400">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-7 border-t border-white/[0.07] pt-4 font-sans text-[12px] leading-relaxed text-slate-500">
            Illustrative purchase flow. Payment provider connections, electricity
            vending, and live fulfilment are not established by this concept.
          </p>
        </SectionHeading>

        <SectionHeading
          id="architecture"
          index="04"
          label="Information Architecture"
          title="Three surfaces, one connected product direction."
          intro={
            <p>
              Each surface has a clear role: personal top-ups on mobile,
              multi-meter operations on the web, and clear product explanation
              on the marketing site.
            </p>
          }
          background="linear-gradient(180deg, #080d1a 0%, #0a1020 100%)"
        >
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {architectureGroups.map((group, groupIndex) => (
              <Reveal key={group.title} delay={groupIndex * 70}>
                <div className="h-full border border-white/[0.08] bg-white/[0.02] p-6">
                  <p className="font-['Space_Mono'] text-[9px] uppercase tracking-[0.22em] text-orange-300/80">
                    {String(groupIndex + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-['Rajdhani'] text-2xl font-semibold text-slate-100">
                    {group.title}
                  </h3>
                  <ul className="mt-5 space-y-3 border-t border-white/[0.08] pt-5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="font-sans text-[13px] leading-relaxed text-slate-400"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </SectionHeading>

        <SectionHeading
          id="system"
          index="05"
          label="Design System & Developer Handoff"
          title="A shared foundation across every interface."
          intro={
            <p>
              A reusable visual and component foundation supports consistency
              across the mobile app, web dashboard, and marketing website.
            </p>
          }
        >
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <Reveal>
              <figure className="m-0">
                <AssetPanel
                  src={assets.palette}
                  alt="PakPower color palette design-system board"
                  width={1221}
                  height={1821}
                  sizes="(max-width: 768px) 100vw, 380px"
                />
                <AssetCaption
                  label="Color Palette"
                  detail="Palette board from the PakPower handoff."
                />
              </figure>
            </Reveal>
            <Reveal delay={60}>
              <figure className="m-0">
                <AssetPanel
                  src={assets.typography}
                  alt="PakPower typography design-system board"
                  width={1253}
                  height={1739}
                  sizes="(max-width: 768px) 100vw, 380px"
                />
                <AssetCaption
                  label="Typography"
                  detail="Type scale and samples from the supplied board."
                />
              </figure>
            </Reveal>
            <Reveal delay={120}>
              <figure className="m-0">
                <AssetPanel
                  src={assets.radius}
                  alt="PakPower radius and elevation design-system board"
                  width={1253}
                  height={1349}
                  sizes="(max-width: 768px) 100vw, 380px"
                />
                <AssetCaption
                  label="Radius & Elevation"
                  detail="Shape and shadow examples from the supplied board."
                />
              </figure>
            </Reveal>
            <Reveal>
              <figure className="m-0">
                <AssetPanel
                  src={assets.spacing}
                  alt="PakPower spacing and layout design-system board"
                  width={1253}
                  height={1789}
                  sizes="(max-width: 768px) 100vw, 380px"
                />
                <AssetCaption
                  label="Spacing & Layout"
                  detail="Layout spacing guidance from the supplied board."
                />
              </figure>
            </Reveal>
            <Reveal delay={60} className="md:col-span-2 xl:col-span-2">
              <figure className="m-0">
                <AssetPanel
                  src={assets.components}
                  alt="PakPower reusable components and behavior design-system board"
                  width={1253}
                  height={2449}
                  sizes="(max-width: 768px) 100vw, 760px"
                />
                <AssetCaption
                  label="Components & Behavior"
                  detail="Reusable interface examples from the supplied board."
                />
              </figure>
            </Reveal>
          </div>

          <p className="mt-7 border-t border-white/[0.07] pt-4 font-sans text-[12px] leading-relaxed text-slate-500">
            The handoff documentation covers color, typography, spacing, radius,
            elevation, and reusable component behavior. It provides a foundation
            for implementation; it does not imply that a production-ready backend
            or complete token migration exists.
          </p>
        </SectionHeading>

        <SectionHeading
          id="outcome"
          index="06"
          label="Outcome & Reflection"
          title="A connected product concept, documented for handoff."
          background="linear-gradient(180deg, #0a1020 0%, #080d1a 100%)"
        >
          <div className="mt-9 grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="font-['Space_Mono'] text-[9px] uppercase tracking-[0.22em] text-orange-300/80">
                  Concept project · No usage data
                </p>
                <p className="mt-5 max-w-2xl font-['Rajdhani'] text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium leading-snug text-slate-200">
                  PakPower brings three related experiences into one product
                  direction: a consumer mobile app, a multi-meter management
                  dashboard, and a responsive marketing website.
                </p>
                <p className="mt-5 max-w-2xl font-sans text-[14px] leading-relaxed text-slate-400">
                  The design work covers account access, meter management,
                  top-up journeys, payment and fulfilment states, receipts,
                  consumption views, and reusable interface foundations.
                </p>
                <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-5">
                  {[
                    "A connected multi-platform product experience",
                    "A guided electricity top-up journey",
                    "Mobile and web experiences for different management needs",
                    "A documented visual system and component handoff",
                  ].map((item) => (
                    <li
                      key={item}
                      className="font-sans text-[13px] leading-relaxed text-slate-300"
                    >
                      <span className="mr-3 text-orange-400/70">—</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={80}>
                <div className="border border-white/[0.08] bg-white/[0.02] p-7">
                  <p className="font-['Space_Mono'] text-[9px] uppercase tracking-[0.22em] text-slate-500">
                    Reflection
                  </p>
                  <p className="mt-4 font-sans text-[13px] leading-relaxed text-slate-300">
                    Designing a utility product requires more than simplifying
                    screens. Payment trust, meter accuracy, fulfilment
                    reliability, privacy, and clear status communication all
                    influence the experience.
                  </p>
                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <p className="font-sans text-[13px] leading-relaxed text-slate-400">
                      The next step would be validating the integrations,
                      operational rules, and critical journeys with the relevant
                      service providers and users.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </SectionHeading>
      </main>

      <CaseStudyEndNav
        ariaLabel="End of PakPower case study"
        eyebrow="Continue exploring"
        title="Open the next work."
        actions={
          <>
            <ComponentButton href="#platforms">
              View the Three Surfaces
            </ComponentButton>
            <ComponentButton href="#system" variant="outline">
              Review the Handoff
            </ComponentButton>
          </>
        }
        previous={previous}
        next={next}
        index={index}
      />
    </>
  );
}
