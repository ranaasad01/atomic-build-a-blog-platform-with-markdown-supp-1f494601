export const APP_NAME = "Inkwell";
export const APP_TAGLINE = "Writing worth reading.";
export const APP_DESCRIPTION =
  "A clean, minimal blog for long-form writing on technology, design, and ideas that matter.";

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Articles", href: "#articles" },
  { label: "Topics", href: "#topics" },
  { label: "About", href: "#about" },
];

export const navCTA = {
  label: "Subscribe",
  href: "#subscribe",
};

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  authorAvatar: string;
  coverImage: string;
  tags: string[];
  readingTime: number;
  featured?: boolean;
}

export interface Author {
  name: string;
  bio: string;
  avatar: string;
  twitter?: string;
  github?: string;
}

export const SITE_URL = "https://inkwell.blog";