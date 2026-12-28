import { lazy, Suspense } from "react";
import { ClientOnly, useLocation } from "@tanstack/react-router";
import { OceanSurface } from "./OceanSurface";

const Scene = lazy(() => import("./Scene"));

/** The fixed 3D backdrop: a chrome G that follows the pointer and the scroll. */
export function SceneMount() {
  const pathname = useLocation({ select: (l) => l.pathname });
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <OceanSurface />
      <div className="absolute top-1/2 left-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 bg-glow-ember opacity-50 md:left-[70%]" />
      <ClientOnly fallback={null}>
        <Suspense fallback={null}>
          <Scene pathname={pathname} />
        </Suspense>
      </ClientOnly>
    </div>
  );
}
