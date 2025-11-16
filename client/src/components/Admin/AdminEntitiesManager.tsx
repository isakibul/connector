"use client";

import React, { FormEvent, useState } from "react";
import { FiPlus, FiTrash2, FiX } from "react-icons/fi";
import api from "../../lib/api";

export interface AdminOpportunity {
  id: number;
  title: string;
  companyName: string;
  location: string;
  jobType: string;
  experience: string;
  deadline: string;
  link: string;
}

export interface AdminResource {
  id: number;
  title: string;
  icon: string;
  details: string;
  connection: string;
  certificateType: string;
  link: string;
}

export interface AdminApplication {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  city: string;
  involvement: string;
  specialties: string;
  referral: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

interface AdminEntitiesManagerProps {
  activeTab: "opportunities" | "resources" | "applications";
  opportunities: AdminOpportunity[];
  resources: AdminResource[];
  applications: AdminApplication[];
  onRefresh: () => Promise<void>;
}

export default function AdminEntitiesManager({
  activeTab,
  opportunities,
  resources,
  applications,
  onRefresh,
}: AdminEntitiesManagerProps): React.JSX.Element {
  const [oppModal, setOppModal] = useState(false);
  const [oppForm, setOppForm] = useState({
    title: "",
    companyName: "",
    location: "",
    jobType: "Full-time",
    experience: "",
    deadline: "",
    link: "",
  });

  const [resModal, setResModal] = useState(false);
  const [resForm, setResForm] = useState({
    title: "",
    certificateType: "FOUNDATIONAL",
    details: "",
    connection: "",
    link: "",
  });

  const handleCreateOpp = async (e: FormEvent) => {
    e.preventDefault();
    await api.post("/api/opportunities", oppForm);
    setOppModal(false);
    setOppForm({
      title: "",
      companyName: "",
      location: "",
      jobType: "Full-time",
      experience: "",
      deadline: "",
      link: "",
    });
    await onRefresh();
  };

  const handleDeleteOpp = async (id: number) => {
    if (!window.confirm("Delete this opportunity?")) return;
    await api.delete(`/api/opportunities/${id}`);
    await onRefresh();
  };

  const handleCreateRes = async (e: FormEvent) => {
    e.preventDefault();
    await api.post("/api/resources", resForm);
    setResModal(false);
    setResForm({
      title: "",
      certificateType: "FOUNDATIONAL",
      details: "",
      connection: "",
      link: "",
    });
    await onRefresh();
  };

  const handleDeleteRes = async (id: number) => {
    if (!window.confirm("Delete this learning resource?")) return;
    await api.delete(`/api/resources/${id}`);
    await onRefresh();
  };

  const handleAppStatus = async (
    id: number,
    status: AdminApplication["status"]
  ) => {
    await api.patch(`/api/applications/${id}/status`, { status });
    await onRefresh();
  };

  const handleDeleteApp = async (id: number) => {
    if (!window.confirm("Delete this application?")) return;
    await api.delete(`/api/applications/${id}`);
    await onRefresh();
  };

  if (activeTab === "opportunities") {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900">
            Opportunities ({opportunities.length})
          </h2>
          <button
            type="button"
            onClick={() => setOppModal(true)}
            className="btn-primary py-2 px-4 text-xs"
          >
            <FiPlus /> Post Opportunity
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Deadline</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {opportunities.map((o) => (
                <tr key={o.id}>
                  <td className="py-3 px-4 font-semibold text-slate-900">
                    {o.title}
                  </td>
                  <td className="py-3 px-4 text-slate-600">{o.companyName}</td>
                  <td className="py-3 px-4 text-slate-600">{o.location}</td>
                  <td className="py-3 px-4 text-slate-600">{o.deadline}</td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => void handleDeleteOpp(o.id)}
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

        {oppModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg text-slate-900">
                  Post Opportunity
                </h3>
                <button type="button" onClick={() => setOppModal(false)}>
                  <FiX />
                </button>
              </div>
              <form onSubmit={handleCreateOpp} className="space-y-3">
                <input
                  required
                  placeholder="Job title"
                  value={oppForm.title}
                  onChange={(e) =>
                    setOppForm({ ...oppForm, title: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  placeholder="Company name"
                  value={oppForm.companyName}
                  onChange={(e) =>
                    setOppForm({ ...oppForm, companyName: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Location"
                    value={oppForm.location}
                    onChange={(e) =>
                      setOppForm({ ...oppForm, location: e.target.value })
                    }
                    className="h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                  <input
                    required
                    placeholder="Deadline"
                    value={oppForm.deadline}
                    onChange={(e) =>
                      setOppForm({ ...oppForm, deadline: e.target.value })
                    }
                    className="h-10 px-3 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <input
                  required
                  type="url"
                  placeholder="Application link (https://...)"
                  value={oppForm.link}
                  onChange={(e) =>
                    setOppForm({ ...oppForm, link: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
                <button type="submit" className="btn-primary w-full">
                  Publish Job
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (activeTab === "resources") {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-900">
            Learning Resources ({resources.length})
          </h2>
          <button
            type="button"
            onClick={() => setResModal(true)}
            className="btn-primary py-2 px-4 text-xs"
          >
            <FiPlus /> Add Resource
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resources.map((r) => (
            <div
              key={r.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 flex justify-between items-start gap-4"
            >
              <div>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-700">
                  {r.certificateType}
                </span>
                <h3 className="font-bold text-slate-900 mt-1">{r.title}</h3>
                <p className="text-xs text-slate-500 mt-1">{r.details}</p>
              </div>
              <button
                type="button"
                onClick={() => void handleDeleteRes(r.id)}
                className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 shrink-0"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>

        {resModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg text-slate-900">
                  Add Learning Resource
                </h3>
                <button type="button" onClick={() => setResModal(false)}>
                  <FiX />
                </button>
              </div>
              <form onSubmit={handleCreateRes} className="space-y-3">
                <input
                  required
                  placeholder="Resource title"
                  value={resForm.title}
                  onChange={(e) =>
                    setResForm({ ...resForm, title: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  placeholder="Certificate type (e.g. FOUNDATIONAL)"
                  value={resForm.certificateType}
                  onChange={(e) =>
                    setResForm({ ...resForm, certificateType: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
                <textarea
                  required
                  rows={2}
                  placeholder="Short description"
                  value={resForm.details}
                  onChange={(e) =>
                    setResForm({ ...resForm, details: e.target.value })
                  }
                  className="w-full p-3 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  type="url"
                  placeholder="Course URL (https://...)"
                  value={resForm.link}
                  onChange={(e) =>
                    setResForm({ ...resForm, link: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 text-sm"
                />
                <button type="submit" className="btn-primary w-full">
                  Add Resource
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-slate-900">
        Community Join Applications ({applications.length})
      </h2>
      {applications.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 text-center text-sm text-slate-500 border border-slate-200">
          No community applications yet.
        </div>
      ) : (
        <div className="space-y-3">
          {applications.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 flex flex-wrap justify-between items-start gap-4"
            >
              <div>
                <p className="font-bold text-slate-900">
                  {app.firstName} {app.lastName}{" "}
                  <span className="text-xs font-normal text-slate-500">
                    ({app.email} · {app.city})
                  </span>
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  <strong>Involvement:</strong> {app.involvement} ·{" "}
                  <strong>Specialties:</strong> {app.specialties}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={app.status}
                  onChange={(e) =>
                    void handleAppStatus(
                      app.id,
                      e.target.value as AdminApplication["status"]
                    )
                  }
                  className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs font-bold"
                >
                  <option value="PENDING">PENDING</option>
                  <option value="APPROVED">APPROVED</option>
                  <option value="REJECTED">REJECTED</option>
                </select>
                <button
                  type="button"
                  onClick={() => void handleDeleteApp(app.id)}
                  className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
