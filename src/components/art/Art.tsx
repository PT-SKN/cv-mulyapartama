import { HERO_ART, SPRITE } from "./sprite";
import type { PartArt } from "@/lib/taxonomy";

/** Satu kali di layout: definisi gradien + 19 simbol part dari design-reference.html. */
export function ArtSprite() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: SPRITE }}
    />
  );
}

export function Art({ name, className }: { name: PartArt; className?: string }) {
  return (
    <svg aria-hidden="true" className={className}>
      <use href={`#${name}`} />
    </svg>
  );
}

/** Adegan bengkel malam dengan bearing besar yang berputar. */
export function HeroArt() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: HERO_ART }}
    />
  );
}
