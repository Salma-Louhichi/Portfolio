import type { NextConfig } from "next";
import {
  PHASE_DEVELOPMENT_SERVER,
  PHASE_PRODUCTION_BUILD,
  PHASE_PRODUCTION_SERVER,
} from "next/constants";
import { readdirSync } from "fs";
import path from "path";

/** "/project-photos/<id>/<n>.webp" of every screenshot in public/, comma-separated */
const projectPhotos = () => {
  const root = path.resolve(__dirname, "public/project-photos");
  return readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .flatMap((d) => readdirSync(path.join(root, d.name)).map((f) => `/project-photos/${d.name}/${f}`))
    .join(",");
};

const nextConfig = (phase: string): NextConfig => {
  return {
    allowedDevOrigins: ["192.168.100.*", "192.168.1.*"],
    // the project was briefly called Amio
    async redirects() {
      return [{ source: "/project/amio", destination: "/project/mon-constat-digital", permanent: true }];
    },
    outputFileTracingIncludes: {
      "/project/[project]": ["./public/articles/**"],
      "/api/search": ["./public/articles/**"],
    },
    env: {
      // case studies only show the screenshots that exist (restart `yarn dev` after adding one)
      PROJECT_PHOTOS: projectPhotos(),
      WP_URL: 'http://localhost:8090',
      ARTICLES_PATH: path.resolve(__dirname, 'public/articles'),
      // Public URL of the site: set SITE_URL (e.g. https://your-domain.com); on Vercel it defaults to the production URL
      PUBLIC_DOMAIN:
        process.env.SITE_URL ??
        (process.env.VERCEL_PROJECT_PRODUCTION_URL
          ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
          : "http://localhost:3000"),
      NEXT_PHASE:
        phase === PHASE_PRODUCTION_BUILD
          ? "build"
          : phase === PHASE_DEVELOPMENT_SERVER
          ? "development"
          : phase === PHASE_PRODUCTION_SERVER
          ? "production"
          : "unknown",
    },
  };
};

export default nextConfig;
