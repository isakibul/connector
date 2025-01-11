import type { Metadata } from "next";
import { Righteous, Rubik } from "next/font/google";
import "./globals.css";
import { MyProvider } from "../src/context/AppContext";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik-google",
  display: "swap",
});

const righteous = Righteous({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-righteous-google",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ConnectPUB — Upskill By Harnessing the Power of Community",
  description:
    "Online directory bridging Pundra University juniors with experienced seniors and alumni across tech and industry domains.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${rubik.variable} ${righteous.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MyProvider>{children}</MyProvider>
      </body>
    </html>
  );
}
