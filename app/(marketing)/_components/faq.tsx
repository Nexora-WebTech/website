"use client";

import { useState } from "react";

const items: [string, string][] = [
  ["What services does Nexora offer?", "Nexora's four proposed core services are website development, web application development, UI/UX design and e-commerce development."],
  ["How do I start a project?", "Send a project enquiry with a short description of your idea, what you need and any useful reference links. The next step is to discuss the scope and whether the project is a good fit."],
  ["How are project prices calculated?", "Pricing depends on the service, number of pages or screens, features, integrations, content needs and overall complexity. The figures on this page are starting examples, not final quotations."],
  ["How long does a project take?", "Timing depends on the project scope and how quickly content, feedback and approvals are provided. A delivery estimate is agreed after the requirements are understood."],
  ["Can I request custom features?", "Yes. Describe the feature in your enquiry. Nexora can review the requirements and confirm feasibility, cost and timing before work begins."],
  ["Do you provide hosting and domain registration?", "Hosting and domain arrangements are not assumed to be included. They can be discussed and listed separately in the project proposal where available."],
  ["What happens after launch?", "Any post-launch support or maintenance will be described in the project agreement. Additional support should not be assumed unless it has been agreed."],
  ["Can Nexora work with international clients?", "The enquiry form accepts projects from different countries. Communication, payment arrangements and project availability should be confirmed during the initial discussion."],
];

export function Faq() {
  const [open, setOpen] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="faq-list reveal">
      {items.map(([q, a], i) => (
        <div key={q} className={`faq-item${open.has(i) ? " open" : ""}`}>
          <button className="faq-q" onClick={() => toggle(i)}>
            {q}
            <span>{open.has(i) ? "−" : "＋"}</span>
          </button>
          <div className="faq-a">{a}</div>
        </div>
      ))}
    </div>
  );
}
