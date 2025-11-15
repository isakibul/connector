"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import navContent from "./NavContent";
import { useAuth } from "../../context/AuthContext";
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { FiChevronDown, FiLogOut, FiShield } from "react-icons/fi";

const Navbar = (): React.JSX.Element => {
  const [navOpen, setNavOpen] = useState<boolean>(false);
  const [profileOpen, setProfileOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setProfileOpen(false);
    setNavOpen(false);
    if (pathname?.startsWith("/admin")) {
      router.push("/vision");
    }
  };

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "visible";
    return () => {
      document.body.style.overflow = "visible";
    };
  }, [navOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setNavOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleResize);
    };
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
            <Link
              href="/vision/from-page"
              className="btn-secondary py-2 px-4 text-xs"
            >
              Join Community
            </Link>

            {user ? (
              <div ref={dropdownRef} className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((p) => !p)}
                  className="inline-flex items-center gap-2 h-10 pl-1.5 pr-3 rounded-xl bg-white border border-slate-200 hover:border-blue-400 transition-colors"
                >
                  <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-bold inline-flex items-center justify-center">
                    {user.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="text-xs font-semibold text-slate-900 max-w-[96px] truncate">
                    {user.name.split(" ")[0]}
                  </span>
                  <FiChevronDown
                    className={`text-sm text-slate-500 transition-transform ${
                      profileOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white border border-slate-200 shadow-xl p-2 z-50">
                    <div className="px-3 py-2 border-b border-slate-100 mb-1">
                      <p className="text-sm font-bold text-slate-900 truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {user.email}
                      </p>
                    </div>
                    {user.role === "ADMIN" && (
                      <Link
                        href="/admin"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
                      >
                        <FiShield /> Admin Dashboard
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <FiLogOut /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="btn-primary py-2 px-4 text-xs">
                Sign In
              </Link>
            )}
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
                {user?.role === "ADMIN" && (
                  <li>
                    <Link
                      href="/admin"
                      onClick={() => setNavOpen(false)}
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50/70"
                    >
                      <FiShield /> Admin Dashboard
                    </Link>
                  </li>
                )}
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
              {user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full py-2.5 rounded-xl border border-red-200 text-red-600 text-sm font-semibold hover:bg-red-50"
                >
                  Sign Out ({user.name.split(" ")[0]})
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setNavOpen(false)}
                  className="btn-primary w-full"
                >
                  Sign In
                </Link>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

export default Navbar;
