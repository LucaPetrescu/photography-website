export type NavKey =
  | "overview"
  | "gallery"
  | "services"
  | "about"
  | "gear"
  | "contact";

export type NavItem = {
  key: NavKey;
  href: string;
};

export const siteConfig = {
  name: "Luca Petrescu",
  brand: "Luca Petrescu Photography",
  email: "lucapetrescufotograf@gmail.com",
  phone: "+40 725 189 163",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lucapetrescu.com",
  nav: [
    { key: "overview", href: "/" },
    { key: "gallery", href: "/gallery" },
    { key: "services", href: "/services" },
    { key: "about", href: "/about" },
    { key: "gear", href: "/gear" },
    { key: "contact", href: "/contact" },
  ] satisfies NavItem[],
  socials: {
    instagram: {
      label: "@luca.petrescu",
      href: "https://instagram.com/luca.petrescu",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
