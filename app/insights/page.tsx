import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Enterprise insights from TheDigifac on low-code engineering, practical AI, and digital transformation execution."
};

const insights = [
  {
    tag: "Low-Code Engineering",
    title: "Enterprise Low-Code Governance: 7 Controls That Preserve Speed",
    text: "Learn how governance models can accelerate, not slow down, enterprise low-code programs."
  },
  {
    tag: "AI in Operations",
    title: "From Copilot to Agent: Building AI Workflows That Execute",
    text: "A playbook for implementing agentic automation with decision transparency and business trust."
  },
  {
    tag: "Digital Transformation",
    title: "Modernizing Legacy Systems Without Business Disruption",
    text: "Architecture and rollout patterns that reduce risk while modernizing core enterprise systems."
  },
  {
    tag: "OutSystems",
    title: "How to Scale OutSystems Delivery Across Distributed Teams",
    text: "Delivery operating models, quality gates, and reusable components for consistent outcomes."
  },
  {
    tag: "Microsoft Ecosystem",
    title: "Power Platform vs OutSystems: When to Use Which for Enterprise Apps",
    text: "A practical decision framework for platform leaders balancing speed, complexity, and governance."
  },
  {
    tag: "Transformation Strategy",
    title: "Why Most Transformation Programs Stall and How to Avoid It",
    text: "Execution anti-patterns and measurable tactics to maintain momentum from pilot to scale."
  }
];

export default function InsightsPage() {
  return (
    <>
      <PageHero
        kicker="Insights"
        title="Practical perspectives for digital leaders."
        description="SEO-focused articles on low-code execution, AI adoption, and enterprise transformation strategies that deliver measurable outcomes."
      />

      <section className="section">
        <div className="container-shell grid grid-cols-1 gap-4 md:grid-cols-2">
          {insights.map((item, index) => (
            <Reveal key={item.title} className={`${index === 0 || index === 5 ? "md:col-span-2" : ""}`}>
              <article className="grid content-start gap-2 rounded-mdx border border-line bg-bg p-5">
                <span className="blog-tag mb-1 w-fit uppercase tracking-[0.05em]">{item.tag}</span>
                <h2 className="mb-1 text-[clamp(1.24rem,1.85vw,1.62rem)] leading-[1.16]">{item.title}</h2>
                <p className="text-[0.95rem] leading-[1.55]">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
