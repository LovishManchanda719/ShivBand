import { BARAAT_VIDEOS } from "./baraat-media";

export const GORILLA_BARAAT_SHORT_URL = "https://www.youtube.com/shorts/kHbdMZLvves";

export const GORILLA_WEDDING_VIDEO = {
  ...BARAAT_VIDEOS.gorillaDanceWithWeddingDrum,
  path: "/gallery/videos/gorilla-dance-wedding-baraat",
  title: "Gorilla Dance at an Indian Wedding Baraat",
  description: "Watch Shiv Band’s gorilla mascot dance beside a drum with uniformed band members behind it at a real wedding baraat at Golden Moments.",
  uploadDate: "2026-12-05",
  durationSeconds: 9,
} as const;
