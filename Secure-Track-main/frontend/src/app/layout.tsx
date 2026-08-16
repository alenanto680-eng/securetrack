import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import RightFloatingSidebar from "@/components/RightFloatingSidebar";
import LeftFloatingWhatsApp from "@/components/LeftFloatingWhatsApp";
import SplashCursor from "@/components/SplashCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Secure Track - IT Solutions & Printer Services",
  description: "Secure Track specializes in printer and laptop repairs, offering expert diagnostics and support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative`}
      >
        <SplashCursor />
        {children}
        <LeftFloatingWhatsApp />
        <RightFloatingSidebar />
      </body>
    </html>
  );
}
