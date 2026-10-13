import type { Metadata, Viewport } from "next";
import "./globals.css";
import { clinicData } from "@/config/clinicData";

export const metadata: Metadata = {
  title: `${clinicData.name} | ${clinicData.tagline}`,
  description: clinicData.heroSubheadline,
  keywords: [
    "AP Dental Care",
    "Dental Clinic",
    "Teeth Cleaning",
    "Root Canal Treatment",
    "Clear Aligners",
    "Teeth Whitening",
    "Dental Implants",
    "Dentist Appointment",
  ],
  authors: [{ name: clinicData.name }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth antialiased">
      <body className="min-h-screen bg-[#FBF9F5] text-[#1A221F] selection:bg-[#0E291E] selection:text-[#FBF9F5] flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
