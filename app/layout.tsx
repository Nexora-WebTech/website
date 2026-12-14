import type { Metadata } from "next";
import { Crimson_Pro, Commissioner, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const commissioner = Commissioner({
  variable: "--font-commissioner",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const splineSansMono = Spline_Sans_Mono({
  variable: "--font-spline-sans-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Nexora WebTech — Creative Technology Studio",
  description:
    "We design and develop thoughtful digital experiences, powerful websites and technology that help businesses move forward.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${crimsonPro.variable} ${commissioner.variable} ${splineSansMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-body selection:bg-soft-lavender selection:text-on-soft-lavender">
        {children}
      </body>
    </html>
  );
}
