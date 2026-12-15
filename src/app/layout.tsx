import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AuthProvider } from "@/components/auth/auth-provider";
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
  weight: "400 800",
  style: "normal",
  variable: "--font-plus-jakarta",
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
  weight: "400 600",
  style: "normal",
  variable: "--font-jetbrains-mono",
  display: "swap",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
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
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#123B67" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1220" },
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
      className={`${plusJakartaSans.variable} ${hindSiliguri.variable} ${jetbrainsMono.variable}`}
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
                <TooltipProvider>
                  <ToastProvider>
                    {children}
                    <PreviewVersionBadge environment={deployment.environment} />
                  </ToastProvider>
                </TooltipProvider>
              </AuthProvider>
            </LanguageProvider>
          </ThemeProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
