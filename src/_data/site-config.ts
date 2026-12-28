/**
 * Returns a valid absolute origin for metadataBase and canonical URLs.
 * Never returns empty, the literal "undefined", or other values that break `new URL()`.
 */
function getCanonicalSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (typeof explicit === "string") {
    const trimmed = explicit.trim();
    if (trimmed && trimmed !== "undefined") {
      const candidate = trimmed.replace(/\/$/, "");
      const withProtocol = /^https?:\/\//i.test(candidate)
        ? candidate
        : `https://${candidate}`;
      try {
        return new URL(withProtocol).origin;
      } catch {
        /* fall through */
      }
    }
  }

  // VERCEL_URL is the per-deployment host, which sits behind Vercel
  // Authentication, so crawlers cannot fetch og:image from it.
  for (const vercel of [
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    process.env.VERCEL_URL,
  ]) {
    if (typeof vercel !== "string") continue;
    const host = vercel.replace(/^https?:\/\//, "").trim();
    if (host && host !== "undefined") {
      try {
        return new URL(`https://${host}`).origin;
      } catch {
        /* fall through */
      }
    }
  }

  return "http://localhost:3000";
}

const siteUrl = getCanonicalSiteUrl();

export const siteConfig = {
  name: "YALI Network Lagos",
  author: "Built by Pacepard | Damola Oladipo",
  url: siteUrl,
  description:
    "YALI Network Lagos is the Lagos State hub of the Young African Leaders Initiative (YALI) Network, a community of young leaders driving civic engagement, entrepreneurship and community impact across Lagos.",
  ogImage: "/blocks/og.jpg",
  baseLinks: {
    home: "/",
    activities: "/activities",
    programs: "/programs",
    events: "/events",
    stories: "/stories",
    whoweare: "/who-we-are",
    ourhistory: "/who-we-are/our-history",
    faqs: "/faqs",
    join: "/join",
    login: "login",

    sociaLlinks: {
      twitter: "https://www.x.com/damolaoladipo",
      github: "https://github.com/damolaoladipo",
      bluesky: "https://bsky.app/profile/madebydamola.tngl.sh",
      linkedin: "https://www.linkedin.com/in/damolaoladipo",
      email: "mailto:mail@damolaoladipo.com",
    },
  },
};

export const metadataKeywords = [
  'YALI Network Lagos',
  'YALI Lagos',
  'Young African Leaders Initiative',
  'YALI Network',
  'YALI Network Nigeria',
  'Mandela Washington Fellowship',
  'youth leadership Lagos',
  'young leaders Nigeria',
  'civic engagement',
  'community development Lagos',
  'Skills Lab',
  'Business Clinic',
];

export type siteConfig = typeof siteConfig;
