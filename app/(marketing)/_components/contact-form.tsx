"use client";

import { useState, type FormEvent } from "react";

// Same behaviour as the original page: the enquiry is prepared as a text file
// and nothing is sent. Wiring it to the enquiries table is a separate change.
export function ContactForm() {
  const [status, setStatus] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const message = `NEXORA PROJECT ENQUIRY\nName: ${data.name}\nEmail: ${data.email}\nBusiness: ${data.business || "—"}\nCountry: ${data.country || "—"}\nService: ${data.service}\nBudget: ${data.budget}\nTimeline: ${data.timeline || "—"}\nProject: ${data.description}`;
    const url = URL.createObjectURL(new Blob([message], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "nexora-project-enquiry.txt";
    a.click();
    // Revoke later: revoking right after click() can cancel the download in Safari/Firefox.
    setTimeout(() => URL.revokeObjectURL(url), 0);
    setStatus("Your enquiry has been prepared as a text file. This demo does not submit it to Nexora.");
  }

  return (
    <form className="contact-form reveal" id="projectForm" onSubmit={onSubmit}>
      <div className="eyebrow" style={{ marginBottom: 20 }}>
        PROJECT ENQUIRY / 01—03
      </div>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">YOUR NAME *</label>
          <input id="name" name="name" required placeholder="Your full name" />
        </div>
        <div className="field">
          <label htmlFor="email">EMAIL ADDRESS *</label>
          <input id="email" name="email" type="email" required placeholder="you@example.com" />
        </div>
        <div className="field">
          <label htmlFor="business">BUSINESS / ORGANISATION</label>
          <input id="business" name="business" placeholder="Optional" />
        </div>
        <div className="field">
          <label htmlFor="country">COUNTRY</label>
          <input id="country" name="country" placeholder="Your country" />
        </div>
        <div className="field">
          <label htmlFor="service">SERVICE REQUIRED *</label>
          <select id="service" name="service" required defaultValue="">
            <option value="">Choose a service</option>
            <option>Website Development</option>
            <option>Web Application Development</option>
            <option>UI/UX Design</option>
            <option>E-commerce Development</option>
            <option>Not sure yet</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="budget">ESTIMATED BUDGET</label>
          <select id="budget" name="budget" defaultValue="Not decided">
            <option>Not decided</option>
            <option>Under $100</option>
            <option>$100–$300</option>
            <option>$300–$600</option>
            <option>$600+</option>
          </select>
        </div>
        <div className="field full">
          <label htmlFor="description">TELL US ABOUT YOUR IDEA *</label>
          <textarea id="description" name="description" required placeholder="What would you like to create? What should it help people do?" />
        </div>
        <div className="field full">
          <label htmlFor="timeline">DESIRED TIMELINE</label>
          <input id="timeline" name="timeline" placeholder="e.g. Flexible / within 2 months" />
        </div>
        <div className="field full">
          <label style={{ display: "flex", alignItems: "flex-start", gap: 9, fontWeight: 500 }}>
            <input type="checkbox" required style={{ width: "auto", marginTop: 3 }} /> I agree that Nexora may contact me about this enquiry.
          </label>
        </div>
        <div className="full">
          <button className="btn" type="submit">
            Prepare my enquiry ↗
          </button>
          <p className="form-note">
            Demo form: this standalone page does not send or store submissions. Connect a secure form backend and email service before
            publishing it for real enquiries.
          </p>
          <div className="form-status" id="formStatus" aria-live="polite">
            {status}
          </div>
        </div>
      </div>
    </form>
  );
}
