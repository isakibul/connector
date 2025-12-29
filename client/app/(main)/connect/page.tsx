"use client";

import React, { useMemo, useState } from "react";
import { GrOrganization } from "react-icons/gr";
import { FaLocationDot, FaPersonChalkboard } from "react-icons/fa6";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { FiSearch } from "react-icons/fi";
import useFetchSeniors from "../../../src/hooks/useFetchSeniors";

export default function ConnectPage(): React.JSX.Element {
  const { data, loading, error } = useFetchSeniors();
  const [search, setSearch] = useState<string>("");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("All");

  const industries = useMemo(() => {
    const set = new Set<string>(["All"]);
    data.forEach((s) => {
      if (s.industry) set.add(s.industry);
    });
    return Array.from(set);
  }, [data]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.filter((senior) => {
      const matchesIndustry =
        selectedIndustry === "All" || senior.industry === selectedIndustry;
      const matchesSearch =
        !q ||
        senior.fullName.toLowerCase().includes(q) ||
        senior.position.toLowerCase().includes(q) ||
        senior.industry.toLowerCase().includes(q) ||
        (senior.skills || "").toLowerCase().includes(q);
      return matchesIndustry && matchesSearch;
    });
  }, [data, search, selectedIndustry]);

  return (
    <div>
      <section
        className="relative py-20 px-6 bg-cover bg-center"
        style={{ backgroundImage: `url('/cover/connect-cover.png')` }}
      >
        <div className="absolute inset-0 bg-slate-950/75" />
        <div className="relative z-10 max-w-5xl mx-auto text-center text-white">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-blue-300 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full mb-4">
            Mentor Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
            Connect With Expert PUB Seniors
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto mt-3">
            Search alumni mentors by industry, role, or skill set and reach out
            directly for guidance.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, role, or skill (e.g. Next.js, Figma, AI)..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {industries.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setSelectedIndustry(ind)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  selectedIndustry === ind
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                className="bg-white rounded-2xl p-6 border border-slate-200 animate-pulse space-y-4"
              >
                <div className="h-44 bg-slate-200 rounded-xl" />
                <div className="h-5 bg-slate-200 rounded w-2/3" />
                <div className="h-4 bg-slate-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
            <p className="font-bold text-slate-900 mb-1">
              Unable to reach the PUB Connector API
            </p>
            <p className="text-sm text-slate-500">{error}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
            <p className="font-bold text-slate-900 mb-1">
              No matching seniors found
            </p>
            <p className="text-sm text-slate-500">
              Try clearing your search or selecting another industry.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((senior) => (
              <div
                key={senior.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <img
                    className="w-full h-52 object-cover"
                    src={senior.avatar}
                    alt={senior.fullName}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h2 className="text-lg font-bold text-slate-900 truncate">
                        {senior.fullName}
                      </h2>
                      {senior.batch && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 shrink-0">
                          {senior.batch}
                        </span>
                      )}
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-600 mt-3">
                      <p className="flex items-center gap-2 font-semibold text-slate-800">
                        <FaPersonChalkboard className="text-blue-600 shrink-0" />
                        {senior.position}
                      </p>
                      <p className="flex items-center gap-2">
                        <GrOrganization className="text-blue-600 shrink-0" />
                        {senior.industry}
                      </p>
                      <p className="flex items-center gap-2">
                        <FaLocationDot className="text-blue-600 shrink-0" />
                        {senior.address}
                      </p>
                    </div>

                    {senior.skills && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {senior.skills.split(",").map((skill) => (
                          <span
                            key={skill}
                            className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-700"
                          >
                            {skill.trim()}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex items-center justify-around text-lg">
                  <a
                    href={`https://wa.me/${senior.mobileNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${senior.fullName}`}
                    className="p-2 rounded-lg text-emerald-600 hover:bg-emerald-50 transition-colors"
                  >
                    <FaWhatsapp />
                  </a>
                  <a
                    href={`mailto:${senior.email}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Email ${senior.fullName}`}
                    className="p-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <BiLogoGmail />
                  </a>
                  <a
                    href={senior.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`LinkedIn ${senior.fullName}`}
                    className="p-2 rounded-lg text-blue-700 hover:bg-blue-50 transition-colors"
                  >
                    <FaLinkedin />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
