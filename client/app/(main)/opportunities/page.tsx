"use client";

import React, { useEffect, useMemo, useState } from "react";
import { GrOrganization } from "react-icons/gr";
import { FaLocationDot } from "react-icons/fa6";
import { MdDateRange } from "react-icons/md";
import { FiExternalLink, FiSearch } from "react-icons/fi";
import api from "../../../src/lib/api";

export interface OpportunityItem {
  id: number | string;
  title: string;
  companyName: string;
  location: string;
  jobType?: string;
  experience: string;
  deadline: string;
  link: string;
}

const FALLBACK_JOBS: OpportunityItem[] = [
  {
    id: 1,
    title: "Junior Full-Stack Engineer",
    companyName: "Lancepilot Ltd",
    location: "Dhaka (Niketan) · Hybrid",
    jobType: "Full-time",
    experience: "0–1 year (Freshers welcome)",
    deadline: "15 December",
    link: "https://jobs.bdjobs.com",
  },
  {
    id: 2,
    title: "Software Engineer Intern (Next.js & Node)",
    companyName: "Jence Technologies",
    location: "Dhaka · Remote",
    jobType: "Internship",
    experience: "Final year students",
    deadline: "20 December",
    link: "https://jobs.bdjobs.com",
  },
];

export default function OpportunitiesPage(): React.JSX.Element {
  const [jobs, setJobs] = useState<OpportunityItem[]>(FALLBACK_JOBS);
  const [search, setSearch] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("All");

  useEffect(() => {
    api
      .get<{ data: OpportunityItem[] }>("/api/opportunities")
      .then((res) => {
        if (Array.isArray(res.data.data) && res.data.data.length > 0) {
          setJobs(res.data.data);
        }
      })
      .catch(() => {
        // keep fallback jobs
      });
  }, []);

  const jobTypes = useMemo(() => {
    const set = new Set<string>(["All"]);
    jobs.forEach((j) => {
      if (j.jobType) set.add(j.jobType);
    });
    return Array.from(set);
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesType =
        selectedType === "All" || job.jobType === selectedType;
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.companyName.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q);
      return matchesType && matchesSearch;
    });
  }, [jobs, search, selectedType]);

  return (
    <div>
      <section
        className="relative py-20 px-6 bg-cover bg-center"
        style={{ backgroundImage: `url('/cover/jobs-cover.png')` }}
      >
        <div className="absolute inset-0 bg-slate-950/75" />
        <div className="relative z-10 max-w-5xl mx-auto text-center text-white">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-blue-300 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full mb-4">
            Campus Career Board
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
            Opportunities You Don&apos;t Want to Miss
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto mt-3">
            Internships and entry-level roles shared directly by PUB Connector
            alumni and partner companies.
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
              placeholder="Search role, company, or location..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {jobTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  selectedType === type
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h2 className="text-xl font-bold text-slate-900">
                    {job.title}
                  </h2>
                  {job.jobType && (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 shrink-0">
                      {job.jobType}
                    </span>
                  )}
                </div>

                <div className="space-y-2 text-sm text-slate-600 my-4">
                  <p className="flex items-center gap-2 font-medium text-slate-800">
                    <GrOrganization className="text-blue-600 shrink-0" />
                    {job.companyName}
                  </p>
                  <p className="flex items-center gap-2">
                    <FaLocationDot className="text-blue-600 shrink-0" />
                    {job.location}
                  </p>
                  <p className="text-xs text-slate-500">
                    <strong className="text-slate-700">Experience:</strong>{" "}
                    {job.experience}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                  <MdDateRange className="text-base text-blue-600" />
                  Deadline: {job.deadline}
                </span>
                <a
                  href={job.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary py-2 px-5 text-xs"
                >
                  Apply Now <FiExternalLink />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
