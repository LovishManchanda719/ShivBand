import Link from "next/link";
import { PageHeader, PageShell } from "@/components/site/PageShell";
import GalleryTabs from "@/components/site/GalleryTabs";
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
        <Link href="/services/gorilla-mascot" className="link-underline mb-8 text-maroon">
          Book the dancing gorilla mascot
        </Link>
        <VideoGallery />
      </section>
    </PageShell>
  );
}
