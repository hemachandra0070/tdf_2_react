import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="container-shell grid items-center gap-12 py-[3.9rem] pb-[3.1rem] lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="kicker">Speed + Scale + Governance</p>
            <h1 className="text-[clamp(2.45rem,5.4vw,4.5rem)]">Build it fast.<br />Build it right.</h1>
            <p className="mt-5 max-w-[52ch]">
              TheDigifac helps global enterprises launch digital capabilities in weeks, modernize legacy platforms with
              low-code + AI, and build governed ecosystems on OutSystems and Microsoft technologies.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="btn btn-primary" href="/contact#book">
                Book a Consultation
              </Link>
            </div>
          </Reveal>

          <Reveal>
            <div className="relative grid min-h-[320px] place-items-center overflow-hidden rounded-lgx border border-[#2c2c2c] bg-[#050505]">
              <span className="absolute left-[12%] top-[15%] h-40 w-40 rounded-full border border-white/15" />
              <span className="absolute bottom-[8%] right-[8%] h-[220px] w-[220px] rounded-full border border-white/15" />
              <div className="w-[84%] rounded-[18px] border border-[#2f2f2f] bg-bg p-5">
                <div className="mb-3 grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-[#2f2f2f] bg-[#101010] p-3 text-center text-xs font-semibold text-[#e4e4e4]">
                    Legacy Core
                  </div>
                  <div className="rounded-xl border border-ink bg-ink p-3 text-center text-xs font-semibold text-bg">
                    Low-Code Apps
                  </div>
                </div>
                <div className="mb-3 grid grid-cols-3 gap-2">
                  <div className="rounded-xl border border-[#2f2f2f] bg-[#101010] p-3 text-center text-xs font-semibold text-[#e4e4e4]">
                    AI Agents
                  </div>
                  <div className="rounded-xl border border-[#2f2f2f] bg-[#101010] p-3 text-center text-xs font-semibold text-[#e4e4e4]">
                    Workflow Engine
                  </div>
                  <div className="rounded-xl border border-[#2f2f2f] bg-[#101010] p-3 text-center text-xs font-semibold text-[#e4e4e4]">
                    Governance
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  <div className="rounded-xl border border-ink bg-ink p-3 text-center text-xs font-semibold text-bg">
                    Business Outcomes
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-compact">
        <div className="container-shell">
          <Reveal>
            <div className="rounded-mdx border border-line bg-bg p-6 shadow-soft">
              <div className="mb-4 flex flex-wrap gap-3" aria-label="Client logos">
                {["Global Bank Group", "Fortune Manufacturing Co.", "Apex Health Networks", "Nova Retail International", "Vertex Energy Systems"].map((name) => (
                  <span key={name} className="rounded-[10px] border border-line bg-bg px-4 py-2 text-xs font-semibold text-[#e0e0e0]">
                    {name}
                  </span>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
                {[{ n: "3x", t: "faster solution delivery" }, { n: "42%", t: "average process efficiency gain" }, { n: "60%", t: "reduction in backlog cycle time" }, { n: "99.95%", t: "uptime across managed solutions" }].map((item) => (
                  <div key={item.n} className="rounded-[14px] border border-line bg-bg p-4">
                    <strong className="mb-1 block text-xl text-ink">{item.n}</strong>
                    <p>{item.t}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeading kicker="Value Proposition" title="Built for outcomes, engineered for enterprise complexity." />
          <div className="site-grid-4">
            {[{ id: "01", title: "Speed to Market", text: "Accelerate delivery from months to weeks with composable low-code architectures and reusable accelerators." }, { id: "02", title: "Enterprise Engineering", text: "Apply rigorous architecture, DevSecOps, and governance to every low-code and AI implementation." }, { id: "03", title: "AI-Powered Automation", text: "Deploy practical AI that streamlines high-volume workflows, decisions, and human-in-the-loop operations." }, { id: "04", title: "Scalable Systems", text: "Design resilient platforms that integrate Microsoft ecosystems, data layers, and enterprise business services." }].map((item) => (
              <Reveal key={item.id}>
                <article className="card">
                  <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl border border-line bg-bg font-extrabold text-ink">{item.id}</div>
                  <h3>{item.title}</h3>
                  <p className="mt-2">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeading kicker="Services Overview" title="From strategic design to scalable execution." />
          <div className="site-grid-3">
            {["Low-Code Engineering", "Digital Transformation", "AI-Augmented Development", "Data and Intelligence", "Technology Consulting"].map((title, index) => (
              <Reveal key={title}>
                <article className="card">
                  <h3>{title}</h3>
                  <p className="mt-2">
                    {[
                      "Build secure enterprise applications rapidly on OutSystems with clean architecture and repeatable patterns.",
                      "Re-architect critical journeys and operating models to improve customer and workforce productivity.",
                      "Blend AI copilots, agents, and coding accelerators to improve quality, velocity, and engineering throughput.",
                      "Connect data across silos and activate analytics for real-time operational and executive decision-making.",
                      "Navigate architecture modernization, platform choices, and governance frameworks with confidence."
                    ][index]}
                  </p>
                  <Link className="mt-4 inline-flex text-sm font-semibold underline decoration-1 underline-offset-4" href="/services">
                    Learn More -&gt;
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-bg text-ink">
        <div className="container-shell">
          <SectionHeading kicker="Industries" title="Industry-specific transformation with measurable impact." />
          <div className="site-grid-3">
            {[
              ["Financial Services", "Reduce loan and compliance cycle times while strengthening governance and auditability."],
              ["Manufacturing", "Digitize operations, predictive maintenance, and production workflows to improve throughput."],
              ["Supply Chain", "Enable real-time orchestration and exception management across global logistics networks."],
              ["Healthcare", "Improve care coordination, patient experience, and data transparency with secure automation."],
              ["Retail", "Connect commerce, inventory, and fulfillment to create faster, insight-led customer experiences."],
              ["Energy", "Modernize field operations and asset lifecycle workflows for safer, more efficient performance."]
            ].map(([title, text]) => (
              <Reveal key={title}>
                <article className="card">
                  <h3>{title}</h3>
                  <p className="mt-2">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeading
            kicker="AI Differentiation"
            title="AI that does not just assist. It executes."
            description="We implement AI agents, intelligent workflows, and decision automation in mission-critical enterprise processes."
          />
          <div className="site-grid-3">
            {["Autonomous AI Agents", "Intelligent Workflows", "Decision Automation"].map((title, index) => (
              <Reveal key={title}>
                <article className="card">
                  <h3>{title}</h3>
                  <p className="mt-2">
                    {[
                      "Specialized agents execute repeatable tasks across service operations, compliance, and support workflows.",
                      "Context-aware orchestration routes work dynamically, reducing manual dependencies and process latency.",
                      "Codified rules + AI recommendations accelerate high-volume decisions with governance and explainability."
                    ][index]}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeading kicker="Approach" title="Discover. Design. Build. Scale." />
          <div className="site-grid-4">
            {["Discover", "Design", "Build", "Scale"].map((step, index) => (
              <Reveal key={step}>
                <article className="card relative pl-14">
                  <span className="absolute left-6 top-6 grid h-9 w-9 place-items-center rounded-lg bg-bg font-bold text-ink">{index + 1}</span>
                  <h3>{step}</h3>
                  <p className="mt-2">
                    {[
                      "Map business priorities, technical debt, and value opportunities.",
                      "Define target architecture, experience flows, and governance standards.",
                      "Deliver fast with low-code + AI engineering squads and secure pipelines.",
                      "Expand platform adoption with reusable components and operating playbooks."
                    ][index]}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-bg text-ink">
        <div className="container-shell">
          <SectionHeading kicker="Testimonials" title="Trusted by enterprise transformation leaders." />
          <div className="site-grid-3">
            {[
              [
                "TheDigifac brought engineering discipline to our low-code program and helped us launch faster than any previous digital initiative.",
                "Chief Digital Officer, Global Banking Group"
              ],
              [
                "Their teams translated AI ambition into operational impact, with clear governance and measurable gains from quarter one.",
                "VP Operations, Enterprise Manufacturer"
              ],
              [
                "We saw immediate backlog reduction and better cross-functional delivery confidence with TheDigifac as our transformation partner.",
                "CIO, Regional Healthcare Network"
              ]
            ].map(([quote, author]) => (
              <Reveal key={author}>
                <article className="card relative">
                  <span className="absolute right-2 top-0 text-[3.1rem] font-bold leading-none text-[#7a7a7a]">&ldquo;</span>
                  <p>{quote}</p>
                  <p className="mt-3 text-ink">
                    <strong>{author}</strong>
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <SectionHeading kicker="Insights" title="Practical thinking for enterprise builders." />
          <div className="site-grid-3">
            {[
              ["Low-Code", "How to Move from Pilot to Enterprise Low-Code at Scale", "Five governance and architecture decisions that prevent low-code sprawl."],
              ["AI Transformation", "Designing AI Agents for Regulated Operations", "How to deploy autonomous workflows with controls, traceability, and business trust."],
              ["Digital Ecosystems", "Modernization without Disruption: A Playbook for Legacy Platforms", "Incremental modernization patterns that deliver value while reducing migration risk."]
            ].map(([tag, title, text]) => (
              <Reveal key={title}>
                <article className="card">
                  <span className="blog-tag">{tag}</span>
                  <h3>{title}</h3>
                  <p className="mt-2">{text}</p>
                  <Link className="mt-4 inline-flex text-sm font-semibold underline decoration-1 underline-offset-4" href="/insights">
                    Read Insight -&gt;
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-shell">
          <Reveal>
            <div className="grid gap-6 rounded-lgx border border-line bg-bg p-12 md:grid-cols-[1.2fr_auto] md:items-center">
              <div>
                <h2>Let us build what is next.</h2>
                <p>
                  Bring your roadmap. We will bring engineering rigor, low-code velocity, and practical AI execution.
                </p>
              </div>
              <Link className="btn btn-ghost border-ink text-ink" href="/contact#book">
                Book a Consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
