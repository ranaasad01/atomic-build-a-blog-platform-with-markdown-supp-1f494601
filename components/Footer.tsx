"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Feather, MessageCircle as Twitter, Code2 as Github, Mail, ArrowUp } from 'lucide-react';
import { navLinks, APP_NAME, APP_TAGLINE } from "@/lib/data";
import { fadeInUp, staggerContainer } from "@/lib/motion";

function handleNavClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  pathname: string
) {
  if (href.startsWith("#") && pathname === "/") {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }
}

function getHref(href: string, pathname: string) {
  if (href.startsWith("#")) {
    return pathname === "/" ? href : "/" + href;
  }
  return href;
}

export default function Footer() {
  const pathname = usePathname();

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="bg-neutral-950 text-neutral-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="py-16 grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {/* Brand column */}
          <motion.div variants={fadeInUp} className="md:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2 mb-4 group w-fit"
              aria-label={APP_NAME}
            >
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center group-hover:bg-neutral-200 transition-colors">
                <Feather className="w-4 h-4 text-neutral-900" />
              </div>
              <span className="font-lora font-bold text-xl text-white">
                {APP_NAME}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-neutral-500 mb-6 max-w-xs">
              {APP_TAGLINE} Long-form writing on technology, design, and ideas
              that shape how we think and build.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, label: "Twitter", href: "#" },
                { icon: Github, label: "GitHub", href: "#" },
                { icon: Mail, label: "Email", href: "#subscribe" },
              ].map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation column */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Navigate
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={getHref(link.href, pathname)}
                    onClick={(e) => handleNavClick(e, link.href, pathname)}
                    className="text-sm text-neutral-500 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter column */}
          <motion.div variants={fadeInUp} id="subscribe">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Stay in the loop
            </h3>
            <p className="text-sm text-neutral-500 mb-4 leading-relaxed">
              Get new articles delivered to your inbox. No spam, unsubscribe
              anytime.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-2"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-2.5 bg-neutral-800 border border-neutral-700 rounded-lg text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-colors"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full px-4 py-2.5 bg-white text-neutral-900 text-sm font-medium rounded-lg hover:bg-neutral-100 transition-colors"
              >
                Subscribe
              </motion.button>
            </form>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-neutral-600">
            © {new Date().getFullYear()} {APP_NAME}. Crafted with care.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="#"
              className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors"
            >
              Terms
            </Link>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-8 h-8 rounded-lg bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5 text-neutral-400" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}