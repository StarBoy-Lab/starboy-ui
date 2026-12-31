export const site = {
  name: "Your Lab",
  tagline: "Sample portfolio · non-commercial",
  homeTagline: "A sample portfolio site.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
};

export const navItems: ReadonlyArray<{ href: string; label: string }> = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/updates", label: "Update Log" },
  { href: "/about", label: "About" },
];
