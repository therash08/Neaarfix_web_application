import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ||
  "https://neaarfix-web-application.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/",
          "/customer",
          "/customer/",
          "/dashboard",
          "/dashboard/",
          "/provider",
          "/provider/",
          "/technician",
          "/technician/",
          "/login",
          "/login/",
          "/register",
          "/register/",
          "/forgot-password",
          "/reset-password",
          "/verify-email",
          "/verify-otp",
          "/verify-phone",
          "/forbidden",
          "/dev",
          "/dev/",
          "/api/",
          "/*?debugCards=*",
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
