"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Confetti from "react-confetti";
import { MdPlayArrow } from "react-icons/md";
import HashLoader from "react-spinners/HashLoader";

export default function IntroPage(): React.JSX.Element {
  const router = useRouter();
  const [showConfetti, setShowConfetti] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [windowSize, setWindowSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const updateSize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const handleEnterCommunity = () => {
    setShowConfetti(false);
    router.push("/vision");
  };

  if (loading) {
    return (
      <div className="app h-screen flex justify-center items-center">
        <HashLoader size={50} color="#4285F4" loading={loading} />
      </div>
    );
  }

  return (
    <div className="app h-screen flex flex-col justify-center items-center font-righteous px-4 text-center">
      {showConfetti && windowSize.width > 0 && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={40}
          gravity={0.1}
        />
      )}
      <img className="w-2/3 lg:w-1/3" src="/logo.png" alt="ConnectPUB Logo" />
      <p className="text-[#333333] md:text-2xl mt-2">
        Upskill By Harnessing the Power of Community!
      </p>
      <button
        type="button"
        onClick={handleEnterCommunity}
        className="mt-4 text-[20px] text-[#333333] rounded-md bg-white font-semibold border px-[20px] py-[10px] md:px-[40px] md:py-[15px] lg:px-[60px] lg:py-[20px] hover:bg-[#4285F4] hover:text-white flex items-center transition delay-150 ease-in-out cursor-pointer"
      >
        Enter The Community <MdPlayArrow className="text-2xl mt-1" />
      </button>
    </div>
  );
}
