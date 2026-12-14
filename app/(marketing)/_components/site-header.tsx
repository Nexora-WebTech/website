"use client";

import { useState } from "react";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="topbar">
      <nav className="wrap">
        <a className="brand" href="#home" aria-label="Nexora home">
          <span className="brand-mark">N</span> nexora<span style={{ fontWeight: 500 }}>.</span>
        </a>
        <button className="menu-btn" aria-label="Toggle menu" id="menuBtn" onClick={() => setOpen((o) => !o)}>
          ☰
        </button>
        <div className={`navlinks${open ? " open" : ""}`} id="navlinks">
          <a href="#home" onClick={close}>Home</a>
          <a href="#services" onClick={close}>Services</a>
          <a href="#pricing" onClick={close}>Pricing</a>
          <a href="#work" onClick={close}>Our Work</a>
          <a href="#about" onClick={close}>About</a>
          <a href="#faq" onClick={close}>FAQ</a>
          <a className="btn small" href="#contact" onClick={close}>
            Start a project ↗
          </a>
        </div>
      </nav>
    </header>
  );
}
