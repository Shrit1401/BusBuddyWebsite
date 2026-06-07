"use client";
import { useState } from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif" }}>
      <Nav />
      <Hero />
      <ValueProps />
      <Features />
      <HowItWorks />
      <FAQ />
      <PilotCTA />
      <Footer />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [["Features", "#features"], ["How it works", "#how-it-works"], ["Pricing", "#pricing"]] as const;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <BusIcon />
          </div>
          <span className="text-[15px] font-semibold text-gray-900">Bus Buddy</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-[13px] text-gray-500 hover:text-gray-900 transition-colors">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="mailto:shrit1401@gmail.com?subject=Bus Buddy Demo Request"
            className="text-[13px] font-semibold text-white bg-gray-900 px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Book a demo
          </a>
          <button
            className="md:hidden p-1.5 rounded-md hover:bg-gray-100 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <>
                  <path d="M3 5h12M3 9h12M3 13h12" stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 flex flex-col gap-4">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-[14px] text-gray-600 hover:text-gray-900 transition-colors"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="pt-14 pb-14 md:pt-20 md:pb-20 px-5 md:px-6 border-b border-gray-100">
      <div className="max-w-5xl mx-auto">
        <p className="text-[12px] md:text-[13px] font-medium text-orange-500 mb-4 md:mb-5 tracking-wide uppercase">
          School bus tracking · India
        </p>
        <h1 className="text-[34px] sm:text-[44px] md:text-[58px] font-bold text-gray-900 leading-[1.08] tracking-[-0.02em] mb-5 md:mb-6 max-w-3xl">
          Parents shouldn&apos;t have to wonder if their child got on the bus.
        </h1>
        <p className="text-[15px] md:text-[17px] text-gray-500 leading-relaxed mb-7 md:mb-8 max-w-xl">
          Bus Buddy gives schools a complete transport layer — live GPS, attendance, and alerts — without any new hardware.
        </p>
        <div className="flex flex-wrap items-center gap-3 mb-10 md:mb-12">
          <a
            href="https://wa.me/919667271155?text=Hi%2C%20I%27m%20interested%20in%20the%20Bus%20Buddy%20pilot%20for%20our%20school."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#25D366] text-white font-semibold text-[14px] px-6 py-3 rounded-lg hover:bg-[#1ebe5d] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.549 4.12 1.51 5.853L0 24l6.335-1.652A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.371l-.36-.214-3.722.976.993-3.63-.235-.374A9.818 9.818 0 1112 21.818z" />
            </svg>
            WhatsApp us
          </a>
          <a
            href="mailto:shrit1401@gmail.com?subject=Bus Buddy Demo Request"
            className="bg-gray-900 text-white font-semibold text-[14px] px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Book a free demo
          </a>
          <a href="#how-it-works" className="text-[14px] text-gray-500 hover:text-gray-900 transition-colors underline underline-offset-4">
            See how it works
          </a>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {[
            "Free 3-month pilot",
            "Setup in under a week",
            "Works on any Android or iOS phone",
            "No GPS hardware required",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2 text-[13px] text-gray-400">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="6" fill="#F0FDF4" />
                <path d="M4.5 7l1.8 1.8L9.5 5.5" stroke="#22C55E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValueProps() {
  const props = [
    {
      who: "For parents",
      headline: "Always know where the bus is.",
      body: "Live bus location on their phone. Alerts when the bus starts, is nearby, and when their child boards or exits.",
    },
    {
      who: "For schools",
      headline: "Full visibility over every route.",
      body: "One dashboard shows all active buses, live attendance, and any emergencies — without calling the driver.",
    },
    {
      who: "For drivers & staff",
      headline: "One tap to start. That's it.",
      body: "Drivers start the trip, aunty marks attendance. Simple enough that no training is needed.",
    },
  ];

  return (
    <section className="py-14 md:py-20 px-5 md:px-6 border-b border-gray-100">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-3 gap-px bg-gray-100 border border-gray-100 rounded-xl overflow-hidden">
          {props.map(({ who, headline, body }) => (
            <div key={who} className="bg-white px-5 py-6 md:px-7 md:py-8">
              <p className="text-[11px] font-semibold text-orange-500 uppercase tracking-widest mb-3">{who}</p>
              <h3 className="text-[16px] font-semibold text-gray-900 mb-2 leading-snug">{headline}</h3>
              <p className="text-[13px] text-gray-500 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BusIcon() {
  return (
    <svg width="18" height="14" viewBox="0 0 22 17" fill="none">
      {/* Body */}
      <rect x="0.5" y="1" width="21" height="11" rx="2" fill="white" />
      {/* Windows — orange matches bg, creates cutout effect */}
      <rect x="2" y="2.5" width="4" height="3.5" rx="0.8" fill="#F97316" />
      <rect x="8" y="2.5" width="4" height="3.5" rx="0.8" fill="#F97316" />
      <rect x="14" y="2.5" width="4" height="3.5" rx="0.8" fill="#F97316" />
      {/* Lower stripe */}
      <rect x="0.5" y="9" width="21" height="2" fill="white" opacity="0.35" />
      {/* Wheels */}
      <circle cx="5" cy="14.5" r="2.5" fill="white" />
      <circle cx="17" cy="14.5" r="2.5" fill="white" />
      <circle cx="5" cy="14.5" r="1" fill="#F97316" />
      <circle cx="17" cy="14.5" r="1" fill="#F97316" />
    </svg>
  );
}

const featureList = [
  {
    title: "Live GPS tracking",
    desc: "Parents and school admins see the bus on a live map, updated in real time. No calls, no guessing.",
    tag: "Core",
  },
  {
    title: "Smart notifications",
    desc: "Automatic push alerts when the trip starts, when the bus is nearby, and when a student boards or exits.",
    tag: "Core",
  },
  {
    title: "SMS fallback",
    desc: "For parents who don't use smartphones. Critical alerts go out as SMS so no one is left out.",
    tag: "Core",
  },
  {
    title: "Bus attendance",
    desc: "The bus aunty marks students with one tap. School sees live attendance from the dashboard.",
    tag: "Core",
  },
  {
    title: "Emergency alert",
    desc: "Driver or staff can trigger an instant emergency alert to the school and all affected parents.",
    tag: "Safety",
  },
  {
    title: "School dashboard",
    desc: "A single view of all active buses, routes, and attendance. Built for the transport coordinator, not just IT.",
    tag: "Admin",
  },
];

function Features() {
  return (
    <section id="features" className="py-14 md:py-20 px-5 md:px-6 border-b border-gray-100">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-[32px] font-bold text-gray-900 tracking-tight mb-2">What&apos;s included</h2>
          <p className="text-[15px] text-gray-500">Every feature your transport team needs, nothing it doesn&apos;t.</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-px bg-gray-100 border border-gray-100 rounded-xl overflow-hidden">
          {featureList.map(({ title, desc }) => (
            <div key={title} className="bg-white px-6 py-5 hover:bg-gray-50/50 transition-colors">
              <p className="text-[14px] font-semibold text-gray-900 mb-1">{title}</p>
              <p className="text-[13px] text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { n: "01", title: "Driver starts the trip", body: "One tap. Parents instantly get notified the bus is on its way." },
  { n: "02", title: "Parents track live", body: "The bus appears on their map in real time. No phone calls, no anxiety." },
  { n: "03", title: "Nearby alert fires", body: "When the bus is ~10 minutes away, parents get a push notification and SMS." },
  { n: "04", title: "Drop is confirmed", body: "Students are marked off at school. Parents and admin both know they arrived." },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-14 md:py-20 px-5 md:px-6 border-b border-gray-100">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-[32px] font-bold text-gray-900 tracking-tight mb-2">How it works</h2>
          <p className="text-[15px] text-gray-500">The same reliable flow, twice a day, every school day.</p>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          {steps.map(({ n, title, body }) => (
            <div key={n} className="border border-gray-100 rounded-xl p-5">
              <div className="text-[11px] font-bold text-orange-500 tracking-widest mb-3">{n}</div>
              <h3 className="text-[14px] font-semibold text-gray-900 mb-1.5">{title}</h3>
              <p className="text-[13px] text-gray-500 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Do drivers or the bus aunty need training?",
    a: "No. The driver taps one button to start the trip. The aunty marks students with a single tap per name. We've designed it specifically for people who aren't comfortable with technology.",
  },
  {
    q: "What if the GPS signal drops mid-route?",
    a: "The last known location stays visible on the map. Parents and school are notified of the signal loss. The app resumes tracking automatically once signal returns — no action needed.",
  },
  {
    q: "Is there a contract or lock-in after the pilot?",
    a: "No contract, ever. The pilot is completely free for 3 months. After that, pricing is per-bus per month. You can cancel anytime with no penalties.",
  },
  {
    q: "How do parents get access?",
    a: "We send parents a simple invite link via SMS. They open it, enter their phone number, and they're in. No app store, no account creation friction.",
  },
  {
    q: "How long does setup take?",
    a: "We've done it in under a week. We handle route setup, driver onboarding, and parent invites. You don't need to involve your IT team.",
  },
];

function FAQ() {
  return (
    <section className="py-14 md:py-20 px-5 md:px-6 border-b border-gray-100">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-[32px] font-bold text-gray-900 tracking-tight mb-2">Common questions</h2>
          <p className="text-[15px] text-gray-500">Things schools usually ask before saying yes.</p>
        </div>
        <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-white px-6 py-5">
              <p className="text-[14px] font-semibold text-gray-900 mb-1.5">{q}</p>
              <p className="text-[13px] text-gray-500 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PilotCTA() {
  return (
    <section id="pricing" className="py-14 md:py-20 px-5 md:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gray-950 rounded-2xl px-6 py-10 md:px-16 md:py-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-10">
          <div className="max-w-lg">
            <p className="text-[11px] font-semibold text-orange-400 uppercase tracking-widest mb-4">2 spots left · June 2026</p>
            <h2 className="text-[28px] md:text-[36px] font-bold text-white leading-tight tracking-tight mb-4">
              3 months free.<br />No contract. No hardware.
            </h2>
            <p className="text-[15px] text-gray-400 leading-relaxed mb-6">
              We&apos;re accepting 2 pilot schools for June. We handle everything — routes, driver onboarding, parent invites. If it doesn&apos;t work, walk away. No questions asked.
            </p>
            <div className="flex flex-col gap-2">
              {["Setup in under a week", "Works on any Android or iOS", "No GPS devices to buy or install", "Dedicated support during pilot"].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-[13px] text-gray-400">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6" fill="#1a2e1a" />
                    <path d="M4.5 7l1.8 1.8L9.5 5.5" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="flex-shrink-0 w-full md:w-64">
            <div className="bg-white rounded-xl p-6">
              <p className="text-[14px] font-semibold text-gray-900 mb-1">Claim your spot</p>
              <p className="text-[12px] text-gray-400 mb-5">2 pilot schools left for June. We reply within a few hours.</p>
              <a
                href="https://wa.me/919667271155?text=Hi%2C%20I%27m%20interested%20in%20the%20Bus%20Buddy%20pilot%20for%20our%20school."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white text-center font-semibold text-[14px] px-5 py-3 rounded-lg hover:bg-[#1ebe5d] transition-colors mb-2"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.549 4.12 1.51 5.853L0 24l6.335-1.652A11.954 11.954 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.371l-.36-.214-3.722.976.993-3.63-.235-.374A9.818 9.818 0 1112 21.818z" />
                </svg>
                WhatsApp us
              </a>
              <a
                href="mailto:shrit1401@gmail.com?subject=Bus Buddy Pilot Request&body=Hi, I'm interested in the free 3-month Bus Buddy pilot for our school."
                className="block w-full text-center text-[13px] text-gray-500 hover:text-gray-900 transition-colors py-2"
              >
                or send an email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-100 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-orange-500 rounded-md flex items-center justify-center">
            <BusIcon />
          </div>
          <span className="text-[13px] font-semibold text-gray-900">Bus Buddy</span>
        </div>
        <p className="text-[12px] text-gray-400">School bus safety and tracking · Made in India</p>
      </div>
    </footer>
  );
}
