import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";

import { SlideDeck } from "@/components/deck/SlideDeck";
import type { SlideId } from "@/data/portfolio";

const TITLE = "Arkodeep Banerjee — CS & Data Science Portfolio";
const DESCRIPTION =
  "Portfolio of Arkodeep Banerjee, CS & Data Science undergraduate at RV College of Engineering. Hack4Soc 3.0 (IEEE) winner building computer vision, IoT and full-stack AI apps.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { slide?: string } =>
    typeof search["slide"] === "string" ? { slide: search["slide"] } : {},
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const { slide } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });

  const onSlideChange = useCallback(
    (id: SlideId) => {
      navigate({ search: id === "home" ? {} : { slide: id }, replace: true, resetScroll: false });
    },
    [navigate],
  );

  return <SlideDeck initialId={slide} onSlideChange={onSlideChange} />;
}
