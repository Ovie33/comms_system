import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "University Communication System",
  description:
    "A comprehensive communication platform for students, lecturers, and administrators to stay connected and informed within the university community.",
  keywords: [
    "university",
    "communication",
    "student portal",
    "announcements",
    "courses",
  ],
  authors: [{ name: "University IT Department" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider defaultTheme="light" storageKey="uni-comms-theme">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
