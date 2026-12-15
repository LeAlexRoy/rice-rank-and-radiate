import { createFileRoute } from "@tanstack/react-router";

// Single source of truth: the static app in /docs (served as-is by GitHub Pages).
import appHtml from "../../docs/index.html?raw";

const title = "RICE Prioritization Tool — Prioritize with confidence";
const description =
  "Evaluate, compare, and prioritize product features using the RICE framework.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      title="RICE Prioritization Tool"
      srcDoc={appHtml}
      className="block h-dvh w-full border-0 bg-background"
    />
  );
}
