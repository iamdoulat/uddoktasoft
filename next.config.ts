import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

const cspDirectives = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://embed.tawk.to https://*.tawk.to https://cdn.jsdelivr.net https://www.vbt.io https://*.vbt.io https://app.vbout.com https://*.vbout.com https://my.bipsms.com`,
  "style-src 'self' 'unsafe-inline' https://embed.tawk.to https://*.tawk.to https://fonts.googleapis.com https://www.vbt.io https://*.vbt.io https://app.vbout.com https://*.vbout.com https://my.bipsms.com",
  "font-src 'self' data: https://fonts.gstatic.com https://embed.tawk.to https://*.tawk.to https://www.vbt.io https://*.vbt.io https://*.vbout.com https://my.bipsms.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self' https://embed.tawk.to https://*.tawk.to wss://*.tawk.to https://www.vbt.io https://*.vbt.io https://app.vbout.com https://*.vbout.com https://my.bipsms.com wss://my.bipsms.com",
  "frame-src 'self' https://embed.tawk.to https://*.tawk.to https://www.openstreetmap.org https://maps.google.com https://www.google.com https://www.vbt.io https://*.vbt.io https://app.vbout.com https://*.vbout.com https://my.bipsms.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://app.vbout.com https://*.vbout.com https://www.vbt.io https://*.vbt.io",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspDirectives,
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
          ...(isDev
            ? []
            : [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=31536000; includeSubDomains",
                },
              ]),
        ],
      },
    ];
  },
};

export default nextConfig;
