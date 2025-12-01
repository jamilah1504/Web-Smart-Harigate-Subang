// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "@/components/custom/BottomNav";
import { usePathname } from "next/navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Subang AR & Marketplace",
  description: "Jelajahi Subang dengan AR dan belanja oleh-oleh",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <div className="pb-20">{children}</div>
        {/* Sembunyikan BottomNav di halaman AR */}
        {!(
          typeof window !== "undefined" &&
          window.location.pathname.startsWith("/ar")
        ) && <BottomNav />}
      </body>
    </html>
  );
}
