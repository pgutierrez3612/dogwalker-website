import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Priscilla's Premium Pet Care | Dog Walking & Pet Sitting in Fresh Meadows, Queens NY",
  description: "Professional dog walking and pet sitting services in Fresh Meadows, Queens NY. Veteran dog owner with genuine love for all animals. Book your premium pet care service today!",
  keywords: "dog walking, pet sitting, Fresh Meadows, Queens NY, cat care, pet care, dog walker, pet sitter",
  authors: [{ name: "Priscilla's Premium Pet Care" }],
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: "Priscilla's Premium Pet Care",
    description: "Premium dog walking & pet sitting services in Fresh Meadows, Queens NY",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
