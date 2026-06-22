import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Inkwell — A Blog for Curious Minds",
    template: "%s | Inkwell",
  },
  description:
    "Inkwell is a clean, minimal blog platform for long-form writing on technology, design, and ideas that matter.",
  keywords: ["blog", "technology", "design", "writing", "ideas"],
  authors: [{ name: "Inkwell Editorial" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://inkwell.blog",
    siteName: "Inkwell",
    title: "Inkwell — A Blog for Curious Minds",
    description:
      "Clean, minimal long-form writing on technology, design, and ideas that matter.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Inkwell — A Blog for Curious Minds",
    description:
      "Clean, minimal long-form writing on technology, design, and ideas that matter.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body className="bg-white text-neutral-900 antialiased font-sans min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}