import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Alex Morgan — Full-Stack Engineer",
    template: "%s | Alex Morgan",
  },
  description:
    "Full-stack engineer specializing in scalable web applications, cloud infrastructure, and developer tooling. Based in San Francisco, CA.",
  keywords: ["software engineer", "full-stack", "react", "next.js", "python", "portfolio"],
  authors: [{ name: "Alex Morgan" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Alex Morgan Portfolio",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
