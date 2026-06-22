"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock, Star, Feather, Mail, Check, ChevronRight, Eye, Heart, Sparkles, User } from 'lucide-react';
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Inline mock data ────────────────────────────────────────────────────────

const featuredPost = {
  slug: "the-art-of-deep-work",
  title: "The Art of Deep Work: How to Reclaim Your Focus in a Distracted World",
  excerpt:
    "In an era of constant notifications and open-plan offices, the ability to concentrate deeply has become both rare and extraordinarily valuable. Here's how to cultivate it.",
  date: "January 14, 2025",
  author: "Maya Chen",
  authorAvatar: "/images/author-maya-chen.jpg",
  coverImage: "/images/deep-work-focus-desk.jpg",
  tags: ["Productivity", "Focus", "Work"],
  readingTime: 9,
};

const posts = [
  {
    slug: "design-systems-at-scale",
    title: "Building Design Systems That Actually Scale",
    excerpt:
      "Most design systems collapse under the weight of a growing product. These are the principles that keep them coherent as teams and codebases expand.",
    date: "January 10, 2025",
    author: "Liam Torres",
    authorAvatar: "/images/author-liam-torres.jpg",
    coverImage: "/images/design-system-components.jpg",
    tags: ["Design", "Systems"],
    readingTime: 7,
  },
  {
    slug: "rust-for-javascript-developers",
    title: "Rust for JavaScript Developers: A Gentle Introduction",
    excerpt:
      "You don't need a systems-programming background to appreciate Rust. If you write JavaScript, you already understand more than you think.",
    date: "January 6, 2025",
    author: "Priya Nair",
    authorAvatar: "/images/author-priya-nair.jpg",
    coverImage: "/images/rust-programming-code.jpg",
    tags: ["Engineering", "Rust"],
    readingTime: 11,
  },
  {
    slug: "typography-that-reads",
    title: "Typography That Reads: Lessons from Print for the Web",
    excerpt:
      "The web has largely ignored centuries of typographic wisdom. A few small adjustments can transform how readers experience your words.",
    date: "December 30, 2024",
    author: "Maya Chen",
    authorAvatar: "/images/author-maya-chen.jpg",
    coverImage: "/images/typography-print-design.jpg",
    tags: ["Design", "Typography"],
    readingTime: 6,
  },
  {
    slug: "the-quiet-power-of-constraints",
    title: "The Quiet Power of Constraints in Creative Work",
    excerpt:
      "Unlimited options are the enemy of good work. Constraints force clarity, spark creativity, and produce outcomes that open-ended briefs rarely achieve.",
    date: "December 22, 2024",
    author: "Liam Torres",
    authorAvatar: "/images/author-liam-torres.jpg",
    coverImage: "/images/creative-constraints-notebook.jpg",
    tags: ["Creativity", "Ideas"],
    readingTime: 5,
  },
  {
    slug: "ai-and-the-craft-of-writing",
    title: "AI and the Craft of Writing: Tool, Threat, or Mirror?",
    excerpt:
      "Language models can draft, summarize, and rewrite. But the question of what they can't do reveals something important about what writing actually is.",
    date: "December 15, 2024",
    author: "Priya Nair",
    authorAvatar: "/images/author-priya-nair.jpg",
    coverImage: "/images/ai-writing-technology.jpg",
    tags: ["Technology", "AI"],
    readingTime: 8,
  },
  {
    slug: "the-case-for-slower-software",
    title: "The Case for Slower Software",
    excerpt:
      "Speed is treated as an unqualified virtue in software development. But some of the most enduring tools were built slowly, deliberately, and with deep care.",
    date: "December 8, 2024",
    author: "Maya Chen",
    authorAvatar: "/images/author-maya-chen.jpg",
    coverImage: "/images/slow-software-craftsmanship.jpg",
    tags: ["Engineering", "Philosophy"],
    readingTime: 6,
  },
];

