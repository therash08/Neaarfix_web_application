import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AuthProvider } from "@/components/auth/auth-provider";
import { DemoMarketplaceProvider } from "@/components/demo/demo-marketplace-provider";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { MotionProvider } from "@/components/motion/motion-provider";
import { PreviewVersionBadge } from "@/components/release/preview-version-badge";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ToastProvider, TooltipProvider } from "@/components/ui";
import { getServerDeploymentInfo } from "@/config/release";
import { LANGUAGE_INIT_SCRIPT } from "@/i18n/config";
import { THEME_INIT_SCRIPT } from "@/lib/theme-script";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-plus-jakarta-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});

const dmSans = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-dm-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});

const notoSerifBengali = localFont({
  src: "./fonts/noto-serif-bengali-bengali-wght-normal.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-noto-serif-bengali",
  display: "swap",
  adjustFontFallback: false,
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
  weight: "400 600",
  style: "normal",
  variable: "--font-jetbrains-mono",
  display: "swap",
  adjustFontFallback: false,
});

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ||
  "https://neaarfix-web-application.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: "NearFix — Sylhet Home Services & Repair Marketplace",
    template: "%s · NearFix",
  },
  description:
    "Location-based home service marketplace for Sylhet City, Bangladesh. Book trusted electrical, plumbing, AC servicing, cleaning, and appliance repair.",
  applicationName: "NearFix",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_BD",
    siteName: "NearFix",
    title: "NearFix — Sylhet Home Services & Repair Marketplace",
    description:
      "Discover and book electrical, plumbing, AC servicing, cleaning, carpentry, and appliance repair services in Sylhet City, Bangladesh.",
    url: APP_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "NearFix — Sylhet Home Services & Repair Marketplace",
    description:
      "Home maintenance, repair, cleaning, and installation services for Sylhet City, Bangladesh.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const deployment = getServerDeploymentInfo();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${notoSerifBengali.variable} ${hindSiliguri.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LANGUAGE_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-canvas text-fg-primary antialiased">
        <MotionProvider>
          <ThemeProvider>
            <LanguageProvider>
              <AuthProvider>
                <DemoMarketplaceProvider>
                  <TooltipProvider>
                    <ToastProvider>
                      {children}
                      <PreviewVersionBadge environment={deployment.environment} />
                    </ToastProvider>
                  </TooltipProvider>
                </DemoMarketplaceProvider>
              </AuthProvider>
            </LanguageProvider>
          </ThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
