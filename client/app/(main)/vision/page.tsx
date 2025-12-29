"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import FAQ from "../../../src/components/FAQ/FAQ";

export default function VisionPage(): React.JSX.Element {
  return (
    <div>
      <section
        className="relative py-20 px-6 bg-cover bg-center"
        style={{ backgroundImage: `url('/pub_campus.jpg')` }}
      >
        <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[2px]" />
        <div className="relative z-10 max-w-5xl mx-auto text-center text-white">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-blue-300 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full mb-4">
            Our Mission
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-4">
            Why PUB Connector Exists
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto mb-8">
            Bridging the gap between Pundra University juniors and experienced
            seniors &amp; alumni across software, design, data, and leadership.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/vision/from-page" className="btn-primary py-3 px-7">
              Join the Community <FiArrowRight />
            </Link>
            <Link href="/connect" className="btn-secondary py-3 px-7">
              Meet Our Seniors
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm flex flex-col justify-between gap-6"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              01 · The Challenge
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mt-2 mb-3">
              Closing the Campus Mentorship Gap
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              At <strong className="text-slate-900">Pundra University</strong>,
              many juniors want guidance in specific tech and business fields
              but don&apos;t know who to reach out to. Meanwhile, experienced
              seniors and alumni are eager to help but lack a central directory.
            </p>
          </div>
          <img
            src="/community_1.png"
            alt="PUB Connector community collaboration"
            loading="lazy"
            decoding="async"
            className="w-full rounded-2xl object-cover"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm flex flex-col justify-between gap-6"
        >
          <img
            src="/community_2.png"
            alt="PUB Connector peer mentorship"
            loading="lazy"
            decoding="async"
            className="w-full rounded-2xl object-cover"
          />
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              02 · The Solution
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mt-2 mb-3">
              Searchable Alumni &amp; Career Hub
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              By searching by domain or skill, students can instantly connect
              with <strong className="text-slate-900">PUB Connector</strong>{" "}
              mentors via LinkedIn, email, or WhatsApp—alongside curated
              certifications and campus job opportunities.
            </p>
          </div>
        </motion.div>
      </section>

      <FAQ />
    </div>
  );
}
