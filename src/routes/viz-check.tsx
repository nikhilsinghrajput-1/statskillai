import { createFileRoute } from "@tanstack/react-router";
import { VizSandbox } from "@/components/viz-sandbox";

export const Route = createFileRoute("/viz-check")({
  component: () => <div className="p-6"><VizSandbox /></div>,
});
