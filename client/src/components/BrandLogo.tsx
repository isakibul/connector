import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "dark" | "light";
  className?: string;
}

const sizeClasses = {
  sm: { box: "w-8 h-8 rounded-lg", icon: "w-4 h-4", text: "text-base" },
  md: { box: "w-9 h-9 rounded-xl", icon: "w-5 h-5", text: "text-lg" },
  lg: { box: "w-12 h-12 rounded-2xl", icon: "w-7 h-7", text: "text-3xl sm:text-4xl" },
};

const BrandLogo = ({
  size = "md",
  variant = "dark",
  className = "",
}: BrandLogoProps): React.JSX.Element => {
  const s = sizeClasses[size];
  const primaryText = variant === "light" ? "text-white" : "text-slate-900";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`${s.box} bg-gradient-to-br from-blue-600 to-indigo-700 text-white inline-flex items-center justify-center shadow-sm shadow-blue-600/25 shrink-0`}
      >
        <svg
          className={s.icon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="6" cy="7" r="2.5" />
          <circle cx="18" cy="7" r="2.5" />
          <circle cx="12" cy="17" r="2.5" />
          <path d="M8.2 8.2 10.6 14.8" />
          <path d="M15.8 8.2 13.4 14.8" />
          <path d="M8.5 7h7" />
        </svg>
      </span>
      <span className={`${s.text} font-bold tracking-tight leading-none ${primaryText}`}>
        PUB <span className="text-blue-600">Connector</span>
      </span>
    </span>
  );
};

export default BrandLogo;
