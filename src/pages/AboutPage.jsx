import React from "react";
import "../styles/about.css";

// Simple About page for GreenLoop B2B marketplace.
// Expand with real metrics & team info later.
const AboutPage = () => {
  return (
    <section className="about-page" aria-labelledby="about-heading">
      <header className="about-hero">
        <h1 id="about-heading">About GreenLoop</h1>
        <p className="tagline">Accelerating circular use of industrial materials.</p>
      </header>
      <div className="about-grid">
        <div className="about-block">
          <h2>Our Mission</h2>
          <p>
            GreenLoop is a marketplace that helps manufacturers, processors, and
            recovery facilities exchange industrial by‑products, off‑spec lots,
            and surplus inventory so they can become valuable inputs for other
            operations instead of waste.
          </p>
        </div>
        <div className="about-block">
          <h2>Why It Matters</h2>
          <p>
            A significant share of industrial output is lost as landfill or
            under‑utilized stock. By making these streams discoverable with
            transparent material data, we reduce extraction pressure, embodied
            carbon, and disposal costs.
          </p>
        </div>
        <div className="about-block">
          <h2>What You Can List</h2>
          <ul>
            <li>Metals & alloy scrap (segregated / processed)</li>
            <li>Polymers & regrind batches</li>
            <li>Mineral fines, slags, ash derivatives</li>
            <li>Organics & biomass residues</li>
            <li>Packaging & ancillary surplus</li>
          </ul>
        </div>
        <div className="about-block">
          <h2>Core Principles</h2>
          <ul>
            <li>Data transparency over guesswork</li>
            <li>Reuse before recycling, recycling before disposal</li>
            <li>Traceability of material journey</li>
            <li>Collaborative industrial symbiosis</li>
          </ul>
        </div>
        <div className="about-block">
          <h2>Roadmap (Preview)</h2>
          <ul>
            <li>Material certification attachments</li>
            <li>Automated sustainability impact reporting</li>
            <li>Private enterprise exchange hubs</li>
            <li>API for ERP & inventory systems</li>
          </ul>
        </div>
        <div className="about-block">
          <h2>Get Involved</h2>
          <p>
            Have a recurring by‑product or seeking alternative feedstock?
            <br /> Reach out via the contact page—we're onboarding early
            partners.
          </p>
        </div>
      </div>
      <footer className="about-footer">
        <p>
          Created with love Navijanai • Building infrastructure for a circular
          industrial economy.
        </p>
      </footer>
    </section>
  );
};

export default AboutPage;
