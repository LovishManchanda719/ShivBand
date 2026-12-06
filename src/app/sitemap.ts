import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";
import { GUIDES } from "@/lib/guides";
import { LOCATIONS } from "@/lib/locations";
import { LOCAL_PHOTOS } from "@/lib/photos";
import { SITE_URL } from "@/lib/site";
import { GORILLA_WEDDING_VIDEO } from "@/lib/gorilla-wedding-video";
import { GORILLA_PHOTOS } from "@/lib/baraat-media";

// Stable release date for static pages prevents false lastmod shifts on every crawler request
const STATIC_LASTMOD = new Date("2026-11-26T00:00:00.000Z");
const GALLERY_LASTMOD = new Date("2026-12-05T00:00:00.000Z");
const HOME_LASTMOD = new Date("2026-12-06T00:00:00.000Z");

// Next.js's built-in sitemap serializer interpolates values directly into XML without escaping.
const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const HOME_IMAGES = [
  `${SITE_URL}${GORILLA_PHOTOS[0].src}`,
  `${SITE_URL}/images/vintage-car/red-vintage-car-groom.jpg`,
  `${SITE_URL}/images/shiv-band-luxury-royal-brass-band.jpg`,
  `${SITE_URL}/images/royal-wedding-ghodi-shringar.jpg`,
  `${SITE_URL}/images/royal-flower-baggi-chariot.jpg`,
  `${SITE_URL}/images/shehnai/shehnai-band-baraat.jpg`,
  `${SITE_URL}/images/groom-ghodi-chhatri-lights.jpg`,
  `${SITE_URL}/images/shiv-band-ceremonial-trumpet-player.jpg`,
];

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" | "yearly" = "monthly",
    lastModified: Date = STATIC_LASTMOD
  ) => ({
    url: escapeXml(`${SITE_URL}${path}`),
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    {
      ...page("/", 1, "weekly", HOME_LASTMOD),
      images: HOME_IMAGES.map(escapeXml),
    },
    page("/services", 0.9, "monthly", GALLERY_LASTMOD),
    ...SERVICES.map((s) => ({
      ...page(`/services/${s.slug}`, 0.9, "monthly", s.updated ? new Date(s.updated) : undefined),
      images: s.images.map((i) => escapeXml(`${SITE_URL}${i.src}`)),
    })),
    page("/packages", 0.95, "weekly"),
    page("/locations", 0.9, "weekly"),
    ...LOCATIONS.map((l) => page(`/locations/${l.slug}`, 0.85, "monthly")),
    page("/contact", 0.9),
    page("/guides", 0.7),
    ...GUIDES.map((g) => page(`/guides/${g.slug}`, 0.7, "monthly", new Date(g.updated))),
    {
      ...page("/gallery/photos", 0.8, "weekly", GALLERY_LASTMOD),
      images: LOCAL_PHOTOS.map((p) => escapeXml(`${SITE_URL}${p.url}`)),
    },
    page("/gallery/videos", 0.7, "weekly", GALLERY_LASTMOD),
    {
      ...page(GORILLA_WEDDING_VIDEO.path, 0.7, "monthly", new Date(GORILLA_WEDDING_VIDEO.uploadDate)),
      videos: [{
        title: escapeXml(GORILLA_WEDDING_VIDEO.title),
        description: escapeXml(GORILLA_WEDDING_VIDEO.description),
        thumbnail_loc: escapeXml(`${SITE_URL}${GORILLA_WEDDING_VIDEO.poster}`),
        content_loc: escapeXml(`${SITE_URL}${GORILLA_WEDDING_VIDEO.src}`),
        duration: GORILLA_WEDDING_VIDEO.durationSeconds,
        publication_date: GORILLA_WEDDING_VIDEO.uploadDate,
      }],
    },
    page("/reviews", 0.7, "weekly"),
    page("/feedback", 0.4),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];
}
