const PACKAGES = [
  {
    name: "Launch Website",
    featured: false,
    desc: "Fast, mobile-first business or personal portfolio website ready to convert visitors.",
    items: ["Custom responsive UI", "SEO & OpenGraph setup", "Contact / WhatsApp / Email CTA", "GitHub Pages or Netlify hosting"],
    cta: "Request Quote"
  },
  {
    name: "Full-Stack Web + AI",
    featured: true,
    desc: "Complete web application with authentication, database, REST APIs, and AI integrations.",
    items: ["Node.js / Express / React stack", "MySQL or MongoDB schema", "OAuth 2.0 & admin dashboard", "LLM / workflow automation"],
    cta: "Book Build"
  },
  {
    name: "Analytics & Desktop Tools",
    featured: false,
    desc: "Executive Power BI dashboards, Python ETL pipelines, or Windows desktop utilities.",
    items: ["Star schema & DAX optimization", "Automated Python data cleaning", "PySide6 Windows desktop apps", "Full documentation & handover"],
    cta: "Discuss Scope"
  }
];

const CASES = [
  {
    title: "VibeHire Platform",
    desc: "Full-stack hiring portal with OAuth 2.0, Socket.io chat, and Seeker/Employer dashboards.",
    url: "https://vikram-1318.github.io/vikram-portfolio/"
  },
  {
    title: "Surya Masale Brand Demo",
    desc: "Clean product showcase storefront built with responsive HTML/CSS and local media assets.",
    url: "https://github.com/VIKRAM-1318/SouryaMasala_Clone"
  },
  {
    title: "HeadMouse Desktop App",
    desc: "Windows utility turning Bluetooth headphones into mouse controls with full diagnostic UI.",
    url: "https://github.com/VIKRAM-1318/Headmouse"
  }
];

const FAQS = [
  { q: "How fast can you deliver a portfolio or business website?", a: "Simple static sites ship in 2–4 days; full-stack platforms and dashboards typically ship in 1–2 weeks." },
  { q: "Do I own the full source code?", a: "Yes — every build includes clean source code in your GitHub repository plus deployment setup." },
  { q: "Can you maintain or update the site after launch?", a: "Yes. All sites are developed and maintained with modular configs so updates take minutes." }
];

document.getElementById("pkg-grid").innerHTML = PACKAGES.map((p) => `
  <article class="card ${p.featured ? "featured" : ""}">
    <div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <ul>${p.items.map((i) => `<li>${i}</li>`).join("")}</ul>
    </div>
    <a class="card-link" href="mailto:rv367629@gmail.com?subject=${encodeURIComponent(p.name + " Inquiry")}">${p.cta} →</a>
  </article>`).join("");

document.getElementById("cases-grid").innerHTML = CASES.map((c) => `
  <article class="card">
    <div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
    </div>
    <a class="card-link" href="${c.url}" target="_blank" rel="noopener">View Project ↗</a>
  </article>`).join("");

document.getElementById("faq-list").innerHTML = FAQS.map((f, idx) => `
  <div class="faq-item ${idx === 0 ? "open" : ""}">
    <button class="faq-q" type="button">${f.q} <span>+</span></button>
    <div class="faq-a">${f.a}</div>
  </div>`).join("");

document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.parentElement.classList.toggle("open");
  });
});
