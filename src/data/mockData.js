export const MOCK_PERFORMANCE_DATA = {
  "example.com": {
    url: "example.com",
    ssl: "Active (TLS 1.3)",
    loadTime: "0.8s",
    status: "Optimal",
    mobileFriendly: "Yes",
    scores: {
      overallHealth: 98,
      performance: 99,
      accessibility: 96,
      bestPractices: 100,
      seo: 98
    },
    history: [
      { label: "Day 1", value: 95 },
      { label: "Day 2", value: 96 },
      { label: "Day 3", value: 95 },
      { label: "Day 4", value: 97 },
      { label: "Day 5", value: 98 },
      { label: "Day 6", value: 98 },
      { label: "Day 7", value: 98 }
    ],
    issues: [
      {
        id: "ex-1",
        type: "optimization",
        title: "Leverage browser caching mechanisms",
        shortDesc: "Static assets lack prolonged cache control definitions.",
        impact: "+15ms",
        longDesc: "Setting a far-future expiration date on static headers lets the client avoid fetching assets twice.",
        remediation: "Cache-Control: max-age=31536000"
      }
    ]
  },

  "myportfolio.dev": {
    url: "myportfolio.dev",
    status: "Online",
    ssl: "Valid (Managed)",
    loadTime: "2.8s",
    mobileFriendly: "Yes",
    scores: {
      performance: 64,
      seo: 95,
      accessibility: 78,
      bestPractices: 85,
      overallHealth: 80
    },
    webVitals: {
      lcp: { value: "3.1s", status: "Poor", description: "Largest Contentful Paint" },
      fid: { value: "48ms", status: "Good", description: "First Input Delay" },
      cls: { value: "0.14", status: "Needs Improvement", description: "Cumulative Layout Shift" }
    },
    issues: {
      performance: [
        { id: "p1", type: "error", message: "Unused massive javascript bundle chunks discovered during initial hydration.", savings: "1.1s" },
        { id: "p2", type: "error", message: "Render-blocking styling element paths blocking top-of-fold asset paint loops.", savings: "400ms" }
      ],
      seo: [],
      accessibility: [
        { id: "a1", type: "error", message: "Interactive navigational links lack descriptive aria-label properties.", context: "Mobile Hamburg Menu" },
        { id: "a2", type: "warning", message: "Form input descriptors missing explicit HTML focus mappings.", context: "Contact Section" }
      ]
    },
    recommendations: [
      { id: "r1", icon: "Code", text: "Implement code-splitting and dynamic imports via React Lazy routes." },
      { id: "r2", icon: "Sliders", text: "Defer non-essential third-party tracking scripts until window onload completes." },
      { id: "r3", icon: "Eye", text: "Inject target labels into interactive components for screen-readers." }
    ],
    history: [
      { date: "Mon", score: 55 },
      { date: "Tue", score: 58 },
      { date: "Wed", score: 60 },
      { date: "Thu", score: 62 },
      { date: "Fri", score: 64 }
    ]
  },

  "ecommerce-demo.com": {
    url: "ecommerce-demo.com",
    status: "Online",
    ssl: "Valid (EV SSL)",
    loadTime: "4.5s",
    mobileFriendly: "Needs Optimization",
    scores: {
      performance: 42,
      seo: 70,
      accessibility: 61,
      bestPractices: 55,
      overallHealth: 57
    },
    webVitals: {
      lcp: { value: "4.9s", status: "Poor", description: "Largest Contentful Paint" },
      fid: { value: "120ms", status: "Poor", description: "First Input Delay" },
      cls: { value: "0.28", status: "Poor", description: "Cumulative Layout Shift" }
    },
    issues: {
      performance: [
        { id: "p1", type: "error", message: "Product showcase catalog pictures are totally uncompressed raw resolution payloads.", savings: "2.4s" },
        { id: "p2", type: "error", message: "Database handshake round-trip latency generating high Initial Server Response Delay.", savings: "850ms" },
        { id: "p3", type: "warning", message: "Lazy-loading attributes missing on bottom product listings carousel containers.", savings: "300ms" }
      ],
      seo: [
        { id: "s1", type: "error", message: "Duplicate page title headers located across paginated indexing lines.", impact: "High" },
        { id: "s2", type: "warning", message: "Canonical route link tags missing on variable item collection matrices.", impact: "Medium" }
      ],
      accessibility: [
        { id: "a1", type: "error", message: "Image thumbnails missing valid alternative 'alt' reference text strings.", context: "Grid Catalog" }
      ]
    },
    recommendations: [
      { id: "r1", icon: "Image", text: "Deploy modern dynamic server-side media processing compression layers." },
      { id: "r2", icon: "Cpu", text: "Setup redis caching clusters for frequent catalog query layers." },
      { id: "r3", icon: "Search", text: "Map structural layout schemas to clear up indexing duplication paths." }
    ],
    history: [
      { date: "Mon", score: 45 },
      { date: "Tue", score: 43 },
      { date: "Wed", score: 42 },
      { date: "Thu", score: 40 },
      { date: "Fri", score: 42 }
    ]
  }
};