import type { NextConfig } from "next";

const remotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [
  {
    protocol: "https",
    hostname: "mbq-strapi-media-staging-2026.s3.eu-north-1.amazonaws.com",
    port: "",
    pathname: "/**",
  },
  {
    protocol: "http",
    hostname: "localhost",
    pathname: "/**",
  },
  {
    protocol: "http",
    hostname: "127.0.0.1",
    pathname: "/**",
  },
];

const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL;
if (strapiUrl) {
  try {
    const parsed = new URL(strapiUrl);
    remotePatterns.push({
      protocol: parsed.protocol === "http:" ? "http" : "https",
      hostname: parsed.hostname,
      port: parsed.port,
      pathname: "/**",
    });
  } catch {
    // Ignore malformed NEXT_PUBLIC_STRAPI_URL during config load
  }
}

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "**.ngrok-free.dev",
    "**.ngrok-free.app",
    "**.ngrok.io",
    "**.lhr.life",
    "**.trycloudflare.com",
  ],

  // Makes sure the font files are included in the deployed image route
  outputFileTracingIncludes: {
    "/api/share-image": ["./app/api/share-image/*.ttf", "./app/api/share-image/*.png"],
  },

  images: {
    remotePatterns,
  },
};

export default nextConfig;