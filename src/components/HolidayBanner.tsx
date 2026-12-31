import { holidayGreeting, type HolidayId } from "@/lib/holiday";
import { CHRISTMAS_CSS_HREF, holidayDecorHtml, holidayIcon } from "@/lib/holiday-art";
import { ChristmasTree } from "@/components/ChristmasTree";

/** Seasonal garland/bunting row and bottom-corner motifs. The text strip is shown only when a greeting is configured. Pure markup; motion is CSS-only and honors reduced motion. */
export function HolidayBanner({ id }: { id: HolidayId }) {
  const greeting = holidayGreeting(id);
  const icon = holidayIcon(id);
  return (
    <>
      {greeting ? (
        <p data-holiday-banner={id} className="holiday-banner border-b border-accent/20 bg-accent/10 px-4 py-1.5 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
          <span className="holiday-ico" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon }} />
          <span>{greeting}</span>
          <span className="holiday-ico" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon }} />
        </p>
      ) : null}
      {id === "christmas" ? <link rel="stylesheet" href={CHRISTMAS_CSS_HREF} precedence="default" /> : null}
      <div className="holiday-contents" dangerouslySetInnerHTML={{ __html: holidayDecorHtml(id, { interactiveTree: id === "christmas" }) }} />
      {id === "christmas" ? <ChristmasTree /> : null}
    </>
  );
}
