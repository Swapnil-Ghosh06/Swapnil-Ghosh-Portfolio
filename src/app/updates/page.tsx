import type { Metadata } from "next";
import { UpdatesPage } from "@/os/apps";

export const metadata: Metadata = {
  title: "Updates",
  description: "Swapnil Ghosh's 2026 so far: national finals, podium finishes and new builds, straight from his LinkedIn.",
};

export default function Updates() {
  return <UpdatesPage />;
}
