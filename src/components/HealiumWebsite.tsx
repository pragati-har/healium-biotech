"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Globe2,
  Camera,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Send,
  ShieldCheck,
  ShoppingBag,
  Star,
  Trophy,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { contacts, type ContactId } from "@/config/contacts";
import { siteConfig } from "@/config/site";
import { reviews } from "@/config/reviews";
import { ReferralModal } from "@/components/ReferralModal";

const countryFlags: Record<(typeof siteConfig.destinations)[number], string> = {
  "United States": "🇺🇸",
  "United Kingdom": "🇬🇧",
  Australia: "🇦🇺",
  "New Zealand": "🇳🇿",
  Japan: "🇯🇵",
  Thailand: "🇹🇭",
  Vietnam: "🇻🇳",
  "South Korea": "🇰🇷",
};

function ContactIcon({ id }: { id: ContactId }) {
  if (id === "instagram") return <Camera size={22} />;
  if (id === "email") return <Mail size={22} />;
  if (id === "telegram") return <Send size={22} />;
  if (id === "indiamart-seller" || id === "indiamart-website") return <ShoppingBag size={22} />;
  return <MessageCircle size={22} />;
}

export function HealiumWebsite() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<ContactId | null>(null);
  const [destination, setDestination] = useState<string | null>(null);
  const [modalSession, setModalSession] = useState(0);
  const reducedMotion = useReducedMotion();
  const copyrightRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (copyrightRef.current) {
      copyrightRef.current.textContent = `© ${new Date().getFullYear()} HEALIUM BIOTECH`;
    }
  }, []);

  const openReferral = useCallback((id: ContactId, href: string | null) => {
    if (!href) return;
    setSelectedContact(id);
    setDestination(href);
    setModalSession((session) => session + 1);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => setModalOpen(false), []);

  const reveal = reducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.55 },
      };

  return (
    <>
      <main className="overflow-hidden bg-white">
        <section id="hero" className="relative isolate min-h-[640px] bg-[linear-gradient(135deg,#edf6ff_0%,#fff_58%,#dcecff_100%)]">
          <div className="absolute inset-0 -z-10 opacity-60" aria-hidden="true">
            <div className="absolute left-[-8%] top-20 h-72 w-72 rounded-full bg-blue-300/30 blur-3xl" />
            <div className="absolute bottom-[-10%] right-[-5%] h-96 w-96 rounded-full bg-slate-900/10 blur-3xl" />
          </div>
          <div className="mx-auto flex min-h-[640px] max-w-7xl items-center px-5 py-16 sm:px-8 lg:px-12">
            <motion.div
              className="max-w-3xl"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-white/70 px-4 py-2 text-sm font-semibold text-blue-800 shadow-sm backdrop-blur">
                <ShieldCheck size={17} /> Verified International Business
              </div>
              <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">{siteConfig.companyName}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                Reliable business relationships, professional communication, and a diverse international product catalogue.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "Verified Seller on IndiaMART",
                  "Trust Seal Seller",
                  "4.9/5 Star Rating",
                  "3,000+ Products",
                ].map((item) => (
                  <span key={item} className="rounded-xl border border-white/80 bg-white/75 px-3.5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur">
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-7 text-sm font-semibold text-slate-700">
                Successfully shipped 2,000+ orders internationally.
              </p>
              <p className="mt-2 text-sm text-slate-500">USA | UK | Australia | New Zealand | Japan | Thailand | Vietnam | South Korea</p>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 font-semibold text-white shadow-[0_14px_35px_rgba(7,20,39,0.18)] transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Connect With Us <ArrowRight size={18} />
              </a>
            </motion.div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-4 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <motion.div {...reveal} className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Contact directory</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">Connect With Us</h2>
              <p className="mt-4 text-slate-600">Choose an official channel. We’ll open the referral step before you continue.</p>
            </motion.div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {contacts.map((contact, index) => (
                <motion.button
                  key={contact.id}
                  type="button"
                  onClick={() => openReferral(contact.id, contact.href)}
                  disabled={!contact.href}
                  {...(reducedMotion ? {} : {
                    initial: { opacity: 0, y: 18 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true },
                    transition: { duration: 0.38, delay: index * 0.025 },
                  })}
                  className="group min-h-44 rounded-2xl border border-slate-200/80 bg-[linear-gradient(145deg,#fff,#f4f8fc)] p-5 text-left shadow-[0_10px_35px_rgba(15,38,71,0.05)] transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_18px_45px_rgba(29,120,214,0.12)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition group-hover:bg-slate-950 group-hover:text-white">
                    <ContactIcon id={contact.id} />
                  </span>
                  <span className="mt-5 block text-base font-semibold text-slate-950">{contact.name}</span>
                  <span className="mt-2 block text-sm leading-6 text-slate-500">{contact.description}</span>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <section id="trust" className="scroll-mt-4 bg-slate-950 py-20 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <motion.div {...reveal} className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-300">Trust & credibility</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Built for confident business connections</h2>
            </motion.div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { icon: BadgeCheck, value: "IndiaMART", label: "Verified Seller" },
                { icon: Trophy, value: "Trust Seal", label: "IndiaMART Seller" },
                { icon: Star, value: "4.9/5", label: "Star Rating" },
                { icon: Package, value: "3,000+", label: "Products" },
                { icon: Globe2, value: "2,000+", label: "Orders Shipped" },
              ].map((stat) => (
                <motion.div key={stat.label} {...reveal} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                  <stat.icon className="text-blue-300" size={23} />
                  <p className="mt-5 text-2xl font-semibold">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-300">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-4 bg-[linear-gradient(180deg,#f7fbff,#fff)] py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_0.75fr] lg:px-12">
            <motion.div {...reveal}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">About us</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">About Healium Biotech</h2>
              <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
                <p>Healium Biotech is focused on building reliable business relationships and serving customers across international markets.</p>
                <p>With a diverse catalogue of 3,000+ products and more than 2,000 successfully shipped orders, we continue to build our international presence through customer-focused service and professional communication.</p>
                <p>We have successfully shipped orders to customers across the USA, UK, Australia, New Zealand, Japan, Thailand, Vietnam, and South Korea.</p>
              </div>
            </motion.div>
            <motion.div {...reveal} className="grid grid-cols-2 gap-4">
              {[
                { icon: BriefcaseBusiness, label: "Diverse catalogue" },
                { icon: CheckCircle2, label: "Customer-focused service" },
                { icon: Globe2, label: "International presence" },
                { icon: ShieldCheck, label: "Professional communication" },
              ].map((item) => (
                <div key={item.label} className="flex min-h-36 flex-col justify-between rounded-2xl border border-blue-100 bg-white p-5 shadow-[0_12px_40px_rgba(15,38,71,0.06)]">
                  <item.icon className="text-blue-700" size={24} />
                  <p className="text-sm font-semibold text-slate-800">{item.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="international" className="scroll-mt-4 bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <motion.div {...reveal} className="text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">International shipping</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">Connecting Across Borders</h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-600">2,000+ successfully shipped orders across international destinations.</p>
            </motion.div>
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {siteConfig.destinations.map((country) => (
                <motion.div key={country} {...reveal} className="rounded-2xl border border-slate-200 bg-[linear-gradient(145deg,#fff,#edf5ff)] p-5 text-center shadow-sm">
                  <span className="text-4xl" role="img" aria-label={`${country} flag`}>{countryFlags[country]}</span>
                  <p className="mt-3 font-semibold text-slate-800">{country}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-4 bg-slate-50 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <motion.div {...reveal}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">Customer ratings</p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">4.9/5 overall rating</h2>
              <div className="mt-4 flex justify-center gap-1 text-amber-400" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={20} fill="currentColor" />)}
              </div>
              {reviews.filter((review) => review.published).length > 0 ? (
                <div className="mt-8">
                  {reviews.filter((review) => review.published).map((review) => (
                    <article key={review.id} className="mx-auto max-w-2xl rounded-2xl border border-white bg-white p-7 text-left shadow-[0_16px_45px_rgba(15,38,71,0.08)]">
                      <p className="leading-7 text-slate-600">{review.text}</p>
                      <p className="mt-5 text-sm font-semibold text-slate-800">{review.country} · {review.relativeDate}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-8 text-sm text-slate-500">
                  Verified customer review content will be published here after genuine reviews are supplied and approved.
                </p>
              )}
            </motion.div>
          </div>
        </section>

        <section id="location" className="scroll-mt-4 border-y border-slate-100 bg-white py-16">
          <motion.div {...reveal} className="mx-auto flex max-w-7xl items-center justify-center gap-4 px-5 text-center sm:px-8">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700"><MapPin size={23} /></span>
            <div className="text-left">
              <p className="text-sm text-slate-500">Location</p>
              <p className="mt-1 font-semibold text-slate-950">Nagpur, Maharashtra, India</p>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="bg-slate-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <p className="text-lg font-semibold">{siteConfig.companyName}</p>
              <p className="mt-3 text-sm text-slate-400">{siteConfig.tagline}</p>
            </div>
            <div>
              <p className="text-sm font-semibold">Quick links</p>
              <div className="mt-4 grid gap-2 text-sm text-slate-400">
                <a className="hover:text-white" href="#contact">Contact</a>
                <a className="hover:text-white" href="#about">About Us</a>
                <a className="hover:text-white" href="#location">Location</a>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold">Privacy</p>
              <p className="mt-4 text-sm leading-6 text-slate-400">
                Referral information is collected only when a visitor voluntarily submits the referral form.
              </p>
            </div>
          </div>
          <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-500">
            <span ref={copyrightRef}>© 2026 HEALIUM BIOTECH</span>
          </div>
        </div>
      </footer>

      <ReferralModal
        key={modalSession}
        open={modalOpen}
        contactId={selectedContact}
        destination={destination}
        onClose={closeModal}
      />
    </>
  );
}
