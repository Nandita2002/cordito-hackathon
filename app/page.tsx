"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// =============================================================
// Cordito Hackathon 2025 — Full Landing Page (App Router)
// - Hero with countdown
// - About + Theme (Tech Vibrancy & AI Innovista)
// - Key Info
// - Interactive Timeline (auto-highlights by date)
// - Problem Statements with compact cards + modal (Read More)
// - Prizes & Recognition (₹25,00,000 pool)
// - Rules & Eligibility
// - Judging Criteria
// - Mentorship & Workshops
// - Resources & Support
// - FAQ
// - Contact
// =============================================================

// ---- Types ----
interface TimelineItem {
  title: string;
  desc: string;
  start: string; // ISO date
  end: string;   // ISO date
}

interface Problem {
  title: string;
  deadline: string; // human friendly
  desc: string;
  details: string;
  challenges: string[];
  image: string;
}

export default function Page() {
  // ==========================
  // Hero Countdown (to Reg Open)
  // ==========================
  const registrationStart = useMemo(() => new Date("2025-11-25T00:00:00+05:30"), []);
  const [countdown, setCountdown] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const diff = registrationStart.getTime() - now.getTime();
      if (diff <= 0) {
        setCountdown("Registration is open!");
        return;
      }
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      setCountdown(`${d}d ${h}h ${m}m`);
    };
    update();
    const id = setInterval(update, 60 * 1000); // update every minute
    return () => clearInterval(id);
  }, [registrationStart]);

  // ==========================
  // Interactive Timeline Data
  // ==========================
  const timeline: TimelineItem[] = [
    {
      title: "Applications Open",
      desc: "Public registrations start",
      start: "2025-11-25",
      end: "2025-11-30",
    },
    {
      title: "Create your Team & Finalise",
      desc: "Finalize your team and idea",
      start: "2025-12-01",
      end: "2025-12-07",
    },
    {
      title: "Voting Access & Partners Perks",
      desc: "Optional visibility & partner perks",
      start: "2025-12-08",
      end: "2025-12-15",
    },
    {
      title: "Final Submission of Solutions",
      desc: "Submit your final build for evaluation",
      start: "2025-12-16",
      end: "2025-12-25",
    },
    {
      title: "Showcase",
      desc: "Offline finale at Cordito HQ, Bengaluru",
      start: "2025-12-31",
      end: "2026-01-02",
    },
  ];
