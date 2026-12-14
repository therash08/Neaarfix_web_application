import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { ToastProvider, TooltipProvider } from "@/components/ui";
import { THEME_INIT_SCRIPT } from "@/lib/theme-script";
import "./globals.css";

const newsreader = localFont({
  src: "./fonts/newsreader-latin-wght-normal.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-newsreader",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const figtree = localFont({
  src: "./fonts/figtree-latin-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-figtree",
  display: "swap",
  adjustFontFallback: "Arial",
});

const hindSiliguri = localFont({
  src: [
    {
      path: "./fonts/HindSiliguri-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/HindSiliguri-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/HindSiliguri-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/HindSiliguri-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-hind-siliguri",
  display: "swap",
  adjustFontFallback: "Arial",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "400 500",
  style: "normal",
  variable: "--font-jetbrains-mono",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: "Nearfix — Sylhet Home Services & Repair Booking",
    template: "%s · Nearfix",
  },
  description:
    "Find reliable help for everyday repairs, cleaning, electrical, plumbing, AC servicing, and home maintenance in Sylhet, Bangladesh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${figtree.variable} ${hindSiliguri.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-canvas text-fg-primary antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <TooltipProvider>
              <ToastProvider>{children}</ToastProvider>
            </TooltipProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
