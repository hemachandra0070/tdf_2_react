import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about TheDigifac, our mission, values, and engineering-led philosophy for low-code and AI transformation."
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About TheDigifac"
        title="Engineering rigor for modern enterprise transformation."
        description="We help enterprise teams modernize faster with low-code, practical AI, and delivery governance designed for scale."
      />

      <section className="section">
        <div className="container-shell">
          <div className="site-grid-2">
            <Reveal>
              <article className="card">
                <h2>Who We Are</h2>
                <p>
                  TheDigifac is an engineering-led transformation partner. We combine OutSystems and Microsoft ecosystem
                  expertise with strong architecture and execution discipline.
                </p>
              </article>
            </Reveal>
            <Reveal>
              <article className="card">
                <h2>How We Work</h2>
                <p>
                  Fast by default. Structured by design. Every program is shaped around measurable business outcomes and
                  sustainable operating models.
                </p>
              </article>
            </Reveal>
          </div>
          <Reveal className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {["Weeks, not months", "Engineering-led", "Outcome-first"].map((title, index) => (
              <div key={title} className="rounded-[14px] border border-line bg-bg p-4">
                <strong className="block text-[1.4rem] leading-tight text-ink">{title}</strong>
                <p className="mt-1">
                  {[
                    "for first production releases",
                    "governance across delivery lifecycle",
                    "transformation with quantified value"
                  ][index]}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-compact">
        <div className="container-shell site-grid-2">
          <Reveal>
            <article className="card">
              <h2>Company Overview</h2>
              <p>
                We partner with enterprise technology and business leaders to convert strategic intent into shipped digital
                capability.
              </p>
            </article>
          </Reveal>
          <Reveal>
            <article className="card">
              <h2>Mission</h2>
              <p>
                Help enterprises build and modernize faster through engineering-led low-code and practical AI that delivers
                measurable impact.
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section bg-bg text-ink">
        <div className="container-shell">
          <SectionHeading kicker="Our Values" title="How we lead every engagement." />
          <div className="site-grid-3">
            {[
              ["Quality", "We deliver durable solutions with strong engineering standards and accountability."],
              ["Trust", "We build transparent relationships through integrity, clarity, and reliable execution."],
              ["Learning", "We stay ahead by continuously evolving our methods, tools, and expertise."],
              ["Value Creation", "Every initiative is tied to outcomes that matter for business performance."],
              ["Respect", "We foster inclusive collaboration and deep respect for client context and teams."]
            ].map(([title, text]) => (
              <Reveal key={title}>
                <article className="card">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
