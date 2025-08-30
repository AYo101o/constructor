// @ts-nocheck

"use client";

import { useMemo } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Hammer,
  Building2,
  Wrench,
  Shield,
  Clock,
  Star,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

/**
 * How to use:
 * 1) Place this file in `app/page.jsx` of a Next.js 13+ project (App Router).
 * 2) Ensure Tailwind CSS is installed and configured.
 * 3) `npm i framer-motion lucide-react`
 * 4) Run `npm run dev` and visit http://localhost:3000
 */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const slideIn = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Section = ({ id, className = "", children }) => (
  <section id={id} className={`relative py-20 md:py-28 ${className}`}>
    {children}
  </section>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs tracking-wider text-white/70 backdrop-blur">
    {children}
  </span>
);

const PrimaryButton = ({ children, href = "#contact" }) => (
  <a
    href={href}
    className="group inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white px-5 py-3 font-medium text-black shadow-[0_10px_30px_rgba(255,255,255,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_44px_rgba(255,255,255,0.12)]"
  >
    {children}
    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
  </a>
);

const GhostButton = ({ children, href = "#portfolio" }) => (
  <a
    href={href}
    className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/0 px-5 py-3 font-medium text-white/90 backdrop-blur transition hover:bg-white/10"
  >
    {children}
  </a>
);

