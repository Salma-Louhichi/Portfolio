import "./globals.css";
import { ThemeProvider } from "next-themes";
import { MobileSlideAndContact } from "@components/MobileSlideAndContact";
import StoreProvider from "@components/StoreProvider";
import { ExperienceModal } from "@components/ExperienceModal";
import { DirManager } from "@components/DirManager";
import { TitleSync } from "@components/TitleSync";
import { AppLoader } from "@components/AppLoader";
import { LangDetectedNotification } from "@components/LangDetectedNotification";
import { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { pageTitles, validateLang } from "@/utils/titleTranslations";
import { Header } from "@components/Header";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import Script from "next/script";
import { CSSProperties } from "react";
import { Poppins, Stick_No_Bills, Cairo } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

const stickNoBills = Stick_No_Bills({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-stick-no-bills",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

const BASE_URL = process.env.PUBLIC_DOMAIN as string;

const nameVariants = {
  first: ["Salma", "Selma"],
  last: ["Louhichi", "Louhaichi", "Lohichi"],
};

const nameCombinations = [
  ...new Set(
    nameVariants.first.flatMap((f) =>
      nameVariants.last.flatMap((l) => [`${f} ${l}`, `${l} ${f}`]),
    ),
  ),
  "سلمى الوحيشي",
];

// SEO copy, kept in line with the CV
const SEO_DESCRIPTION =
  "Full-Stack Software Engineer and final-year software engineering student at Esprit. Builds scalable web applications with Node.js, NestJS, React/Next.js and Spring Boot, and integrates AI features. Based in Tunis.";
const SEO_SHORT =
  "Full-Stack Software Engineer (Node.js, NestJS, React/Next.js, Spring Boot) seeking an end-of-studies internship. Microservices, AI agents and LLM integration.";
const OG_LOCALES = {
  en: "en_US",
  fr: "fr_FR",
  de: "de_DE",
  ar: "ar_TN",
} as const;
const PROFILE_LINKS = [
  "https://www.linkedin.com/in/salma-louhichi/",
  "https://github.com/Salma-Louhichi",
];

export const viewport: Viewport = {
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const lang = validateLang(cookieStore.get("lang")?.value);
  const jobTitle = pageTitles.home[lang];

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: `Salma Louhichi | ${jobTitle}`,
      template: "%s | Salma Louhichi",
    },
    description: SEO_DESCRIPTION,
    keywords: [
      "Salma Louhichi",
      "Full-Stack Software Engineer",
      "Full Stack Developer",
      "Software Engineering Student",
      "End-of-studies internship",
      "Esprit",
      "Node.js",
      "NestJS",
      "React",
      "Next.js",
      "Spring Boot",
      "Angular",
      "Flutter",
      "FastAPI",
      "TypeScript",
      "Microservices",
      "Kafka",
      "MongoDB",
      "PostgreSQL",
      "Docker",
      "AI agents",
      "LLM",
      "Claude API",
      "Tunis",
      "Tunisia",
    ],
    authors: [{ name: "Salma Louhichi", url: BASE_URL }],
    creator: "Salma Louhichi",
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: OG_LOCALES[lang],
      alternateLocale: Object.values(OG_LOCALES).filter(
        (l) => l !== OG_LOCALES[lang],
      ),
      url: BASE_URL,
      siteName: "Salma Louhichi",
      title: `Salma Louhichi | ${jobTitle}`,
      description: SEO_SHORT,
      images: [
        {
          url: "/images/favicon.png",
          width: 800,
          height: 800,
          alt: "Salma Louhichi – Full-Stack Software Engineer",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `Salma Louhichi | ${jobTitle}`,
      description: SEO_SHORT,
      images: ["/images/favicon.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        { url: "/favicons/favicon.ico", sizes: "any" },
        { url: "/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      shortcut: "/favicons/favicon.ico",
      apple: { url: "/favicons/apple-touch-icon.png", sizes: "180x180" },
    },
    manifest: "/favicons/site.webmanifest",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const lang = validateLang(cookieStore.get("lang")?.value);
  const jobTitle = pageTitles.home[lang];

  const darkModeLight: CSSProperties = {
    pointerEvents: "none",
    position: "absolute",
    top: "78px",
    right: "-40%",
    height: "140vmax",
    width: "140vmax",
    transform: "translateY(-50%) rotate(-4deg)",
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning={true}
      className={`${poppins.variable} ${stickNoBills.variable} ${cairo.variable}`}
    >
      <head>
        <title>{`Salma Louhichi | ${jobTitle}`}</title>
        <style>{`html,body{background:#fafafa}html.dark,html.dark body{background:#120c10}`}</style>
        {/* Analytics: set NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_GTM_ID to enable */}
        {process.env.NODE_ENV === "production" &&
          process.env.NEXT_PUBLIC_GTM_ID && (
            <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
          )}
        {process.env.NODE_ENV === "production" &&
          process.env.NEXT_PUBLIC_GA_ID && (
            <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
          )}
        <link
          rel="preload"
          as="image"
          href="/images/favicon.png"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Person",
                "@id": `${BASE_URL}/#person`,
                name: "Salma Louhichi",
                url: BASE_URL,
                image: `${BASE_URL}/images/favicon.png`,
                jobTitle: "Full-Stack Software Engineer",
                description: SEO_DESCRIPTION,
                alumniOf: [
                  {
                    "@type": "CollegeOrUniversity",
                    name: "Esprit",
                  },
                  {
                    "@type": "CollegeOrUniversity",
                    name: "Higher Institute of Computer Science of Mahdia",
                  },
                ],
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Tunis",
                  addressCountry: "TN",
                },
                knowsLanguage: ["Arabic", "English", "French"],
                knowsAbout: [
                  "TypeScript",
                  "JavaScript",
                  "Java",
                  "Python",
                  "Dart",
                  "React",
                  "Next.js",
                  "Angular",
                  "Flutter",
                  "Tailwind CSS",
                  "Node.js",
                  "NestJS",
                  "Express.js",
                  "Spring Boot",
                  "FastAPI",
                  "Symfony",
                  "MongoDB",
                  "PostgreSQL",
                  "MySQL",
                  "Redis",
                  "Kafka",
                  "RabbitMQ",
                  "Docker",
                  "Kubernetes",
                  "GitHub Actions",
                  "Jenkins",
                  "Grafana",
                  "Claude API",
                  "LLM agents",
                  "scikit-learn",
                  "Microservices",
                ],
                sameAs: PROFILE_LINKS,
                alternateName: nameCombinations,
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Salma Louhichi",
                url: BASE_URL,
                inLanguage: ["en", "fr", "de", "ar"],
                author: { "@id": `${BASE_URL}/#person` },
              },
            ]),
          }}
        />
      </head>
      <body suppressHydrationWarning={true}>
        <div className="w-full bg-background relative text-foreground">
          <div className="fixed inset-0 z-0 pointer-events-none dark:bg-radial-slate-dark bg-radial-slate-light bg-no-repeat bg-cover">
            <div className="fixed bottom-0 z-0 w-full h-full flex items-end justify-end">
              <div className="hidden dark:block" style={darkModeLight} />
            </div>
          </div>
          <StoreProvider>
            <DirManager />
            <TitleSync />
            <ThemeProvider
              attribute="class"
              defaultTheme="light" // Set the default theme
              enableSystem={true} // Enable system theme detection
            >
              <AppLoader />
              <ExperienceModal />
              <Header />
              <main>{children}</main>
              {/* MOBILE BOTTOM SLIDE */}
              <MobileSlideAndContact />
              <LangDetectedNotification />
            </ThemeProvider>
          </StoreProvider>
        </div>
        <Script id="scroll-dir-listener" strategy="afterInteractive">
          {`
          function onScrollDirectionChange(callback, threshold = 0) {
            let lastScrollY = window.scrollY;
            let ticking = false;

            function updateScrollDir() {
              const scrollY = window.scrollY;

              if (Math.abs(scrollY - lastScrollY) < threshold) {
                ticking = false;
                return;
              }

              const direction = scrollY > lastScrollY ? "down" : "up";
              callback(direction);

              lastScrollY = scrollY > 0 ? scrollY : 0;
              ticking = false;
            }

            function onScroll() {
              if (!ticking) {
                window.requestAnimationFrame(updateScrollDir);
                ticking = true;
              }
            }

            window.addEventListener("scroll", onScroll);

            return () => window.removeEventListener("scroll", onScroll); // cleanup
          }
          
          const stopListening = onScrollDirectionChange((dir) => {

            // xs/sm only: move element up when scrolling down, reset when scrolling up
            const el = document.querySelector("#portfolio-parent");
            if (!el) return;
            
            // Check if screen is md or bigger
            if (window.innerWidth >= 768) {
              // no transform on desktop: it would stop the floating header pill (position: fixed) from pinning
              el.style.transform = "";
              return;
            }

            if (dir === "down") {
              el.style.transform = "translateY(-100%)";
            } else {
              el.style.transform = "translateY(0)";
            }
          }, 10);
          `}
        </Script>
      </body>
    </html>
  );
}
