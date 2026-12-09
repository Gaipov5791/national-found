import { createFileRoute } from "@tanstack/react-router";
import { routeHead } from "@/lib/routeHead";
import { useEffect, useState, type ComponentType } from "react";
import { CustomCursor } from "@/components/CustomCursor";
import { preloadScrollytelling } from "@/lib/preloadScrollytelling";
import { InitialScene } from "@/components/scrollytelling/InitialScene";
import { SCENE_IMAGES } from "@/components/sections/sceneImages";

function ScrollytellingGate() {
  const [Scrollytelling, setScrollytelling] = useState<ComponentType | null>(null);

  useEffect(() => {
    let cancelled = false;
    void preloadScrollytelling().then((component) => {
      if (!cancelled) setScrollytelling(() => component);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Если компонент уже есть в кэше — рендерим его сразу
  if (Scrollytelling) {
    return <Scrollytelling />;
  }

  return <InitialScene />;
}

export const Route = createFileRoute("/{-$lang}/")({
  head: ({ params }) => {
    const localized = routeHead("home", params.lang, "/");
    return {
      meta: localized.meta,
      links: [
        ...localized.links,
        {
          rel: "preload",
          as: "image",
          href: SCENE_IMAGES.panorama,
          type: "image/jpeg",
          media: "(min-width: 768px)",
          fetchPriority: "high",
        },
        {
          rel: "preload",
          as: "image",
          href: SCENE_IMAGES.panoramaMobile,
          type: "image/webp",
          media: "(max-width: 767px)",
          fetchPriority: "high",
        },
        { rel: "preload", as: "image", href: SCENE_IMAGES.panoramaPreview },
      ],
    };
  },
  component: Index,
});

function Index() {
  return (
    <>
      <main className="relative z-10 isolate min-h-screen bg-scene-base text-foreground">
        <ScrollytellingGate />
      </main>
      <CustomCursor />
    </>
  );
}