const activeIndex = (() => {
  const today = new Date();
  const idx = timeline.findIndex((t) => {
    const s = new Date(t.start);
    const e = new Date(t.end);
    return today >= s && today <= e;
  });
  return idx < 0 ? 0 : idx;
})();



  // ==========================
  // Problem Statements
  // ==========================
  const problems: Problem[] = [
    {
      title: "Multimodal Agent for Complex Reasoning & Real-Time Data",
      deadline: "25 Nov 2025",
      desc: "Build an AI agent that handles text, image, and structured data and solves complex real‑world reasoning tasks.",
      details:
        "Example: a system that reads financial reports (PDFs), answers investor queries, and analyzes charts/screenshots — with traceable reasoning and citations.",
      challenges: [
        "Combine modalities (text, vision, tables) in one reasoning pipeline.",
        "Provide citations, confidence scores, and safe responses.",
        "Handle real‑time data ingestion (stocks, weather, IoT).",
      ],
      image: "/images/ai-bias.png",
    },
    {
      title: "AI Customer Support Assistant with Knowledge Grounding",
      deadline: "25 Nov 2025",
      desc: "Design a domain‑specific assistant grounded on private docs (FAQs/manuals/PDFs) to reduce hallucinations and automate support.",
      details:
        "Build a RAG pipeline to fetch answers from verified sources; support human hand‑off and guardrails for safety.",
      challenges: [
        "Implement RAG with vector search (Pinecone/Weaviate).",
        "Apply guardrails and role policies.",
        "Support multi‑turn memory & context retention.",
      ],
      image: "/images/ai-support.png",
    },
    {
      title: "AI Productivity Plugin (Summarizer & Action Generator)",
      deadline: "25 Nov 2025",
      desc: "Create a lightweight extension or web app that summarizes content and generates actionable next steps.",
      details:
        "Summarize webpages, PDFs, or YouTube transcripts; export actions to Google Calendar/Notion/Trello.",
      challenges: [
        "Robust content extraction for web/video.",
        "Concise, useful summaries.",
        "Action export integrations.",
      ],
      image: "/images/ai-productivity.png",
    },
  ];

  const [selected, setSelected] = useState<Problem | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);

  // Close modal on ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-cyan-50 text-gray-900">
      {/* ================= HERO ================= */}
      <header className="relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 opacity-20"
          style={{ backgroundSize: "400% 400%" }}
          animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        />
        <div className="relative max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight bg-gradient-to-r from-indigo-600 to-cyan-500 text-transparent bg-clip-text">
              Cordito Hackathon 2025
            </h1>
            <p className="mt-3 text-lg">Hybrid: work online → showcase offline in Bengaluru</p>
            <p className="mt-4 text-gray-700 max-w-xl">
              Join developers, designers, and makers to build AI solutions with real‑world impact under expert mentorship.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="https://forms.gle/example"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 text-white font-semibold shadow hover:shadow-lg"
              >
                Register Now
              </a>
              <span className="text-sm text-gray-600">Registration opens in: <strong>{countdown}</strong></span>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <img
              src="/images/cordito-hackathon-2025-hero.png"
              alt="Cordito Hackathon Hero"
              className="w-full max-w-md rounded-2xl shadow-2xl border-4 border-white"
            />
          </div>
        </div>
      </header>

      {/* ================= ABOUT & THEME ================= */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-indigo-700">About the Hackathon</h2>
        <p className="mt-4 text-gray-700 max-w-3xl mx-auto text-center">
          Cordito Hackathon 2025 is a 48‑hour innovation marathon to create AI‑powered solutions for good. Learn, collaborate, and ship — then present at the finale.
        </p>
        <div className="mt-10 bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
          <h3 className="text-2xl font-bold text-indigo-700">Theme — Tech Vibrancy & AI Innovista</h3>
          <p className="mt-3 text-gray-700">
            Tech Vibrancy & AI Innovista embodies the spirit of digital transformation — where agility and creativity meet responsible, future‑driven AI. It’s an ecosystem that thrives on innovation, accelerates adoption of emerging tech, and channels AI into meaningful, real‑world impact.
          </p>
        </div>
      </section>

      {/* ================= KEY INFO ================= */}
      <section className="bg-white/70 border-y">
        <div className="max-w-6xl mx-auto px-6 py-12 grid gap-6 md:grid-cols-3 text-center">
          {[{ title: "Start Date", info: "25 Nov 2025" }, { title: "Mode", info: "Hybrid (Online → Offline Finale)" }, { title: "Who Can Apply", info: "Students & Early‑stage Professionals" }].map((i) => (
            <div key={i.title} className="bg-white rounded-xl p-8 shadow hover:shadow-lg transition">
              <div className="text-indigo-600 font-semibold">{i.title}</div>
              <div className="mt-1 text-xl font-bold">{i.info}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= INTERACTIVE TIMELINE ================= */}
      <section id="timeline" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-10">Event Timeline</h2>
        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -translate-y-1/2" />
          <div
            className="absolute top-1/2 left-0 h-1 bg-indigo-500 -translate-y-1/2 transition-all duration-500"
            style={{ width: `${(activeIndex / (timeline.length - 1)) * 100}%` }}
          />
          <div className="relative grid gap-6 md:grid-cols-5">
            {timeline.map((t, i) => (
              <motion.div
                key={t.title}
                className={`bg-white rounded-xl shadow p-4 text-center ${i === activeIndex ? "ring-2 ring-indigo-500" : ""}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className={`mx-auto w-8 h-8 rounded-full border-4 ${i === activeIndex ? "border-indigo-600 bg-indigo-600" : "border-gray-300"}`} />
                <div className="mt-3 font-semibold">{t.title}</div>
                <div className="text-sm text-gray-600">{t.desc}</div>
                <div className="text-xs text-gray-500 mt-1">{new Date(t.start).toDateString().slice(4)}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
<section id="how-it-works" className="max-w-6xl mx-auto px-6 py-16">
  <h2 className="text-3xl font-bold text-center text-indigo-700 mb-4">
    Participating for the First Time? Don’t Worry, We Got You Covered!
  </h2>
  <p className="text-center text-gray-700 mb-10 max-w-3xl mx-auto">
    Whether you’re new to hackathons or building for the first time, this
    step-by-step journey will help you understand exactly how Cordito
    Hackathon 2025 works.
  </p>

  <div className="grid md:grid-cols-5 gap-6">
    {[
      {
        icon: "🧑‍💻",
        title: "Register & Choose a Track",
        desc: "Team Innovators signs up and picks a challenge that excites them.",
      },
      {
        icon: "🧠",
        title: "Ideate & Plan",
        desc: "They brainstorm ideas, assign roles, and design their prototype using available resources.",
      },
      {
        icon: "⚙️",
        title: "Build with Mentorship",
        desc: "They code their project while attending Cordito’s technical and mentorship sessions.",
      },
      {
        icon: "🧾",
        title: "Submit & Refine",
        desc: "They submit their GitHub repo and a short demo video before the deadline.",
      },
      {
        icon: "🏁",
        title: "Showcase at the Finale",
        desc: "Top teams are invited to Bengaluru for the grand finale and recognition!",
      },
    ].map((step, i) => (
      <motion.div
        key={i}
        className="bg-white rounded-2xl shadow p-6 text-center hover:shadow-lg transition"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: i * 0.1 }}
        viewport={{ once: true }}
      >
        <div className="text-4xl mb-3">{step.icon}</div>
        <h3 className="font-bold text-indigo-700 mb-2">{step.title}</h3>
        <p className="text-sm text-gray-700">{step.desc}</p>
      </motion.div>
    ))}
  </div>

  <p className="text-center text-gray-600 mt-10 italic">
    Every innovation starts small — and yours could be the next big idea!
  </p>
</section>


      {/* ================= PROBLEM STATEMENTS ================= */}
      <section id="challenges" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-12">Problem Statements</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {problems.map((p) => (
            <motion.div
              key={p.title}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition flex flex-col h-[360px]"
            >
              <img src={p.image} alt={p.title} className="h-28 w-full object-cover" />
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-base font-bold leading-tight">{p.title}</h3>
                <p className="text-xs text-gray-500 mb-2">Deadline: {p.deadline}</p>
                <p className="text-sm text-gray-700 flex-grow">{p.desc}</p>
                <button onClick={() => setSelected(p)} className="mt-4 text-indigo-600 text-sm font-semibold hover:underline self-start">Read More →</button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selected && (
            <motion.div
              ref={backdropRef}
              onClick={(e) => {
                if (e.currentTarget === e.target) setSelected(null);
              }}
              className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-2xl shadow-xl max-w-lg w-full p-6 relative"
              >
                <button onClick={() => setSelected(null)} className="absolute top-3 right-4 text-gray-500 hover:text-gray-800 text-xl">×</button>
                <h3 className="text-xl font-bold text-indigo-700 mb-2">{selected.title}</h3>
                <p className="text-sm text-gray-600 mb-3">Deadline: {selected.deadline}</p>
                <p className="text-sm text-gray-700 mb-3">{selected.details}</p>
                <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                  {selected.challenges.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ================= PRIZES ================= */}
      <section id="prizes" className="bg-indigo-50 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-indigo-700">Prizes & Recognition</h2>
          <p className="mt-2 text-gray-700">Total Prize Pool: <span className="font-extrabold text-indigo-800">₹25,00,000</span> • <span className="font-semibold">100% of pool</span></p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            <div className="bg-white p-8 rounded-xl shadow border-t-4 border-indigo-500">
              <h3 className="text-xl font-bold text-indigo-600">Top Winners</h3>
              <p className="text-gray-700 mt-2">Cash awards from the total pool + spotlight at the Finale Showcase.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow border-t-4 border-cyan-500">
              <h3 className="text-xl font-bold text-cyan-600">Special Awards</h3>
              <p className="text-gray-700 mt-2">Best Social Impact, Best Design, Best AI Innovation.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow border-t-4 border-emerald-500">
              <h3 className="text-xl font-bold text-emerald-600">Opportunities</h3>
              <p className="text-gray-700 mt-2">Internships, mentorship, and partner perks for standout teams.</p>
            </div>
          </div>
          <p className="text-xs text-gray-600 mt-6">Detailed breakdown will be shared in the kickoff briefing with all registered teams.</p>
        </div>
      </section>

      {/* ================= RULES & ELIGIBILITY ================= */}
      <section id="rules" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">Rules & Eligibility</h2>
        <ul className="max-w-3xl mx-auto list-disc list-inside text-gray-700 space-y-2">
          <li>Open to students & early‑stage professionals (18+).</li>
          <li>Teams up to 4 members; solo participation allowed.</li>
          <li>Original work only; use of OSS libraries allowed with credit.</li>
          <li>All phases are online till the final offline showcase.</li>
          <li>Follow code of conduct; judges’ decisions are final.</li>
        </ul>
      </section>

      {/* ================= JUDGING CRITERIA ================= */}
      <section id="judging" className="bg-white/70 border-y py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-indigo-700 mb-10">Judging Criteria</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {["Innovation", "Technical Depth", "Design & UX", "Impact & Scalability", "Presentation"].map((c) => (
              <div key={c} className="bg-white rounded-xl shadow p-6">
                <div className="text-lg font-semibold text-indigo-700">{c}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MENTORSHIP ================= */}
      <section id="mentors" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">Mentorship & Workshops</h2>
        <p className="text-center text-gray-700 max-w-3xl mx-auto">Learn from industry mentors through online clinics and office hours during the build window.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { name: "Arjun Rao", role: "Lead Engineer, Cordito" },
            { name: "Priya Sharma", role: "Product Designer, DesignHub" },
            { name: "Ravi Kumar", role: "Founder, AIverse Labs" },
          ].map((m) => (
            <div key={m.name} className="bg-white p-6 rounded-xl shadow text-center">
              <div className="font-semibold text-indigo-700">{m.name}</div>
              <div className="text-sm text-gray-600">{m.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= RESOURCES ================= */}
      <section id="resources" className="bg-white/70 border-y py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">Resources & Support</h2>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="bg-white p-8 rounded-xl shadow">
              <div className="font-semibold text-indigo-700">Starter Kits</div>
              <p className="text-sm text-gray-600 mt-1">GitHub templates for AI, web, and data.</p>
              <a href="#" className="text-indigo-600 text-sm font-medium mt-2 inline-block">View Resources →</a>
            </div>
            <div className="bg-white p-8 rounded-xl shadow">
              <div className="font-semibold text-indigo-700">Workshops</div>
              <p className="text-sm text-gray-600 mt-1">Pre‑hack sessions on prototyping & RAG.</p>
              <a href="#" className="text-indigo-600 text-sm font-medium mt-2 inline-block">Join Now →</a>
            </div>
            <div className="bg-white p-8 rounded-xl shadow">
              <div className="font-semibold text-indigo-700">Community</div>
              <p className="text-sm text-gray-600 mt-1">Discord for announcements and help.</p>
              <a href="#" className="text-indigo-600 text-sm font-medium mt-2 inline-block">Join Discord →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-10">Frequently Asked Questions</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[{ q: "Is there any fee?", a: "No. Participation is free." }, { q: "Can I participate solo?", a: "Yes. Teams up to 4 are allowed too." }, { q: "Is it online or offline?", a: "Hybrid — online phases; in‑person finale in Bengaluru." }, { q: "Certificates?", a: "Certificates for all valid submissions." }].map((f) => (
            <div key={f.q} className="bg-white rounded-xl shadow p-6">
              <div className="font-semibold">{f.q}</div>
              <p className="text-sm text-gray-700 mt-1">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="bg-gradient-to-r from-indigo-600 to-cyan-500 text-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold">Contact & Support</h2>
          <p className="mt-2">Questions? Write to us at <a href="mailto:hackathon@cordito.com" className="underline font-semibold">hackathon@cordito.com</a></p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-6 grid gap-3 max-w-xl mx-auto">
            <input className="p-3 rounded text-gray-900" placeholder="Your name" />
            <input className="p-3 rounded text-gray-900" type="email" placeholder="Email" />
            <textarea className="p-3 rounded text-gray-900" rows={4} placeholder="Your message" />
            <button className="mt-2 px-6 py-3 bg-white text-indigo-700 font-semibold rounded-full shadow hover:shadow-lg">Send</button>
          </form>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-white text-sm text-gray-600 border-t">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} Cordito — All Rights Reserved.</div>
          <div className="flex gap-4">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
