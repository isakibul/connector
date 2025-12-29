import React from "react";
import Link from "next/link";

export default function NotFoundPage(): React.JSX.Element {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-6">
      <div className="bg-white rounded-3xl p-10 border border-slate-200 shadow-sm text-center max-w-md w-full">
        <p className="text-5xl font-bold text-blue-600 mb-2">404</p>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          The PUB Connector page you are looking for does not exist.
        </p>
        <Link href="/vision" className="btn-primary px-7">
          Back to PUB Connector
        </Link>
      </div>
    </main>
  );
}
