import React from "react";
import Link from "next/link";

export default function ThankYouPage(): React.JSX.Element {
  return (
    <div className="min-h-[65vh] flex flex-col justify-center items-center text-center px-6 py-16 font-rubik">
      <h1 className="font-righteous text-3xl text-[#333333] mb-4">
        Thank you for completing your registration!
      </h1>
      <p className="text-gray max-w-lg mb-8">
        Thank you for joining <strong>PUB Connector</strong>. We will review your
        details and get back to you soon.
      </p>
      <Link
        href="/vision"
        className="px-8 py-3 bg-[#308391] text-white font-semibold rounded hover:opacity-90 transition"
      >
        Back to Home
      </Link>
    </div>
  );
}
