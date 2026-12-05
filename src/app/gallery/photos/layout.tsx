import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photo Gallery — Baraat Band, Ghodi, Baggi & Lights",
  description:
    "See photos of Shiv Band & Light House baraats in Delhi, with dancing gorilla mascots, brass musicians, flower baggis and chhatri lights.",
  alternates: { canonical: "/gallery/photos" },
};

export default function PhotoGalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
