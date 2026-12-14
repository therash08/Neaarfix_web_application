import * as React from "react";
import { PublicHeader } from "./public-header";
import { PublicFooter } from "./public-footer";
import { PublicShellProvider } from "./public-shell-context";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <PublicShellProvider>
      <div className="flex min-h-screen flex-col bg-canvas text-fg-primary">
        <PublicHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <PublicFooter />
      </div>
    </PublicShellProvider>
  );
}
