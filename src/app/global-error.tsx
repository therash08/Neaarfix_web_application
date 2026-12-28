"use client";

import * as React from "react";
import Link from "next/link";

/**
 * Root-level recoverable error boundary.
 * Never exposes stack traces or internal server details.
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fbf6ed",
          color: "#172b43",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
        }}
      >
        <main style={{ maxWidth: "440px", textAlign: "center" }}>
          <p
            style={{
              margin: 0,
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#2458ac",
            }}
          >
            NearFix
          </p>
          <h1
            style={{
              margin: "12px 0 8px",
              fontSize: "26px",
              fontWeight: 600,
              lineHeight: 1.25,
            }}
          >
            Something went wrong
          </h1>
          <p
            style={{
              margin: "0 0 24px",
              fontSize: "15px",
              lineHeight: 1.6,
              color: "#566475",
            }}
          >
            An unexpected error interrupted this page. Your saved demo bookings
            and preferences were not affected.
          </p>
          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              type="button"
              onClick={() => reset()}
              style={{
                cursor: "pointer",
                borderRadius: "11px",
                border: "none",
                backgroundColor: "#2458ac",
                color: "#ffffff",
                padding: "10px 20px",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                borderRadius: "11px",
                border: "1px solid #dfd6c7",
                backgroundColor: "#fffdf9",
                color: "#172b43",
                padding: "10px 20px",
                fontSize: "14px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Return home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
