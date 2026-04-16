import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build your career with TheDigifac across leadership, early talent, and experienced professional tracks."
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        kicker="Careers"
        title="Build the future of enterprise transformation with us."
        description="We are building teams that blend engineering excellence, low-code innovation, and practical AI execution."
      />

      <section className="section">
        <div className="container-shell grid gap-4">
          <Reveal>
            <article className="card">
              <h2>Leaders</h2>
              <p>
                For transformation leaders who can drive complex programs, shape strategy, and mentor high-performance teams.
              </p>
              <ul className="feature-list">
                <li>Practice leads for low-code and AI</li>
                <li>Enterprise architecture and delivery directors</li>
                <li>Client partner and transformation leadership roles</li>
              </ul>
            </article>
          </Reveal>

          <Reveal>
            <article className="card">
              <h2>New Talent</h2>
              <p>
                For graduates and early-career professionals ready to accelerate with modern engineering practices and platform depth.
              </p>
              <ul className="feature-list">
                <li>Structured onboarding and mentorship</li>
                <li>Hands-on projects with enterprise clients</li>
                <li>Learning pathways in OutSystems, AI, and cloud</li>
              </ul>
            </article>
          </Reveal>

          <Reveal>
            <article className="card">
              <h2>Experienced Professionals</h2>
              <p>
                For engineers, analysts, and consultants who want to solve meaningful enterprise challenges at scale.
              </p>
              <ul className="feature-list">
                <li>Low-code and full-stack engineers</li>
                <li>AI specialists and data professionals</li>
                <li>Business analysts and digital consultants</li>
              </ul>
            </article>
          </Reveal>

          <Reveal>
            <article className="card">
              <h3>Apply</h3>
              <p>
                Share your profile at <a href="mailto:careers@thedigifac.com" className="underline">careers@thedigifac.com</a>
              </p>
            </article>
          </Reveal>
        </div>
      </section>
    </>
  );
}
