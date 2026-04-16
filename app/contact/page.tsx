import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a consultation with TheDigifac for low-code, AI, and digital transformation initiatives."
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Book your enterprise transformation consultation."
        description="Tell us your strategic priorities, timeline, and constraints. Our team will respond with a focused next-step plan."
        id="book"
      />

      <section className="section">
        <div className="container-shell grid grid-cols-1 gap-4 md:grid-cols-2">
          <Reveal>
            <ContactForm />
          </Reveal>

          <Reveal>
            <div>
              <article className="card mb-4">
                <h3>Consultation Booking</h3>
                <p>
                  Typical first session: 45 minutes with a transformation architect and delivery lead.
                </p>
                <ul className="feature-list">
                  <li>Current-state understanding</li>
                  <li>Opportunity and risk mapping</li>
                  <li>Recommended next-step plan</li>
                </ul>
              </article>

              <article className="card mb-4">
                <h3>Direct Contact</h3>
                <p>
                  Email: <a className="underline" href="mailto:hello@thedigifac.com">hello@thedigifac.com</a>
                </p>
                <p className="mt-2">
                  LinkedIn:{" "}
                  <a className="underline" href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                    TheDigifac on LinkedIn
                  </a>
                </p>
              </article>

              <article className="rounded-mdx border border-line bg-bg p-6">
                <span className="mb-3 inline-block rounded-lg border border-[#4a4a4a] px-3 py-1 text-xs text-[#e0e0e0]">
                  Chatbot Placeholder
                </span>
                <h3>Virtual Assistant</h3>
                <p>
                  Future-ready conversational assistant placeholder for FAQs, qualification, and meeting routing.
                </p>
              </article>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
