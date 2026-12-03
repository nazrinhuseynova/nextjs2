import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist } from "next/font/google";

import Navbar from "@/components/Navbar";
import Container from "@/components/ui/Container";

import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: {
    default: "GlowBeauty",
    template: "%s | GlowBeauty",
  },
  description: "Makeup, skin care and fragrances marketplace",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <Navbar />

        <main className="flex-1 py-8">
          <Container>{children}</Container>
        </main>

        <footer className="border-t border-line bg-white py-8">
          <Container>
            <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
              <p>GlowBeauty © 2026</p>
              <p>Built with Next.js & React</p>
            </div>
          </Container>
        </footer>
      </body>
    </html>
  );
}