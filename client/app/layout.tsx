import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MyProvider } from "../src/context/AppContext";
import { AuthProvider } from "../src/context/AuthContext";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PUB Connector — Pundra University Mentorship & Alumni Network",
    template: "%s | PUB Connector",
  },
  description:
    "Connect with Pundra University seniors, alumni mentors, curated learning tracks, and campus career opportunities.",
  keywords: [
    "PUB Connector",
    "Pundra University",
    "alumni network",
    "student mentorship",
    "campus opportunities",
    "learning resources",
  ],
  openGraph: {
    title: "PUB Connector — Pundra University Mentorship & Alumni Network",
    description:
      "Connect with Pundra University seniors, alumni mentors, curated learning tracks, and campus career opportunities.",
    type: "website",
    siteName: "PUB Connector",
  },
  twitter: {
    card: "summary_large_image",
    title: "PUB Connector — Pundra University Mentorship & Alumni Network",
    description:
      "Connect with Pundra University seniors, alumni mentors, curated learning tracks, and campus career opportunities.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-[#f8fafc] text-[#0f172a]">
        <AuthProvider>
          <MyProvider>{children}</MyProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
