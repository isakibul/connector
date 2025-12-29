"use client";

import React, { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiShield, FiUser } from "react-icons/fi";
import api, { extractApiError } from "../../../src/lib/api";
import { AuthUser, useAuth } from "../../../src/context/AuthContext";
import BrandLogo from "../../../src/components/BrandLogo";

const DEMO_ACCOUNTS = [
  {
    label: "Admin",
    email: "admin@connectpub.edu",
    password: "Admin@12345",
    icon: <FiShield />,
  },
  {
    label: "Student",
    email: "student@connectpub.edu",
    password: "Student@12345",
    icon: <FiUser />,
  },
];

export default function LoginPage(): React.JSX.Element {
  const router = useRouter();
  const { user, hydrated, setSession } = useAuth();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (hydrated && user) {
      router.replace(user.role === "ADMIN" ? "/admin" : "/connect");
    }
  }, [hydrated, user, router]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post<{
        data: { token: string; user: AuthUser };
      }>("/api/auth/login", { email: email.trim(), password });
      const { token, user: loggedInUser } = response.data.data;
      setSession(token, loggedInUser);
      router.push(loggedInUser.role === "ADMIN" ? "/admin" : "/connect");
    } catch (err) {
      setError(extractApiError(err, "Invalid email or password."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-md mx-auto px-6 py-16">
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
        <div className="text-center mb-7">
          <div className="mb-4 flex justify-center">
            <BrandLogo size="md" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Sign In</h1>
          <p className="text-xs text-slate-500 mt-1">
            Access your PUB Connector student or admin account.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@connectpub.edu"
              className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full py-3"
          >
            {submitting ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-100 space-y-4 text-center text-xs text-slate-500">
          <p>
            New to PUB Connector?{" "}
            <Link
              href="/register"
              className="font-semibold text-blue-600 hover:underline"
            >
              Create an account
            </Link>
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Quick Demo Fill
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.label}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword(acc.password);
                  }}
                  className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800 hover:border-blue-400 transition-colors"
                >
                  <span className="text-blue-600">{acc.icon}</span>
                  {acc.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
