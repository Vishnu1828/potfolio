import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Vishnu R, Full Stack Software Engineer";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Portfolio",
    title: "Building digital experiences. Engineering beyond the interface.",
  });
}
