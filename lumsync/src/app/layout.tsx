import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "LÜMSYNC — Modern Web Development & Support",
    template: "%s · LÜMSYNC",
  },
  description:
    "We build fast, accessible websites and web apps with modern stacks. From MVP to scale, with ongoing support.",
  metadataBase: new URL("https://lumsync.dev"),
  openGraph: {
    title: "LÜMSYNC — Modern Web Development & Support",
    description:
      "We build fast, accessible websites and web apps with modern stacks. From MVP to scale, with ongoing support.",
    url: "https://lumsync.dev",
    siteName: "LÜMSYNC",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LÜMSYNC — Modern Web Development & Support",
    description:
      "We build fast, accessible websites and web apps with modern stacks. From MVP to scale, with ongoing support.",
  },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased subtle-gradient`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
