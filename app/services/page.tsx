import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore TheDigifac services: low-code engineering, digital transformation, AI-augmented development, data analytics, technology consulting, and team extension."
};

const services = [
  {
    title: "Low-Code Engineering (OutSystems)",
    what: "End-to-end enterprise application delivery on OutSystems, engineered for performance, maintainability, and scale.",
    value: "Launch business-critical applications in weeks with governance-ready architecture.",
    list: ["Reference architectures and reusable accelerators", "DevSecOps pipelines and quality gates", "Enterprise integrations and API design"]
  },
  {
    title: "Digital Transformation",
    what: "Process, platform, and experience modernization across customer and operational journeys.",
    value: "Reduce friction, increase agility, and improve service quality across business functions.",
    list: ["Current-state assessment and target operating model", "Legacy modernization roadmaps", "Transformation PMO and value tracking"]
  },
  {
    title: "AI-Augmented Development",
    what: "AI-enabled engineering workflows, agentic automation, and intelligent decisioning built into core applications.",
    value: "Increase development throughput while improving quality and consistency.",
    list: ["AI copilots for delivery teams", "Domain-specific AI agents and guardrails", "Model governance and observability"]
  },
  {
    title: "Data and Analytics",
    what: "Unified data architecture, dashboards, and operational intelligence for decision speed.",
    value: "Make faster, evidence-backed decisions with trusted real-time data.",
    list: ["Data integration and platform architecture", "Executive and operational dashboards", "Advanced analytics enablement"]
  },
  {
    title: "Technology Consulting",
    what: "Strategic advisory for architecture, cloud, integration, and technology investment decisions.",
    value: "Align technology choices with growth strategy and execution realities.",
    list: ["Architecture and platform strategy", "Governance and risk frameworks", "Roadmap design and prioritization"]
  },
  {
    title: "Team Extension",
    what: "Embedded architects, engineers, AI specialists, and delivery leads to augment internal teams.",
    value: "Scale your transformation capacity quickly without compromising delivery standards.",
    list: ["Squad-based engagement models", "Capability transfer and upskilling", "Hybrid onsite and remote delivery"]
  }
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title="Capability depth with enterprise execution discipline."
        description="Every TheDigifac engagement combines business outcomes, architecture rigor, and delivery acceleration. We help enterprises move from intent to implementation faster."
      />

      <section className="section">
        <div className="container-shell site-grid-2">
          {services.map((service) => (
            <Reveal key={service.title}>
              <article className="card">
                <h2>{service.title}</h2>
                <p>
                  <strong className="text-ink">What it is:</strong> {service.what}
                </p>
                <p className="mt-2">
                  <strong className="text-ink">Business value:</strong> {service.value}
                </p>
                <ul className="feature-list">
                  {service.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section bg-bg text-ink">
        <div className="container-shell">
          <Reveal>
            <div className="grid gap-6 rounded-lgx border border-line bg-bg p-12 md:grid-cols-[1.2fr_auto] md:items-center">
              <div>
                <h2>Need a transformation partner that can execute?</h2>
                <p>
                  Share your priorities and we will propose a delivery blueprint in a focused consultation.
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
