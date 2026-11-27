import type { Metadata, Viewport } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { clinicData } from "@/config/clinicData";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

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
    <html
      lang="en"
      className={`${newsreader.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF8F4] text-[#16211D] selection:bg-[#183D2E] selection:text-[#FAF8F4] flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
