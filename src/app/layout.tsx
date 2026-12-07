import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import PageTransition from "@/components/ui/PageTransition";
import NeonIntro from "@/components/ui/NeonIntro";
import DeferredUI from "@/components/ui/DeferredUI";
import "./globals.css";

import SceneWrapper from "@/components/three/SceneWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arnavdoms.tech"),
  title: "Arnav Domalwar — Electronics & CS Engineer",
  description:
    "Interactive 3D portfolio of Arnav Domalwar showcasing expertise in IoT, Embedded Systems, Robotics, AI/ML & Computer Vision, Full-Stack Web Development, and 3D CAD.",
  keywords: [
    "Arnav Domalwar",
    "IoT",
    "Embedded Systems",
    "Robotics",
    "AI/ML",
    "Computer Vision",
    "Full-Stack",
    "ESP32",
    "Portfolio",
  ],
  openGraph: {
    title: "Arnav Domalwar — Electronics & CS Engineer",
    description:
      "Interactive 3D portfolio showcasing IoT, Embedded Systems, Robotics, AI/ML & Computer Vision, and Full-Stack projects.",
    url: "https://arnavdoms.tech",
    siteName: "Arnav Domalwar Portfolio",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body style={{ backgroundColor: "#0a0a0f", color: "#e2e8f0" }} className="bg-[#0a0a0f] text-slate-200 scanlines">
        <NeonIntro />
        <NoiseOverlay />
        <DeferredUI />
        <SceneWrapper />
        <main className="relative z-10 w-full min-h-screen flex flex-col">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
      </body>
    </html>
  );
}