const topics = [
  { label: "Technology", count: 24, color: "bg-blue-50 text-blue-700 border-blue-100" },
  { label: "Design", count: 18, color: "bg-violet-50 text-violet-700 border-violet-100" },
  { label: "Productivity", count: 15, color: "bg-amber-50 text-amber-700 border-amber-100" },
  { label: "Engineering", count: 21, color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  { label: "Ideas", count: 12, color: "bg-rose-50 text-rose-700 border-rose-100" },
  { label: "AI", count: 9, color: "bg-cyan-50 text-cyan-700 border-cyan-100" },
  { label: "Creativity", count: 11, color: "bg-orange-50 text-orange-700 border-orange-100" },
  { label: "Philosophy", count: 7, color: "bg-neutral-100 text-neutral-700 border-neutral-200" },
];

const testimonials = [
  {
    quote:
      "Inkwell is the only newsletter I read the moment it lands in my inbox. The writing is precise, thoughtful, and always worth the time.",
    name: "Sarah Okonkwo",
    role: "Product Designer at Figma",
    avatar: "/images/testimonial-sarah-okonkwo.jpg",
  },
  {
    quote:
      "I've recommended Inkwell to every engineer on my team. The articles on systems thinking and craft have genuinely changed how we work.",
    name: "Daniel Park",
    role: "Engineering Lead at Vercel",
    avatar: "/images/testimonial-daniel-park.jpg",
  },
  {
    quote:
      "Rare to find writing on the internet that respects your intelligence. Inkwell does that consistently, issue after issue.",
    name: "Amara Diallo",
    role: "Founder, Meridian Studio",
    avatar: "/images/testimonial-amara-diallo.jpg",
  },
];

const stats = [
  { value: "12,400+", label: "Subscribers" },
  { value: "180+", label: "Articles published" },
  { value: "4.9 / 5", label: "Average rating" },
  { value: "3 years", label: "Of consistent writing" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function TagBadge({ tag }: { tag: string }) {
  return (
    <span className="inline-block px-2.5 py-0.5 text-xs font-medium bg-neutral-100 text-neutral-600 rounded-full">
      {tag}
    </span>
  );
}

function PostCard({ post, index }: { post: typeof posts[0]; index: number }) {
  return (
    <motion.article
      variants={fadeInUp}
      custom={index}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
    >
      <Link href={`/posts/${post.slug}`} className="block">
        <div className="aspect-[16/9] overflow-hidden bg-neutral-100">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            {(post.tags ?? []).slice(0, 2).map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
          <h3 className="font-lora text-lg font-bold text-neutral-900 leading-snug mb-2 group-hover:text-neutral-600 transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="text-sm text-neutral-500 leading-relaxed mb-4 line-clamp-2">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img
                src={post.authorAvatar}
                alt={post.author}
                className="w-7 h-7 rounded-full object-cover bg-neutral-200"
              />
              <span className="text-xs text-neutral-500 font-medium">{post.author}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-neutral-400">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readingTime} min</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  }

  return (
    <main className="min-h-screen bg-white">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-28 pb-20 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-gradient-to-b from-neutral-50 to-transparent rounded-full blur-3xl opacity-80" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="max-w-xl"
            >
              <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-neutral-900 text-white text-xs font-semibold rounded-full">
                  <Sparkles className="w-3 h-3" />
                  New issue every Tuesday
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="font-lora text-5xl sm:text-6xl font-bold text-neutral-900 leading-[1.1] tracking-tight mb-6"
              >
                {APP_TAGLINE}
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-lg text-neutral-500 leading-relaxed mb-8"
              >
                {APP_DESCRIPTION}
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#subscribe"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-neutral-900 text-white font-medium rounded-xl hover:bg-neutral-700 transition-colors duration-200"
                >
                  <Mail className="w-4 h-4" />
                  Subscribe free
                </a>
                <a
                  href="#articles"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-neutral-100 text-neutral-800 font-medium rounded-xl hover:bg-neutral-200 transition-colors duration-200"
                >
                  <BookOpen className="w-4 h-4" />
                  Browse articles
                </a>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="flex items-center gap-4 mt-8 pt-8 border-t border-neutral-100"
              >
                <div className="flex -space-x-2">
                  {[
                    "/images/testimonial-sarah-okonkwo.jpg",
                    "/images/testimonial-daniel-park.jpg",
                    "/images/testimonial-amara-diallo.jpg",
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt="Subscriber"
                      className="w-8 h-8 rounded-full border-2 border-white object-cover bg-neutral-200"
                    />
                  ))}
                </div>
                <p className="text-sm text-neutral-500">
                  Joined by <span className="font-semibold text-neutral-900">12,400+</span> readers
                </p>
              </motion.div>
            </motion.div>

            {/* Right: featured post card */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              className="relative"
            >
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl border border-neutral-100 shadow-xl overflow-hidden"
              >
                <Link href={`/posts/${featuredPost.slug}`} className="block group">
                  <div className="aspect-[16/10] overflow-hidden bg-neutral-100">
                    <img
                      src={featuredPost.coverImage}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-7">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full border border-amber-100">
                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                        Featured
                      </span>
                      {(featuredPost.tags ?? []).slice(0, 1).map((tag) => (
                        <TagBadge key={tag} tag={tag} />
                      ))}
                    </div>
                    <h2 className="font-lora text-xl font-bold text-neutral-900 leading-snug mb-3 group-hover:text-neutral-600 transition-colors">
                      {featuredPost.title}
                    </h2>
                    <p className="text-sm text-neutral-500 leading-relaxed mb-5 line-clamp-2">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={featuredPost.authorAvatar}
                          alt={featuredPost.author}
                          className="w-8 h-8 rounded-full object-cover bg-neutral-200"
                        />
                        <div>
                          <p className="text-xs font-semibold text-neutral-800">{featuredPost.author}</p>
                          <p className="text-xs text-neutral-400">{featuredPost.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-neutral-400">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{featuredPost.readingTime} min read</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.4 }}
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg border border-neutral-100 px-4 py-3 flex items-center gap-2"
              >
                <Eye className="w-4 h-4 text-neutral-400" />
                <span className="text-sm font-semibold text-neutral-800">4,200 reads</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────────────────── */}
      <section className="border-y border-neutral-100 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-2 md:grid-cols-4 divide-x divide-neutral-200"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                className="py-8 px-6 text-center"
              >
                <p className="font-lora text-3xl font-bold text-neutral-900 mb-1">{stat.value}</p>
                <p className="text-sm text-neutral-500">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Articles grid ────────────────────────────────────────────────── */}
      <section id="articles" className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeInUp} className="flex items-end justify-between mb-12">
              <div>
                <p className="text-sm font-semibold text-neutral-400 uppercase tracking-widest mb-2">
                  Latest writing
                </p>
                <h2 className="font-lora text-4xl font-bold text-neutral-900">
                  Recent articles
                </h2>
              </div>
              <Link
                href="/posts"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors group"
              >
                View all
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {posts.map((post, i) => (
                <PostCard key={post.slug} post={post} index={i} />
              ))}
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-10 text-center sm:hidden">
              <Link
                href="/posts"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-neutral-100 text-neutral-800 text-sm font-medium rounded-xl hover:bg-neutral-200 transition-colors"
              >
                View all articles
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Topics ───────────────────────────────────────────────────────── */}
      <section id="topics" className="py-24 bg-neutral-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeInUp} className="text-center mb-14">
              <p className="text-sm font-semibold text-neutral-400 uppercase tracking-widest mb-2">
                Explore by topic
              </p>
              <h2 className="font-lora text-4xl font-bold text-neutral-900 mb-4">
                Find what interests you
              </h2>
              <p className="text-neutral-500 max-w-md mx-auto">
                From deep technical dives to essays on creativity and craft — there's something here for every curious mind.
              </p>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="flex flex-wrap justify-center gap-3"
            >
              {topics.map((topic) => (
                <motion.a
                  key={topic.label}
                  href={`#articles`}
                  variants={scaleIn}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-medium transition-shadow hover:shadow-sm ${topic.color}`}
                >
                  {topic.label}
                  <span className="text-xs opacity-60 font-normal">{topic.count}</span>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── About / Value props ──────────────────────────────────────────── */}
      <section id="about" className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <p className="text-sm font-semibold text-neutral-400 uppercase tracking-widest mb-3">
                About Inkwell
              </p>
              <h2 className="font-lora text-4xl font-bold text-neutral-900 leading-tight mb-6">
                Writing that respects your time and intelligence
              </h2>
              <p className="text-neutral-500 leading-relaxed mb-6">
                Inkwell was founded on a simple belief: the internet deserves more writing that is careful, considered, and genuinely useful. Every article is researched thoroughly, edited rigorously, and published only when it's ready.
              </p>
              <p className="text-neutral-500 leading-relaxed mb-8">
                We cover technology, design, and the ideas that sit at their intersection — not as trend-chasers, but as practitioners who care about craft.
              </p>
              <div className="space-y-3">
                {[
                  "No clickbait headlines or manufactured urgency",
                  "Long-form essays you can read in one sitting",
                  "Written by practitioners, not content farms",
                  "Free to read, forever — no paywalls",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded-full bg-neutral-900 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-neutral-700">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                {
                  icon: Feather,
                  title: "Crafted writing",
                  desc: "Every piece goes through multiple drafts and a rigorous editing process before publication.",
                },
                {
                  icon: BookOpen,
                  title: "Deep research",
                  desc: "We go beyond surface-level takes to bring you analysis grounded in real experience.",
                },
                {
                  icon: Heart,
                  title: "Reader-first",
                  desc: "No ads, no sponsored content, no dark patterns. Just writing we're proud of.",
                },
                {
                  icon: User,
                  title: "Real authors",
                  desc: "Our contributors are designers, engineers, and thinkers who do the work they write about.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <motion.div
                  key={title}
                  variants={scaleIn}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="bg-neutral-50 rounded-2xl p-6 border border-neutral-100"
                >
                  <div className="w-10 h-10 bg-neutral-900 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-semibold text-neutral-900 mb-2">{title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-neutral-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <motion.div variants={fadeInUp} className="text-center mb-14">
              <p className="text-sm font-semibold text-neutral-500 uppercase tracking-widest mb-2">
                What readers say
              </p>
              <h2 className="font-lora text-4xl font-bold text-white">
                Trusted by thoughtful people
              </h2>
            </motion.div>

            <motion.div
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-6"
            >
              {testimonials.map((t) => (
                <motion.div
                  key={t.name}
                  variants={fadeInUp}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="bg-neutral-900 rounded-2xl p-7 border border-neutral-800"
                >
                  <div className="flex mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-neutral-300 text-sm leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover bg-neutral-700"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-neutral-500">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Subscribe CTA ────────────────────────────────────────────────── */}
      <section id="subscribe" className="py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="relative bg-neutral-900 rounded-3xl overflow-hidden px-8 py-16 text-center"
          >
            {/* Background glow */}
            <div className="absolute inset-0 -z-0">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-neutral-700 via-neutral-600 to-neutral-700 rounded-full blur-3xl opacity-30" />
            </div>

            <div className="relative z-10 max-w-xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6"
              >
                <Feather className="w-7 h-7 text-neutral-900" />
              </motion.div>

              <motion.h2
                variants={fadeInUp}
                className="font-lora text-4xl font-bold text-white mb-4"
              >
                Never miss a piece
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                className="text-neutral-400 mb-8 leading-relaxed"
              >
                Join 12,400+ readers who get a new essay every Tuesday. No spam, no noise — just writing worth your time.
              </motion.p>

              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white font-medium rounded-xl"
                >
                  <Check className="w-5 h-5" />
                  You're subscribed — welcome aboard!
                </motion.div>
              ) : (
                <motion.form
                  variants={fadeInUp}
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                >
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1 px-4 py-3 bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-neutral-500 transition-colors text-sm"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-6 py-3 bg-white text-neutral-900 font-semibold rounded-xl hover:bg-neutral-100 transition-colors text-sm whitespace-nowrap"
                  >
                    Subscribe free
                  </motion.button>
                </motion.form>
              )}

              <motion.p variants={fadeInUp} className="text-xs text-neutral-600 mt-4">
                Free forever · Unsubscribe anytime · No spam
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}