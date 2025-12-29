"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import BrandLogo from "../src/components/BrandLogo";
import Confetti from "react-confetti";
import { MdPlayArrow } from "react-icons/md";
import { FiArrowRight, FiBriefcase, FiCompass, FiUsers } from "react-icons/fi";

export default function IntroPage(): React.JSX.Element {
  const [showConfetti, setShowConfetti] = useState<boolean>(true);
  const [windowSize, setWindowSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const updateSize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    updateSize();
    window.addEventListener("resize", updateSize);
    const timer = setTimeout(() => setShowConfetti(false), 5000);
    return () => {
      window.removeEventListener("resize", updateSize);
      clearTimeout(timer);
    };
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50/40 to-white flex flex-col justify-center items-center px-6 py-16 text-center relative overflow-hidden">
      {showConfetti && windowSize.width > 0 && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={36}
          gravity={0.12}
          recycle={false}
        />
      )}

      <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-700 bg-blue-100/80 border border-blue-200 px-4 py-1.5 rounded-full mb-6">
          Pundra University Alumni &amp; Student Network
        </span>

        <div className="mb-6">
          <BrandLogo size="lg" />
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 leading-tight mb-4">
          Upskill By Harnessing the Power of{" "}
          <span className="text-blue-600">Community</span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed mb-8">
          Find alumni mentors in software engineering, design, AI, and
          cybersecurity—explore career tracks and land campus opportunities.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto">
          <Link
            href="/vision"
            className="btn-primary w-full sm:w-auto py-3.5 px-8 text-base"
          >
            Enter The Community <MdPlayArrow className="text-xl" />
          </Link>
          <Link
            href="/connect"
            className="btn-secondary w-full sm:w-auto py-3.5 px-7 text-base"
          >
            Browse Seniors <FiArrowRight />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-14 w-full">
          <Link
            href="/connect"
            className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:border-blue-300 transition text-left"
          >
            <FiUsers className="text-xl text-blue-600 mb-2" />
            <p className="font-bold text-slate-900 text-sm">Senior Directory</p>
            <p className="text-xs text-slate-500 mt-1">
              Reach out directly to PUB alumni mentors by skill.
            </p>
          </Link>
          <Link
            href="/explore"
            className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:border-blue-300 transition text-left"
          >
            <FiCompass className="text-xl text-blue-600 mb-2" />
            <p className="font-bold text-slate-900 text-sm">Learning Tracks</p>
            <p className="text-xs text-slate-500 mt-1">
              Curated certifications in high-growth tech fields.
            </p>
          </Link>
          <Link
            href="/opportunities"
            className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:border-blue-300 transition text-left"
          >
            <FiBriefcase className="text-xl text-blue-600 mb-2" />
            <p className="font-bold text-slate-900 text-sm">Opportunities</p>
            <p className="text-xs text-slate-500 mt-1">
              Fresh internships and junior roles for students.
            </p>
          </Link>
        </div>
      </div>
    </main>
  );
}
