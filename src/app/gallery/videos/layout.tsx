import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Videos — Live Wedding Band & Baraat Performances",
  description:
    "Watch Shiv Band & Light House at real Delhi NCR baraats. See the dancing gorilla mascot, brass band, dhol players, flower baggi and chhatri lights.",
  alternates: { canonical: "/gallery/videos" },
};

export default function VideoGalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
