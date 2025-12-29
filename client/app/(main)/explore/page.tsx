"use client";

import React, { useEffect, useMemo, useState } from "react";
import { FiExternalLink, FiSearch } from "react-icons/fi";
import api from "../../../src/lib/api";

export interface ResourceItem {
  id: number;
  title: string;
  icon: string;
  details: string;
  connection: string;
  certificateType: string;
  link: string;
}

const FALLBACK_RESOURCES: ResourceItem[] = [
  {
    id: 1,
    title: "Digital Marketing & E-commerce",
    icon: "/course-icons/Digital_Marketing.png",
    details:
      "Digital marketers use online tools to reach customers. E-commerce specialists grow online sales.",
    connection: "connecting with people online, building an online presence",
    certificateType: "FOUNDATIONAL",
    link: "https://www.coursera.org/google-certificates/digital-marketing-certificate",
  },
  {
    id: 2,
    title: "IT Support",
    icon: "/course-icons/IT_Support.png",
    details:
      "IT Specialists troubleshoot problems so computers and networks run correctly.",
    connection: "solving problems, helping others",
    certificateType: "ADVANCED",
    link: "https://www.coursera.org/google-certificates/it-support-certificate",
  },
  {
    id: 3,
    title: "Data Analytics",
    icon: "/course-icons/Data_Analytics.png",
    details:
      "Data analysts collect, transform, and organize data in order to help make informed business decisions.",
    connection: "uncovering trends and patterns, visualizations",
    certificateType: "INDUSTRY SPECIALIZATIONS",
    link: "https://www.coursera.org/google-certificates/data-analytics-certificate",
  },
  {
    id: 4,
    title: "Project Management",
    icon: "/course-icons/Project_Management.png",
    details:
      "Project managers ensure projects within an organization are managed and completed with maximum value.",
    connection: "solving problems, organization, working with people",
    certificateType: "INDUSTRY SPECIALIZATIONS",
    link: "https://www.coursera.org/google-certificates/project-management-certificate",
  },
  {
    id: 5,
    title: "UX Design",
    icon: "/course-icons/UX_Design.png",
    details:
      "UX designers make digital and physical products easier and more enjoyable to use.",
    connection: "understanding people, drawing, thinking creatively",
    certificateType: "FOUNDATIONAL",
    link: "https://www.coursera.org/google-certificates/ux-design-certificate",
  },
  {
    id: 6,
    title: "Cybersecurity",
    icon: "/course-icons/Cybersecurity.png",
    details:
      "Cybersecurity analysts are responsible for monitoring and protecting information and systems.",
    connection: "investigating, solving puzzles",
    certificateType: "FOUNDATIONAL",
    link: "https://www.coursera.org/google-certificates/cybersecurity-certificate",
  },
];

export default function ExplorePage(): React.JSX.Element {
  const [resources, setResources] = useState<ResourceItem[]>(FALLBACK_RESOURCES);
  const [search, setSearch] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("All");

  useEffect(() => {
    api
      .get<{ data: ResourceItem[] }>("/api/resources")
      .then((res) => {
        if (Array.isArray(res.data.data) && res.data.data.length > 0) {
          setResources(res.data.data);
        }
      })
      .catch(() => {
        // fallback resources remain displayed
      });
  }, []);

  const types = useMemo(() => {
    const set = new Set<string>(["All"]);
    resources.forEach((r) => set.add(r.certificateType));
    return Array.from(set);
  }, [resources]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return resources.filter((item) => {
      const matchesType =
        selectedType === "All" || item.certificateType === selectedType;
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.details.toLowerCase().includes(q) ||
        item.connection.toLowerCase().includes(q);
      return matchesType && matchesSearch;
    });
  }, [resources, search, selectedType]);

  return (
    <div>
      <section
        className="relative py-20 px-6 bg-cover bg-center"
        style={{ backgroundImage: `url('/explore-cover.jpg')` }}
      >
        <div className="absolute inset-0 bg-slate-950/75" />
        <div className="relative z-10 max-w-5xl mx-auto text-center text-white">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-blue-300 bg-white/10 border border-white/15 px-4 py-1.5 rounded-full mb-4">
            Learning Tracks
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
            Earn Credentials for High-Growth Careers
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto mt-3">
            Hand-picked certifications recommended by PUB Connector alumni and
            industry mentors.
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
              placeholder="Search tracks, skills, interests..."
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedType(t)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  selectedType === t
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-blue-50 text-blue-700">
                    {card.certificateType}
                  </span>
                  <img
                    className="w-16 h-16 object-contain shrink-0"
                    src={card.icon}
                    alt={card.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  {card.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {card.details}
                </p>
                <p className="text-xs text-slate-500">
                  <strong className="text-slate-700">Best if you like:</strong>{" "}
                  {card.connection}
                </p>
              </div>

              <a
                href={card.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6 w-full"
              >
                Explore Track <FiExternalLink />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
