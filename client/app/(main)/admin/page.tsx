"use client";

import React, { FormEvent, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { FiPlus, FiRefreshCw, FiShield, FiTrash2, FiX } from "react-icons/fi";
import api from "../../../src/lib/api";
import { useAuth } from "../../../src/context/AuthContext";
import { Senior } from "../../../src/hooks/useFetchSeniors";
import AdminEntitiesManager, {
  AdminApplication,
  AdminOpportunity,
  AdminResource,
} from "../../../src/components/Admin/AdminEntitiesManager";

interface StatsData {
  totalSeniors: number;
  totalOpportunities: number;
  totalResources: number;
  totalApplications: number;
  pendingApplications: number;
  totalUsers: number;
}

type TabId = "overview" | "seniors" | "opportunities" | "resources" | "applications";

export default function AdminPage(): React.JSX.Element {
  const { user, hydrated } = useAuth();
  const [tab, setTab] = useState<TabId>("overview");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<StatsData | null>(null);
  const [seniors, setSeniors] = useState<Senior[]>([]);
  const [opportunities, setOpportunities] = useState<AdminOpportunity[]>([]);
  const [resources, setResources] = useState<AdminResource[]>([]);
  const [applications, setApplications] = useState<AdminApplication[]>([]);

  const [seniorModal, setSeniorModal] = useState(false);
  const [seniorForm, setSeniorForm] = useState({
    fullName: "",
    position: "",
    industry: "Software Engineering",
    batch: "",
    skills: "",
    address: "Dhaka, Bangladesh",
    email: "",
    mobileNumber: "",
    linkedin: "https://www.linkedin.com",
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [statsRes, seniorsRes, oppRes, resRes, appRes] = await Promise.all([
        api.get<{ data: StatsData }>("/api/admin/stats"),
        api.get<Senior[]>("/api/seniors"),
        api.get<{ data: AdminOpportunity[] }>("/api/opportunities"),
        api.get<{ data: AdminResource[] }>("/api/resources"),
        api.get<{ data: AdminApplication[] }>("/api/applications"),
      ]);
      setStats(statsRes.data.data);
      setSeniors(seniorsRes.data ?? []);
      setOpportunities(oppRes.data.data ?? []);
      setResources(resRes.data.data ?? []);
      setApplications(appRes.data.data ?? []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (hydrated && user?.role === "ADMIN") {
      void loadData();
    } else if (hydrated) {
      setLoading(false);
    }
  }, [hydrated, user, loadData]);

  const handleAddSenior = async (e: FormEvent) => {
    e.preventDefault();
    await api.post("/api/seniors", seniorForm);
    setSeniorModal(false);
    setSeniorForm({
      fullName: "",
      position: "",
      industry: "Software Engineering",
      batch: "",
      skills: "",
      address: "Dhaka, Bangladesh",
      email: "",
      mobileNumber: "",
      linkedin: "https://www.linkedin.com",
    });
    await loadData();
  };

  const handleDeleteSenior = async (id: number | string) => {
    if (!window.confirm("Remove this senior profile?")) return;
    await api.delete(`/api/seniors/${id}`);
    await loadData();
  };

  if (!hydrated) {
    return <div className="py-20 text-center text-sm text-slate-500">Loading...</div>;
  }

  if (!user || user.role !== "ADMIN") {
    return (
      <section className="max-w-md mx-auto py-20 px-6 text-center">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <FiShield className="text-3xl text-blue-600 mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">
            Admin Access Required
          </h1>
          <p className="text-sm text-slate-500 mb-6">
            Please sign in with an administrator account to manage PUB Connector.
          </p>
          <Link href="/login" className="btn-primary px-7">
            Go to Sign In
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Admin Console
          </span>
          <h1 className="text-3xl font-bold text-slate-900">
            PUB Connector Management
          </h1>
        </div>
        <button
          type="button"
          onClick={() => void loadData()}
          className="btn-secondary py-2 px-4 text-xs"
        >
          <FiRefreshCw className={loading ? "animate-spin" : ""} /> Refresh
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200">
        {(
          [
            ["overview", "Overview"],
            ["seniors", "Seniors"],
            ["opportunities", "Opportunities"],
            ["resources", "Resources"],
            ["applications", "Applications"],
          ] as [TabId, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              tab === id
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "overview" && stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { label: "Listed Seniors", value: stats.totalSeniors },
            { label: "Job Opportunities", value: stats.totalOpportunities },
            { label: "Learning Resources", value: stats.totalResources },
            { label: "Pending Applications", value: stats.pendingApplications },
            { label: "Total Applications", value: stats.totalApplications },
            { label: "Registered Users", value: stats.totalUsers },
          ].map((c) => (
            <div
              key={c.label}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {c.label}
              </p>
              <p className="text-3xl font-bold text-slate-900 mt-2">
                {c.value}
              </p>
            </div>
          ))}
        </div>
      )}

      {tab === "seniors" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900">
              Seniors Directory ({seniors.length})
            </h2>
            <button
              type="button"
              onClick={() => setSeniorModal(true)}
              className="btn-primary py-2 px-4 text-xs"
            >
              <FiPlus /> Add Senior
            </button>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Position</th>
                  <th className="py-3 px-4">Industry</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {seniors.map((s) => (
                  <tr key={s.id}>
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      {s.fullName}
                    </td>
                    <td className="py-3 px-4 text-slate-600">{s.position}</td>
                    <td className="py-3 px-4 text-slate-600">{s.industry}</td>
                    <td className="py-3 px-4 text-slate-600">{s.email}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => void handleDeleteSenior(s.id)}
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(tab === "opportunities" || tab === "resources" || tab === "applications") && (
        <AdminEntitiesManager
          activeTab={tab}
          opportunities={opportunities}
          resources={resources}
          applications={applications}
          onRefresh={loadData}
        />
      )}

      {seniorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-900">
                Add Senior Profile
              </h3>
              <button type="button" onClick={() => setSeniorModal(false)}>
                <FiX />
              </button>
            </div>
            <form onSubmit={handleAddSenior} className="space-y-3">
              <input
                required
                placeholder="Full name"
                value={seniorForm.fullName}
                onChange={(e) =>
                  setSeniorForm({ ...seniorForm, fullName: e.target.value })
                }
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Position"
                  value={seniorForm.position}
                  onChange={(e) =>
                    setSeniorForm({ ...seniorForm, position: e.target.value })
                  }
                  className="h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  placeholder="Industry"
                  value={seniorForm.industry}
                  onChange={(e) =>
                    setSeniorForm({ ...seniorForm, industry: e.target.value })
                  }
                  className="h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="email"
                  placeholder="Email"
                  value={seniorForm.email}
                  onChange={(e) =>
                    setSeniorForm({ ...seniorForm, email: e.target.value })
                  }
                  className="h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  placeholder="Batch (e.g. CSE Batch 12)"
                  value={seniorForm.batch}
                  onChange={(e) =>
                    setSeniorForm({ ...seniorForm, batch: e.target.value })
                  }
                  className="h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <input
                placeholder="Skills (comma-separated)"
                value={seniorForm.skills}
                onChange={(e) =>
                  setSeniorForm({ ...seniorForm, skills: e.target.value })
                }
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
              />
              <button type="submit" className="btn-primary w-full">
                Save Senior
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
