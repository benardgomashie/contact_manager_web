import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Contact Formatter Pro — Clean & Export Contact Lists",
  description:
    "Import messy contact lists from CSV or Excel, clean and standardize every phone number, remove duplicates, filter by country, and export campaign-ready data. Free on Android.",
  openGraph: {
    title: "Contact Formatter Pro",
    description: "Turn messy contact lists into campaign-ready data — in seconds.",
    siteName: "Contact Formatter Pro",
    images: [{ url: "/logo.png", width: 512, height: 512 }],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-full flex flex-col`}>{children}</body>
    </html>
  );
}
