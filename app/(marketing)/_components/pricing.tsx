"use client";

import { useState } from "react";

type ServiceKey = "website" | "app" | "design" | "shop";
type Plan = { name: "Starter" | "Professional" | "Enterprise"; price: string; desc: string; features: string[] };

const plans: Record<ServiceKey, Plan[]> = {
  website: [
    { name: "Starter", price: "$49", desc: "For a simple online presence.", features: ["Up to 3 pages", "Responsive layout", "Basic contact section", "1 revision round"] },
    { name: "Professional", price: "$99", desc: "For a growing business.", features: ["Up to 6 pages", "Custom visual direction", "Contact form layout", "2 revision rounds"] },
    { name: "Enterprise", price: "$199+", desc: "For larger or more tailored needs.", features: ["Custom page scope", "Advanced sections", "Feature planning", "Revisions agreed by scope"] },
  ],
  app: [
    { name: "Starter", price: "$149", desc: "For a focused first application.", features: ["Core screen planning", "Basic user interface", "One key workflow", "1 revision round"] },
    { name: "Professional", price: "$299", desc: "For a growing digital tool.", features: ["Multiple screens", "Dashboard interface", "Data workflow planning", "2 revision rounds"] },
    { name: "Enterprise", price: "$599+", desc: "For complex custom platforms.", features: ["Custom feature scope", "Advanced workflows", "Integration planning", "Revisions agreed by scope"] },
  ],
  design: [
    { name: "Starter", price: "$29", desc: "For a clear design starting point.", features: ["Basic wireframes", "One key page or screen", "Visual direction", "1 revision round"] },
    { name: "Professional", price: "$69", desc: "For a more complete experience.", features: ["Multi-page layouts", "Clickable prototype concept", "UI component direction", "2 revision rounds"] },
    { name: "Enterprise", price: "$129+", desc: "For broader product design.", features: ["Custom screen scope", "Design system direction", "Prototype planning", "Revisions agreed by scope"] },
  ],
  shop: [
    { name: "Starter", price: "$99", desc: "For a small product catalogue.", features: ["Basic storefront layout", "Product listing structure", "Cart experience concept", "1 revision round"] },
    { name: "Professional", price: "$199", desc: "For a growing online shop.", features: ["Expanded catalogue", "Product detail layouts", "Order flow planning", "2 revision rounds"] },
    { name: "Enterprise", price: "$399+", desc: "For tailored commerce needs.", features: ["Custom shop requirements", "Advanced store features", "Integration planning", "Revisions agreed by scope"] },
  ],
};

const numeric: Record<ServiceKey, number[]> = { website: [49, 99, 199], app: [149, 299, 599], design: [29, 69, 129], shop: [99, 199, 399] };
const serviceNames: Record<ServiceKey, string> = {
  website: "Website Development",
  app: "Web Application Development",
  design: "UI/UX Design",
  shop: "E-commerce Development",
};
const tabs: [ServiceKey, string][] = [
  ["website", "Website Development"],
  ["app", "Web Applications"],
  ["design", "UI/UX Design"],
  ["shop", "E-commerce"],
];
const planIndex = ["Starter", "Professional", "Enterprise"];

export function Pricing() {
  const [current, setCurrent] = useState<ServiceKey>("website");
  const [calcService, setCalcService] = useState<ServiceKey>("website");
  const [calcPlan, setCalcPlan] = useState(0);

  function choosePlan(key: ServiceKey, plan: string) {
    setCalcService(key);
    setCalcPlan(planIndex.indexOf(plan));
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    // The contact form's service select is a plain (uncontrolled) field.
    const select = document.getElementById("service") as HTMLSelectElement | null;
    if (select) select.value = serviceNames[key];
  }

  return (
    <>
      <div className="tabs reveal" id="priceTabs">
        {tabs.map(([key, label]) => (
          <button key={key} className={`tab${current === key ? " active" : ""}`} data-service={key} onClick={() => setCurrent(key)}>
            {label}
          </button>
        ))}
      </div>
      <div className="price-grid" id="priceGrid">
        {plans[current].map((p, i) => (
          <article key={`${current}-${p.name}`} className={`price-card ${i === 1 ? "featured" : ""}`}>
            {i === 1 && <span className="popular">A popular pick ✳</span>}
            <div className="eyebrow">
              0{i + 1} / {p.name.toUpperCase()}
            </div>
            <h3>{p.name}</h3>
            <div className="desc">{p.desc}</div>
            <div className="price">
              {p.price}
              <small> / starting</small>
            </div>
            <ul>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <button className={`btn ${i === 1 ? "" : "light"}`} onClick={() => choosePlan(current, p.name)}>
              Select plan ↗
            </button>
          </article>
        ))}
      </div>
      <div className="calculator reveal">
        <div className="field">
          <label htmlFor="calcService">SERVICE</label>
          <select id="calcService" value={calcService} onChange={(e) => setCalcService(e.target.value as ServiceKey)}>
            <option value="website">Website development</option>
            <option value="app">Web application</option>
            <option value="design">UI/UX design</option>
            <option value="shop">E-commerce</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="calcPlan">PACKAGE</label>
          <select id="calcPlan" value={String(calcPlan)} onChange={(e) => setCalcPlan(Number(e.target.value))}>
            <option value="0">Starter</option>
            <option value="1">Professional</option>
            <option value="2">Enterprise</option>
          </select>
        </div>
        <div>
          <div className="eyebrow">INDICATIVE STARTING PRICE</div>
          <div className="estimate" id="estimate">
            ${numeric[calcService][calcPlan]}
            {calcPlan === 2 ? "+" : ""} <small>Estimate only · not a final quote</small>
          </div>
        </div>
        <a className="btn small" href="#contact">
          Request quote ↗
        </a>
      </div>
    </>
  );
}
