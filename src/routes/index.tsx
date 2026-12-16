import { createFileRoute } from "@tanstack/react-router";
import { MediCoreMarketingSite } from "@/components/medicore-marketing-site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MediCore AI — Smarter care. Faster decisions." },
      {
        name: "description",
        content:
          "AI-powered monitoring, diagnostics, and hospital intelligence for modern healthcare systems.",
      },
      { property: "og:title", content: "MediCore AI — The Living Pulse" },
      {
        property: "og:description",
        content:
          "A connected view of patient monitoring, clinical insight, and hospital operations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <MediCoreMarketingSite />;
}