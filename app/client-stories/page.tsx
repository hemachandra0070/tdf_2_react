import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Client Stories",
  description:
    "Explore enterprise client stories from TheDigifac with measurable transformation outcomes in speed, cost, and efficiency."
};

const stories = [
  {
    overview: "Tier-1 global bank with operations in 22 countries.",
    problem:
      "Loan onboarding took 28 days with fragmented legacy systems and manual compliance checks.",
    solution:
      "Built a unified loan onboarding platform on OutSystems with AI-assisted document and risk triage integrated into Microsoft data services.",
    impact: [
      ["58%", "faster onboarding"],
      ["35%", "lower processing cost"],
      ["2.1x", "higher throughput"]
    ]
  },
  {
    overview: "Global manufacturer operating 60+ plants and distribution hubs.",
    problem:
      "Service issue escalations relied on email chains and disconnected data sources.",
    solution:
      "Delivered an intelligent operations control tower with agent-driven escalation routing and real-time KPI visibility.",
    impact: [
      ["31%", "lower escalation cost"],
      ["44%", "faster response time"],
      ["27%", "fewer SLA breaches"]
    ]
  },
  {
    overview: "Regional healthcare network managing multi-site outpatient and specialty services.",
    problem:
      "Referral and care coordination workflows were manual, creating delays and poor patient communication.",
    solution:
      "Implemented a secure referral orchestration platform with AI-based prioritization and role-based governance.",
    impact: [
      ["49%", "faster referral processing"],
      ["23%", "capacity gain"],
      ["18%", "higher satisfaction"]
    ]
  }
];

export default function ClientStoriesPage() {
  return (
    <>
      <PageHero
        kicker="Client Stories"
        title="Transformation stories with real business impact."
        description="TheDigifac programs are measured against outcomes that matter: speed, cost efficiency, and operational resilience."
      />

      <section className="section">
        <div className="container-shell grid gap-4">
          {stories.map((story) => (
            <Reveal key={story.overview}>
              <article className="grid gap-4 rounded-mdx border border-line bg-bg p-4 md:grid-cols-[0.9fr_1.1fr]">
                <div className="card">
                  <h3>Client Overview</h3>
                  <p>{story.overview}</p>
                  <h3 className="mt-4">Problem</h3>
                  <p>{story.problem}</p>
                </div>
                <div className="card">
                  <h3>Solution</h3>
                  <p>{story.solution}</p>
                  <h3 className="mt-4">Impact</h3>
                  <div className="mt-2 grid grid-cols-1 gap-3 md:grid-cols-3">
                    {story.impact.map(([value, text]) => (
                      <div key={value} className="rounded-[14px] border border-line bg-bg p-3">
                        <strong className="mb-1 block text-xl text-ink">{value}</strong>
                        <p>{text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
