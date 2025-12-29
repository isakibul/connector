import React from "react";
import Link from "next/link";

const Footer = (): React.JSX.Element => {
  return (
    <footer className="mt-auto bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div className="text-center sm:text-left">
          <p className="font-bold text-white text-base">PUB Connector</p>
          <p className="text-xs text-slate-400 mt-0.5">
            Bridging Pundra University students with experienced seniors &amp; alumni.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-400">
          <Link href="/vision" className="hover:text-white transition-colors">
            Vision
          </Link>
          <Link href="/explore" className="hover:text-white transition-colors">
            Explore
          </Link>
          <Link href="/opportunities" className="hover:text-white transition-colors">
            Opportunities
          </Link>
          <Link href="/connect" className="hover:text-white transition-colors">
            Connect
          </Link>
          <Link href="/vision/from-page" className="hover:text-white transition-colors">
            Join
          </Link>
        </div>
        <p className="text-xs text-slate-500">
          &copy; {new Date().getFullYear()} PUB Connector. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
