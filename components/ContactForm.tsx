"use client";

import { FormEvent, useState } from "react";

type FormData = {
  name: string;
  email: string;
  company: string;
  industry: string;
  services: string;
  message: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  company: "",
  industry: "",
  services: "",
  message: ""
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="rounded-mdx border border-line bg-bg p-6 shadow-soft">
      <h2>Lead Capture Form</h2>
      <form onSubmit={onSubmit} className="mt-4">
        <label htmlFor="name" className="mb-1 block text-sm font-semibold text-[#f0f0f0]">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={formData.name}
          onChange={(event) => setFormData({ ...formData, name: event.target.value })}
          className="mb-3 w-full rounded-xl border border-[#3a3a3a] bg-bg px-3 py-2 text-ink"
        />

        <label htmlFor="email" className="mb-1 block text-sm font-semibold text-[#f0f0f0]">
          Work Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={(event) => setFormData({ ...formData, email: event.target.value })}
          className="mb-3 w-full rounded-xl border border-[#3a3a3a] bg-bg px-3 py-2 text-ink"
        />

        <label htmlFor="company" className="mb-1 block text-sm font-semibold text-[#f0f0f0]">
          Company
        </label>
        <input
          id="company"
          name="company"
          type="text"
          required
          value={formData.company}
          onChange={(event) => setFormData({ ...formData, company: event.target.value })}
          className="mb-3 w-full rounded-xl border border-[#3a3a3a] bg-bg px-3 py-2 text-ink"
        />

        <label htmlFor="industry" className="mb-1 block text-sm font-semibold text-[#f0f0f0]">
          Industry
        </label>
        <select
          id="industry"
          name="industry"
          required
          value={formData.industry}
          onChange={(event) => setFormData({ ...formData, industry: event.target.value })}
          className="mb-3 w-full rounded-xl border border-[#3a3a3a] bg-bg px-3 py-2 text-ink"
        >
          <option value="">Select industry</option>
          <option>Financial Services</option>
          <option>Manufacturing</option>
          <option>Supply Chain</option>
          <option>Healthcare</option>
          <option>Retail</option>
          <option>Energy</option>
        </select>

        <label htmlFor="services" className="mb-1 block text-sm font-semibold text-[#f0f0f0]">
          Service of Interest
        </label>
        <select
          id="services"
          name="services"
          required
          value={formData.services}
          onChange={(event) => setFormData({ ...formData, services: event.target.value })}
          className="mb-3 w-full rounded-xl border border-[#3a3a3a] bg-bg px-3 py-2 text-ink"
        >
          <option value="">Select service</option>
          <option>Low-Code Engineering</option>
          <option>Digital Transformation</option>
          <option>AI-Augmented Development</option>
          <option>Data and Analytics</option>
          <option>Technology Consulting</option>
          <option>Team Extension</option>
        </select>

        <label htmlFor="message" className="mb-1 block text-sm font-semibold text-[#f0f0f0]">
          Project Brief
        </label>
        <textarea
          id="message"
          name="message"
          required
          placeholder="Describe goals, current challenges, and timeline."
          value={formData.message}
          onChange={(event) => setFormData({ ...formData, message: event.target.value })}
          className="mb-3 min-h-[125px] w-full resize-y rounded-xl border border-[#3a3a3a] bg-bg px-3 py-2 text-ink"
        />

        <button type="submit" className="btn btn-primary">
          Request Consultation
        </button>
      </form>
      <p className="mt-3 text-sm text-[#bfbfbf]">
        By submitting, you agree to be contacted by TheDigifac regarding your request.
      </p>
      {submitted ? <p className="mt-2 text-sm text-ink">Request captured. Hook this to your backend endpoint.</p> : null}
    </div>
  );
}
