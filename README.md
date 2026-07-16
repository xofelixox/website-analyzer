# 🌐 Web Matrix Analytics Telemetry Dashboard

An enterprise-grade, high-performance SaaS frontend telemetry dashboard that parses and visualizes core web performance, accessibility, SEO, and best-practice metrics. This application features custom interactive visualizations and a resilient data routing layer capable of gracefully handling API quota limits on production environments.

🚀 **[Explore the Live Deployment](https://website-analyzer-black.vercel.app/)**

---

## ⚡ Key Architectural Features

*   **Asynchronous Dual-Track Engine:** Connects directly to Google's public PageSpeed Insights API (Lighthouse Core Engine) to compile live, real-time diagnostic performance metrics for any public domain on the open internet.
*   **Self-Healing Quota Fallback:** Features an automated interception machine that detects `429 (Too Many Requests)` rate-limiting responses. Instead of failing or throwing a blank view, it switches seamlessly to an **Adaptive Simulation Engine** that generates deterministic metrics mapped to the searched string, guaranteeing an uninterrupted user experience for portfolio traffic.
*   **Custom Reactive Telemetry Gauges:** Pure CSS/Tailwind-driven dynamic circular scoring rings that animate gracefully based on injected performance variables.
*   **Chronological Stability Tracking:** Includes a 7-day historical analytical trending bar chart with hover-sensitive micro-tooltips for deep metrics indexing.
*   **Interactive Audit Matrix:** An accordion-driven optimization terminal that groups flagged vulnerabilities into tiered priority slots (Critical, Warning, Optimization) complete with remedy scripts and code snippets.

---

## 🛠️ Tech Stack & Blueprint

*   **Core Core Engine:** React 18 (Functional Architecture, Hooks, Context Isolation)
*   **Styling System:** Tailwind CSS (Modern Glassmorphic UI Tier, Custom Keyframe Animations)
*   **Vector Matrix Components:** Lucide React (High-fidelity inline vector iconography)
*   **Build Pipeline:** Vite (Asynchronous Hot Module Replacement asset bundler)
*   **Production Deployment:** Vercel Environment (CI/CD Pipeline automated hooks)

---

## 📁 Repository Structure

```text
src/
├── components/
│   ├── AuditMatrix.jsx       # Accordion-driven optimization registry matrix
│   ├── PerformanceChart.jsx  # Pure-CSS chronological time-series graph canvas
│   ├── ScoreCircle.jsx       # Animated circular telemetry scoring gauges
│   └── StatsGrid.jsx         # Infrastructure diagnostic hardware vital cards
├── layouts/
│   └── DashboardLayout.jsx   # Frame wrapper with responsive sidebar mapping
├── views/
│   ├── LandingView.jsx       # Clean central URL console entry deck
│   ├── AnalyzingView.jsx     # Asymptotic loading screen with descriptive
│   └── DashboardView.jsx     # Unified layout assembler with quota shields
└── App.jsx                   # Central state machine & async fetch router