export default function Page() {
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className="scroll-smooth bg-[#0A0A0A] text-white selection:bg-white/20 selection:text-white">
      {/* Subtle luxury vignette & grain */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(1200px 600px at 50% -10%, rgba(255,255,255,0.08), rgba(10,10,10,0) 60%), radial-gradient(900px 450px at 100% 10%, rgba(255,255,255,0.06), rgba(10,10,10,0) 60%), radial-gradient(900px 450px at 0% 10%, rgba(255,255,255,0.06), rgba(10,10,10,0) 60%)",
          maskImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.9) 40%, rgba(0,0,0,1) 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 opacity-[0.08] mix-blend-overlay"
        style={{
          backgroundImage:
            "url('data:image/svg+xml;utf8,<svg xmlns=\\'http://www.w3.org/2000/svg\\' viewBox=\\'0 0 100 100\\'><filter id=\\'n\\'><feTurbulence type=\\'fractalNoise\\' baseFrequency=\\'0.8\\' numOctaves=\\'2\\'/><feColorMatrix type=\\'saturate\\' values=\\'0\\'/></filter><rect width=\\'100%\\' height=\\'100%\\' filter=\\'url(%23n)\\'/></svg>')",
        }}
      />

      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <a href="#hero" className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-content-center rounded-xl border border-white/10 bg-white text-black">
              <span className="text-lg font-black tracking-tight">DC</span>
            </div>
            <div className="leading-tight">
              <p className="text-sm tracking-widest text-white/60">DREHWING</p>
              <p className="-mt-1 text-base font-semibold">Construction</p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#services"
              className="text-sm text-white/80 hover:text-white"
            >
              Services
            </a>
            <a
              href="#portfolio"
              className="text-sm text-white/80 hover:text-white"
            >
              Projects
            </a>
            <a href="#why" className="text-sm text-white/80 hover:text-white">
              Why Us
            </a>
            <a
              href="#process"
              className="text-sm text-white/80 hover:text-white"
            >
              Process
            </a>
            <a
              href="#contact"
              className="text-sm text-white/80 hover:text-white"
            >
              Contact
            </a>
          </nav>

          <div className="hidden md:block">
            <a
              href="tel:+2348000000000"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/90 hover:bg-white/20"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
          </div>

          {/* Mobile */}
          <a
            href="#contact"
            className="md:hidden inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white px-3 py-2 text-sm font-medium text-black"
          >
            <Phone className="h-4 w-4" /> Quote
          </a>
        </div>
      </header>

      {/* Hero */}
      <Section id="hero" className="pt-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2 md:px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeUp} className="mb-4">
              <Pill>
                <Shield className="h-4 w-4" /> Licensed • Insured • Trusted
              </Pill>
            </motion.div>
            <motion.h1
              variants={fadeUp}
              className="mb-4 text-4xl font-semibold leading-tight md:text-6xl"
            >
              Building Excellence in Black & White
            </motion.h1>
            <motion.p variants={fadeUp} className="mb-8 max-w-xl text-white/70">
              Drehwing Construction delivers premium residential and commercial
              builds with meticulous project management and on-time delivery.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-3"
            >
              <PrimaryButton href="#contact">Get a Free Quote</PrimaryButton>
              <GhostButton href="#portfolio">View Projects</GhostButton>
            </motion.div>
          </motion.div>

          <motion.div
            variants={slideIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-2 shadow-2xl">
              <div className="relative h-72 w-full md:h-[28rem]">
                <Image
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop"
                  alt="Luxury construction site at dusk"
                  fill
                  priority
                  className="rounded-2xl object-cover"
                />
              </div>
            </div>
            <div className="pointer-events-none absolute -left-6 -top-6 -z-10 h-40 w-40 rounded-3xl bg-white/10 blur-2xl" />
          </motion.div>
        </div>
      </Section>

      {/* Services */}
      <Section id="services" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-semibold md:text-4xl"
            >
              Services
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-2 max-w-2xl text-white/70"
            >
              Full‑stack construction services tailored for residential and
              commercial clients.
            </motion.p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Residential Builds",
                  Icon: Building2,
                  desc: "Custom homes, extensions, and high‑end renovations.",
                },
                {
                  title: "Project Management",
                  Icon: Clock,
                  desc: "Transparent timelines, budgets, and site supervision.",
                },
                {
                  title: "Renovation & Fit‑Outs",
                  Icon: Wrench,
                  desc: "Kitchens, bathrooms, offices, and retail spaces.",
                },
                {
                  title: "Structural & Masonry",
                  Icon: Hammer,
                  desc: "Foundations, framing, finishing with premium materials.",
                },
                {
                  title: "Compliance & Safety",
                  Icon: Shield,
                  desc: "Licensed, insured, and safety‑first operations.",
                },
                {
                  title: "Quality Assurance",
                  Icon: Star,
                  desc: "Inspection checkpoints at every project phase.",
                },
              ].map(({ title, Icon, desc }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:bg-white/[0.06]"
                >
                  <div className="mb-4 inline-flex rounded-2xl border border-white/10 bg-white/10 p-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-1 text-lg font-semibold">{title}</h3>
                  <p className="text-sm text-white/70">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Portfolio */}
      <Section id="portfolio" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-semibold md:text-4xl"
            >
              Recent Projects
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-2 max-w-2xl text-white/70"
            >
              A selection of our high‑finish builds and renovations.
            </motion.p>

            <motion.div
              variants={stagger}
              className="mt-10 grid gap-6 md:grid-cols-3"
            >
              {[
                "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1494526585095-23c4b3b21a85?q=80&w=1600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1505692794403-34d4982f88aa?q=80&w=1600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1505691723518-36a5ac3b2d46?q=80&w=1600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1502005229762-cf1b2da7c54a?q=80&w=1600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop",
              ].map((src, i) => (
                <motion.div
                  key={src}
                  variants={fadeUp}
                  className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5"
                >
                  <div className="relative h-56 w-full md:h-60">
                    <Image
                      src={src}
                      alt={`Project ${i + 1}`}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <div>
                      <p className="text-sm text-white/60">Residential</p>
                      <p className="font-medium">Project #{i + 1}</p>
                    </div>
                    <CheckCircle2 className="h-5 w-5 text-white/70" />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </Section>

      {/* Why Us */}
      <Section id="why" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-semibold md:text-4xl"
            >
              Why Choose Drehwing
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-2 max-w-2xl text-white/70"
            >
              A reputation built on precision, accountability, and finish
              quality.
            </motion.p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Licensed & Insured",
                  desc: "Fully compliant with industry standards and safety protocols.",
                },
                {
                  title: "On‑Time Delivery",
                  desc: "Disciplined scheduling and milestone tracking to keep projects moving.",
                },
                {
                  title: "Premium Materials",
                  desc: "We source and install only tested, durable materials.",
                },
              ].map(({ title, desc }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <h3 className="mb-1 text-lg font-semibold">{title}</h3>
                  <p className="text-sm text-white/70">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Process */}
      <Section id="process" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-semibold md:text-4xl"
            >
              Our Process
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-2 max-w-2xl text-white/70"
            >
              Clear, collaborative, and accountable—from first call to handover.
            </motion.p>

            <div className="mt-10 grid gap-6 md:grid-cols-4">
              {[
                {
                  step: "01",
                  title: "Consult",
                  text: "We understand your goals, scope, and budget.",
                },
                {
                  step: "02",
                  title: "Plan",
                  text: "Detailed timelines, materials, and responsibilities.",
                },
                {
                  step: "03",
                  title: "Build",
                  text: "Experienced crews deliver with supervision and QA.",
                },
                {
                  step: "04",
                  title: "Handover",
                  text: "Final inspection, documentation, and maintenance tips.",
                },
              ].map(({ step, title, text }) => (
                <motion.div
                  key={step}
                  variants={fadeUp}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <p className="text-sm text-white/50">{step}</p>
                  <h3 className="mb-1 mt-1 text-lg font-semibold">{title}</h3>
                  <p className="text-sm text-white/70">{text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section id="testimonials" className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-semibold md:text-4xl"
            >
              Client Reviews
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-2 max-w-2xl text-white/70"
            >
              What our clients say about partnering with us.
            </motion.p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {[
                {
                  quote:
                    "Drehwing delivered our home renovation ahead of schedule with immaculate finishes.",
                  name: "O. Adeyemi",
                },
                {
                  quote:
                    "Professional team, transparent pricing, and great communication throughout our office fit‑out.",
                  name: "K. Roberts",
                },
                {
                  quote:
                    "From planning to handover, the process was smooth and the results superb.",
                  name: "M. Hassan",
                },
              ].map(({ quote, name }) => (
                <motion.figure
                  key={name}
                  variants={fadeUp}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <blockquote className="text-white/80">“{quote}”</blockquote>
                  <figcaption className="mt-4 text-sm text-white/60">
                    {name}
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* CTA Banner */}
      <Section className="border-y border-white/10 bg-white/[0.04]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 md:flex-row md:px-6">
          <div>
            <h3 className="text-2xl font-semibold md:text-3xl">
              Ready to build with Drehwing?
            </h3>
            <p className="mt-1 text-white/70">
              Get a tailored quote and project timeline today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <PrimaryButton href="#contact">Request a Quote</PrimaryButton>
            <GhostButton href="tel:+2348000000000">Call Now</GhostButton>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-6">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">Contact Us</h2>
            <p className="mt-2 max-w-xl text-white/70">
              Tell us about your project and we’ll respond within 24 hours.
            </p>

            <div className="mt-6 space-y-3 text-white/80">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+1" className="hover:underline">
                  +1
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:hello@drehwing.com" className="hover:underline">
                  hello@drehwing.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4" /> new jersey, usa
              </p>
            </div>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
          >
            <div className="grid gap-4">
              <div>
                <label className="mb-1 block text-sm text-white/70">Name</label>
                <input
                  className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                  placeholder="Your full name"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm text-white/70">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                    placeholder="name@email.com"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm text-white/70">
                    Phone
                  </label>
                  <input
                    className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                    placeholder="+1..."
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm text-white/70">
                  Project Details
                </label>
                <textarea
                  rows={5}
                  className="w-full rounded-xl border border-white/15 bg-black px-4 py-3 text-white placeholder:text-white/40 focus:border-white/30 focus:outline-none"
                  placeholder="Tell us about your timeline, budget, and goals..."
                />
              </div>
              <div className="flex items-center justify-between">
                
                <button className="rounded-2xl border border-white/10 bg-white px-5 py-3 font-medium text-black transition hover:-translate-y-0.5">
                  Send Inquiry
                </button>
              </div>
            </div>
          </form>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 md:flex-row md:px-6">
          <p className="text-sm text-white/60">
            © {year} Drehwing Construction. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/60">
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#portfolio" className="hover:text-white">
              Projects
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Call Action */}
      <a
        href="tel:+1"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white px-4 py-3 text-sm font-semibold text-black shadow-xl md:hidden"
      >
        <Phone className="h-4 w-4" /> Call Now
      </a>
    </main>
  );
}
