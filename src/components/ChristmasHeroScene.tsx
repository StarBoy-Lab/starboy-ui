import { CHRISTMAS_SCENE_SRC } from "@/lib/holiday-art";

/** Night-scene backdrop for the homepage hero: a sky tint, twinkling stars and the village illustration. Decorative only, no text. Dark theme only; the light SVG is left on disk unused. */
export function ChristmasHeroScene() {
  return (
    <>
      <div className="xs-sky" aria-hidden="true" />
      <div className="xs-stars" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="xs-scene xs-scene-dark" src={CHRISTMAS_SCENE_SRC.dark} alt="" aria-hidden="true" width={1440} height={300} decoding="async" draggable={false} />
    </>
  );
}
