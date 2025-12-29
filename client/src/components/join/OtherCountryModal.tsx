"use client";

import React from "react";
import Link from "next/link";

interface OtherCountryModalProps {
  isOpen: boolean;
  onRequestClose: () => void;
}

const OtherCountryModal = ({
  isOpen,
  onRequestClose,
}: OtherCountryModalProps): React.JSX.Element | null => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-xl max-w-md w-full p-8 text-center shadow-xl space-y-4">
        <p className="text-lg font-semibold text-[#333333]">
          Thank you for your interest in joining PUB Connector!
        </p>
        <p className="text-sm text-gray">
          We will review your details and reach out soon.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onRequestClose}
            className="px-5 py-2 border border-gray/30 rounded text-sm"
          >
            Close
          </button>
          <Link
            href="/vision"
            className="px-5 py-2 bg-[#308391] text-white rounded text-sm"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OtherCountryModal;
