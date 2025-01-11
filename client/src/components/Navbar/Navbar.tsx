"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import navContent from "./NavContent";
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { TiArrowSortedDown } from "react-icons/ti";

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
      if (window.innerWidth > 767) {
        setNavOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <nav className="font-righteous z-10">
      <div className="flex justify-between items-center px-6 md:px-20 py-2 mt-2">
        <div>
          <Link href="/">
            <img className="w-40" src="/logo.png" alt="ConnectPUB logo" />
          </Link>
        </div>
        <div className="md:hidden">
          <button
            type="button"
            aria-label="Open menu"
            className="text-5xl p-3 text-[#333333] rounded-full hover:outline-white ease-out duration-300"
            onClick={() => setNavOpen(!navOpen)}
          >
            <IoMdMenu />
          </button>
        </div>
        <div className="hidden md:flex gap-6 items-center">
          <ul className="hidden md:flex gap-8 mr-4 text-xl">
            {navContent.map((item, idx) => (
              <li
                key={idx}
                className="relative ease-in duration-200 cursor-pointer text-[#333333]"
              >
                {pathname === item.path && (
                  <TiArrowSortedDown className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-[#333333] text-[25px]" />
                )}
                <Link href={item.path}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {navOpen && (
        <div className="mobile-nav text-2xl flex flex-col gap-8 justify-center items-center text-center fixed inset-0 bg-white z-50">
          <ul className="flex flex-col gap-8 text-xl font-semibold">
            {navContent.map((item, idx) => (
              <li
                key={idx}
                className="ease-in duration-200 cursor-pointer text-[#333333] hover:text-gray"
              >
                <Link href={item.path} onClick={() => setNavOpen(false)}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
          <button
            type="button"
            aria-label="Close menu"
            className="text-4xl"
            onClick={() => setNavOpen(false)}
          >
            <IoClose />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
