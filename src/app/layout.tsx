import "./globals.css";

import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

const interSans = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Compress PDF Online - Fast, Free & Secure | FizPDF",
  description: 'Reduce the file size of your PDF documents without losing quality. Our secure, browser-based tool ensures your files stay private.',
  keywords: ['PDF compressor', 'reduce PDF size', 'shrink PDF', 'online PDF optimizer'],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="apple-mobile-web-app-title" content="FizPDF" />
      </head>
      <body className={`${interSans.variable} antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
