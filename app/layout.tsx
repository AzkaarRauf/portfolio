import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Azkaar Rauf Khatib | Fullstack JavaScript Developer",
  description:
    "Building scalable, high-performance SaaS and web applications using Next.js, React, Node.js, and modern cloud architecture.",
  keywords: [
    "Next.js Developer",
    "React Developer",
    "Fullstack Developer",
    "JavaScript Developer",
    "Node.js Developer",
    "Web Developer",
    "SaaS Development",
  ],
  authors: [{ name: "Azkaar Rauf Khatib" }],
  openGraph: {
    title: "Azkaar Rauf Khatib | Fullstack JavaScript Developer",
    description:
      "Building scalable, high-performance SaaS and web applications using Next.js, React, Node.js, and modern cloud architecture.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Azkaar Rauf Khatib | Fullstack JavaScript Developer",
    description:
      "Building scalable, high-performance SaaS and web applications using Next.js, React, Node.js, and modern cloud architecture.",
  },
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
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
