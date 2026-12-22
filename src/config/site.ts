export const siteConfig = {
  name: "LensLink",
  title: "LensLink | Find and book the right photographer",
  description:
    "Find and book photographers for weddings, portraits, events, and brand work.",
  nav: [
    { href: "/photographers", label: "Discover" },
    { href: "/categories", label: "Categories" },
    { href: "/how-it-works", label: "How it works" },
    { href: "/register?role=photographer", label: "For photographers" },
  ],
  cta: {
    primary: { href: "/photographers", label: "Find a photographer" },
    secondary: { href: "/register?role=photographer", label: "Become a photographer" },
  },
  footerGroups: [
    {
      title: "Marketplace",
      links: [
        { href: "/photographers", label: "Discover photographers" },
        { href: "/categories", label: "Categories" },
        { href: "/how-it-works", label: "How it works" },
        { href: "/photographers?category=weddings", label: "Wedding photographers" },
      ],
    },
    {
      title: "For photographers",
      links: [
        { href: "/register?role=photographer", label: "Create a profile" },
        { href: "/onboarding", label: "Profile setup" },
        { href: "/dashboard/photographer", label: "Photographer dashboard" },
        { href: "/how-it-works", label: "How booking works" },
      ],
    },
    {
      title: "Account",
      links: [
        { href: "/login", label: "Sign in" },
        { href: "/register", label: "Create account" },
        { href: "/dashboard", label: "Customer dashboard" },
        { href: "/dashboard/bookings", label: "Bookings" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/about", label: "About" },
        { href: "/categories", label: "Services" },
        { href: "/dashboard/messages", label: "Messages (demo)" },
        { href: "/admin", label: "Admin (demo)" },
      ],
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
