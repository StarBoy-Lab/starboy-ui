import Link from "next/link";
import type { ComponentProps, ComponentType } from "react";

type LinkWithHoverPrefetch = ComponentProps<typeof Link> & {
  // Present on Next.js 16 App Router Link but not yet on the public typings.
  unstable_dynamicOnHover?: boolean;
};

/**
 * Next.js Link without automatic prefetch. Viewport/hover prefetch fired an RSC request per
 * header/footer link on every page load,
 * so navigation now fetches only on click.
 */
export function AppLink(props: ComponentProps<typeof Link>) {
  const PlainLink = Link as ComponentType<LinkWithHoverPrefetch>;
  return <PlainLink prefetch={false} {...props} />;
}
