"use client";

import { usePathname } from "next/navigation";
import { ViewTransition } from "react";

/**
 * Crossfades route content on App Router navigations via the View Transitions API.
 * In browsers without support, the keyed shell plays a short CSS fade/slide instead.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <ViewTransition enter="page-enter" exit="page-exit" update="page-fade" default="none">
      <div className="page-shell" key={pathname}>
        {children}
      </div>
    </ViewTransition>
  );
}
