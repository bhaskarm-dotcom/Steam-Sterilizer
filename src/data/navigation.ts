/** Navigation mirrors the live site's header and footer menus exactly. */

export interface NavItem {
  label: string;
  href: string;
  /** Renders the product mega-dropdown */
  hasProductMenu?: boolean;
}

export const headerNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/#products", hasProductMenu: true },
  { label: "Management", href: "/management/" },
  { label: "Quality", href: "/quality/" },
  { label: "Export", href: "/export/" },
  { label: "Infrastructure", href: "/infrastructure/" },
  { label: "Mission", href: "/mission/" },
  { label: "Network", href: "/network/" },
];

export const footerNavPart1: NavItem[] = [
  { label: "About Us", href: "/about-us/" },
  { label: "R & D", href: "/r-d/" },
  { label: "Vision", href: "/vision/" },
  { label: "Our Clients", href: "/our-clients/" },
  { label: "Export", href: "/export/" },
];

export const footerNavPart2: NavItem[] = [
  { label: "Feedback", href: "/feedback/" },
  { label: "Contact Us", href: "/contact/" },
  { label: "Management", href: "/management/" },
  { label: "Quality", href: "/quality/" },
  { label: "Mission", href: "/mission/" },
  // Not in the live footer — added so these live pages are linked from somewhere:
  { label: "MD's Desk", href: "/mds-desk/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "All Products", href: "/products/" },
];
