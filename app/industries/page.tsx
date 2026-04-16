import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industry solutions from TheDigifac across financial services, manufacturing, supply chain, healthcare, retail, and energy."
};

const industries = [
  {
    title: "Financial Services",
    challenges: "Slow product launches, fragmented workflows, high compliance pressure.",
    approach: "API-first low-code modernization with governance and audit trails.",
    solutions: "Lending lifecycle platforms, KYC orchestration, service portals.",
    ai: "Intelligent document handling, risk triage, compliance assistants."
  },
  {
    title: "Manufacturing",
    challenges: "Disconnected plants, maintenance inefficiency, poor visibility.",
    approach: "Operational control towers and real-time workflow automation.",
    solutions: "Production dashboards, maintenance orchestration, service parts apps.",
    ai: "Predictive alerts, quality anomaly detection, technician copilots."
  },
  {
    title: "Supply Chain",
    challenges: "Inventory blind spots, delay handling, partner coordination gaps.",
    approach: "End-to-end event orchestration with exception-driven flows.",
    solutions: "Order visibility hubs, supplier collaboration portals, logistics workflows.",
    ai: "Delay prediction, route recommendations, automated exception decisions."
  },
  {
    title: "Healthcare",
    challenges: "Legacy systems, data silos, capacity pressure, strict privacy requirements.",
    approach: "Secure composable architecture with role-based governance.",
    solutions: "Referral management, care coordination platforms, patient communications.",
    ai: "Triage support, workflow prioritization, automated patient follow-up."
  },
  {
    title: "Retail",
    challenges: "Channel fragmentation, inconsistent fulfillment, margin pressure.",
    approach: "Unified commerce workflows and intelligent operations stack.",
    solutions: "Order management, store operations apps, return automation.",
    ai: "Demand forecasting, personalized offers, inventory optimization."
  },
  {
    title: "Energy",
    challenges: "Asset complexity, field risk, compliance-heavy operations.",
    approach: "Digital field workflows with resilient architecture and audit readiness.",
    solutions: "Asset lifecycle apps, inspection workflows, permit-to-work automation.",
    ai: "Predictive maintenance, incident intelligence, safety decision support."
  }
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        kicker="Industries"
        title="Domain-aware transformation for complex enterprise contexts."
        description="We combine cross-industry platforms with sector-specific expertise to deliver outcomes where speed and governance both matter."
      />

      <section className="section">
        <div className="container-shell site-grid-2">
          {industries.map((industry) => (
            <Reveal key={industry.title}>
              <article className="card">
                <h2>{industry.title}</h2>
                <p>
                  <strong className="text-ink">Challenges:</strong> {industry.challenges}
                </p>
                <p className="mt-2">
                  <strong className="text-ink">Approach:</strong> {industry.approach}
                </p>
                <p className="mt-2">
                  <strong className="text-ink">Solutions:</strong> {industry.solutions}
                </p>
                <p className="mt-2">
                  <strong className="text-ink">AI use cases:</strong> {industry.ai}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
