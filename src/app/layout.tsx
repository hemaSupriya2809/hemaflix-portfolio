import type { Metadata } from "next";
import { Cinzel, Cormorant_Garamond, Inter } from "next/font/google";
import "@/styles/globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hema Supriya T — The Grand Theatre | Software Engineer",
  description:
    "The cinematic portfolio of Hema Supriya T — Full Stack Software Engineer. A luxury theatre experience showcasing her journey, projects and skills.",
  keywords: [
    "Hema Supriya",
    "Software Engineer",
    "Full Stack Developer",
    "Portfolio",
    "Node.js",
    "JavaScript",
    "Java",
    "MongoDB",
  ],
  authors: [{ name: "Hema Supriya T" }],
  openGraph: {
    title: "Hema Supriya T — The Grand Theatre",
    description:
      "A cinematic theatre experience showcasing the software engineering journey of Hema Supriya T.",
    type: "website",
    url: "https://hemasupriya.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hema Supriya T — The Grand Theatre",
    description:
      "A cinematic theatre experience — Full Stack Software Engineer Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cormorant.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
