import { ClerkProvider } from "@clerk/nextjs";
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

// Applies the saved (or system) theme while the HTML is parsed, before the
// first paint, so dark-mode visitors don't see a flash of the light theme.
// Keep the logic in sync with applyStoredTheme in components/ThemeToggle.tsx.
const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem("nexora-theme");var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${crimsonPro.variable} ${commissioner.variable} ${splineSansMono.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-body selection:bg-soft-lavender selection:text-on-soft-lavender">
        <ClerkProvider>{children}</ClerkProvider>
      </body>
    </html>
  );
}
