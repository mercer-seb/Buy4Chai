/**
 * Buy4Chai Configuration — The single source of truth for your page.
 * Edit this file and deploy to see changes.
 */
export default {
  // --- Profile Identity ---
  name: "Shoryavardhaan Gupta",
  avatar: "/avatar.jpeg",
  bio: "Hey! I'm Shorya, a student from Kolkata curious about how the world works—from code to consciousness. Every chai helps me keep building and exploring.",
  
  // Public narrative and mission statement
  story: "I'm from Kolkata, studying CS while building across chemistry, electronics, and neuroscience. I think in systems and love building things that connect—whether it's an AI co-pilot for leaders or research on grounded planning. Your support buys me the time to keep thinking, building, and sharing.",

  // Showcase gallery (empty [] to hide)
  images: [],

  // Featured projects list
  projects: [
    {
      name: "SarkarSathi",
      description: "AI Co-Pilot for Indian elected representatives — commitment tracking, complaint clustering & governance intelligence.",
      link: "https://github.com/vassu-v/india-innovates-CivicNTech",
      image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Buy4Chai",
      description: "Self-hosted supporter page for devs & techie creators. Open-source alternative to Buy Me a Coffee.",
      link: "https://github.com/vassu-v/Buy4Chai",
      image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Object Commitment Paper",
      description: "Research paper on object commitment as a diagnostic pressure point in grounded planning.",
      link: "https://zenodo.org/records/10.5281/zenodo.18196407",
      image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "Tackety",
      description: "Open-source support engine that clusters semantically similar issues and ranks what to fix first.",
      link: "https://github.com/vassu-v/Tackety",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=400"
    }
  ],

  // Social handles (keys match Lucide icons)
  socials: {
    github: "vassu-v",
    linkedin: "shoryavardhaan",
    website: "https://portfolio-vassu-vs-projects.vercel.app/",
  },

  // --- Payment Infrastructure ---
  gateway: "wise", // Options: "razorpay", "dodo", "manual-links", "wise"
  
  /**
   * IMPORTANT: Use PUBLIC Keys only.
   * This file is visible to everyone once deployed.
   */
  gatewayKey: "durgagupta1",

  // Required ONLY if gateway is "manual-links"
  // Map your native currency amounts (e.g., INR) to payment links from your dashboard
  paymentLinks: {
    // 167: "https://rzp.io/l/link-for-167-inr",
    // 418: "https://rzp.io/l/link-for-418-inr",
  },

  // UPI Direct (System B)
  upi: {
    enabled: true,
    id: "durgagupta06@okhdfcbank",
    name: "Shoryavardhaan Gupta",
  }, 
  
  // Dual-Currency Logic
  currency: "INR",          // Your gateway's native currency
  displayCurrency: "USD",   // Global display currency for supporters
  exchangeRate: 83.5,       // Conversion factor: 1 USD = X INR

  // Suggested amounts in USD (automatically converted to native currency)
  suggestedAmounts: [2, 5, 10, 25],
  defaultAmount: 5, 
  
  accentColor: "#8B5E3C",
  thankYouMessage: "You made my day! Your support keeps me motivated to keep building and sharing more.",

  // --- Admin & Security ---
  showSetup: true, // Hide the /#setup wizard after configuration
  
  /**
   * If set, access wizard via: /#setup?key=YOUR_KEY
   */
  setupKey: "chai123",
}
