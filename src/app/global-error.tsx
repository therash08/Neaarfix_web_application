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
          backgroundColor: "#faf9f6",
          color: "#202124",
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
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#176b52",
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
              color: "#60646c",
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
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#176b52",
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
                borderRadius: "8px",
                border: "1px solid #dcdad5",
                backgroundColor: "#ffffff",
                color: "#202124",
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
