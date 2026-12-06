import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import JsonLd from "@/components/site/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { GORILLA_BARAAT_SHORT_URL, GORILLA_WEDDING_VIDEO as video } from "@/lib/gorilla-wedding-video";
import { BUSINESS_ID, breadcrumbSchema } from "@/lib/schema";
import { SITE, SITE_URL } from "@/lib/site";

const url = `${SITE_URL}${video.path}`;
const thumbnailUrl = `${SITE_URL}${video.poster}`;
const crumbs = [
  { name: "Home", path: "/" },
  { name: "Videos", path: "/gallery/videos" },
  { name: "Gorilla dance at a wedding baraat", path: video.path },
];

export const metadata: Metadata = {
  title: video.title,
  description: video.description,
  alternates: { canonical: video.path },
  openGraph: {
    type: "website",
    siteName: SITE.shortName,
    locale: "en_IN",
    title: video.title,
    description: video.description,
    url,
    images: [{ url: thumbnailUrl, alt: "Gorilla mascot beside a drum at Shiv Band’s wedding baraat" }],
  },
  twitter: {
    card: "summary_large_image",
    title: video.title,
    description: video.description,
    images: [thumbnailUrl],
  },
};

export default function GorillaWeddingVideoPage() {
  return (
    <PageShell>
      <JsonLd data={[
        breadcrumbSchema(crumbs),
        {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          "@id": `${url}#video`,
          name: video.title,
          description: video.description,
          thumbnailUrl,
          uploadDate: video.uploadDate,
          duration: `PT${video.durationSeconds}S`,
          contentUrl: `${SITE_URL}${video.src}`,
          mainEntityOfPage: url,
          publisher: { "@id": BUSINESS_ID },
          url,
        },
      ]} />
      <section className="container pb-16 pt-10 sm:pt-14">
        <Breadcrumbs items={crumbs} />
        <div className="mx-auto mt-8 grid max-w-5xl items-start gap-8 md:grid-cols-[1fr_360px] md:gap-14">
          <div className="md:pt-6">
            <h1 className="font-display text-[36px] leading-tight text-ink sm:text-[48px]">
              {video.title}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-stone">{video.description}</p>
          </div>
          <figure className="mx-auto w-full max-w-[360px] md:row-span-2">
            <video
              src={video.src}
              poster={video.poster}
              controls
              playsInline
              preload="metadata"
              width={536}
              height={960}
              aria-label={video.title}
              className="aspect-[536/960] w-full rounded-2xl bg-ink object-contain"
            />
            <figcaption className="mt-3 text-sm text-stone">Shiv Band wedding footage · AI-restored cover image</figcaption>
          </figure>
          <div className="md:col-start-1 md:row-start-2 md:self-start">
            <Link href="/services/gorilla-mascot" className="btn-primary">
              Book a gorilla for your wedding
            </Link>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              <a href={GORILLA_BARAAT_SHORT_URL} className="link-underline text-maroon">
                Watch another gorilla dance on YouTube
              </a>
              <Link href="/gallery/videos" className="link-underline text-maroon">
                See more baraat videos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
