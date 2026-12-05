import Link from "next/link";
import { PageHeader, PageShell } from "@/components/site/PageShell";
import GalleryTabs from "@/components/site/GalleryTabs";
import { GORILLA_WEDDING_VIDEO } from "@/lib/gorilla-wedding-video";
import VideoGallery from "@/components/VideoGallery";

export default function VideoGalleryPage() {
  return (
    <PageShell>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Videos", path: "/gallery/videos" },
        ]}
        eyebrow="Gallery"
        title={
          <>
            See the band <em className="italic text-maroon">live</em>
          </>
        }
        intro="Watch dancing gorilla mascots, brass musicians, dhol players and flower baggis at real Shiv Band baraats."
      >
        <GalleryTabs active="videos" />
      </PageHeader>
      <section className="container pb-24">
        <div className="mb-8 flex flex-wrap gap-x-6 gap-y-3">
          <Link href={GORILLA_WEDDING_VIDEO.path} className="link-underline text-maroon">
            Watch the wedding gorilla dance
          </Link>
          <Link href="/services/gorilla-mascot" className="link-underline text-maroon">
            Book a gorilla for your wedding
          </Link>
        </div>
        <VideoGallery />
      </section>
    </PageShell>
  );
}
