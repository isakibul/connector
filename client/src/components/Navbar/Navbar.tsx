"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import navContent from "./NavContent";
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";

const Navbar = (): React.JSX.Element => {
  const [navOpen, setNavOpen] = useState<boolean>(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "visible";
    return () => {
      document.body.style.overflow = "visible";
    };
  }, [navOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setNavOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 h-[72px]">
          <Link href="/" className="flex items-center gap-2.5">
            <img className="h-9 w-auto" src="/logo.png" alt="ConnectPUB" />
          </Link>

          <nav className="hidden lg:flex items-center gap-2">
            {navContent.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-slate-900"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {item.title}
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-4 right-4 h-[2.5px] rounded-full bg-blue-600" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link href="/vision/from-page" className="btn-secondary py-2 px-4 text-xs">
              Join Community
            </Link>
            <Link href="/login" className="btn-primary py-2 px-4 text-xs">
              Sign In
            </Link>
          </div>

          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setNavOpen(true)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200 bg-white text-slate-800 text-2xl"
          >
            <IoMdMenu />
          </button>
        </div>
      </header>

      {navOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-sm"
            onClick={() => setNavOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-dvh w-[82%] max-w-[320px] bg-white shadow-2xl border-l border-slate-200 flex flex-col justify-between p-5 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <Link href="/" onClick={() => setNavOpen(false)}>
                  <img className="h-8 w-auto" src="/logo.png" alt="ConnectPUB" />
                </Link>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setNavOpen(false)}
                  className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-700"
                >
                  <IoClose />
                </button>
              </div>
              <ul className="mt-5 space-y-1.5">
                {navContent.map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <li key={item.path}>
                      <Link
                        href={item.path}
                        onClick={() => setNavOpen(false)}
                        className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                          isActive
                            ? "bg-blue-50 text-blue-700"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <Link
                href="/vision/from-page"
                onClick={() => setNavOpen(false)}
                className="btn-secondary w-full"
              >
                Join Community
              </Link>
              <Link
                href="/login"
                onClick={() => setNavOpen(false)}
                className="btn-primary w-full"
              >
                Sign In
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

export default Navbar;
