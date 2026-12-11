import type { Metadata } from "next";
import { ResumePage } from "@/os/apps";

export const metadata: Metadata = { title: "Résumé" };

export default function Resume() {
  return <ResumePage />;
}
