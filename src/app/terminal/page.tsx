import type { Metadata } from "next";
import { TerminalPage } from "@/os/apps";

export const metadata: Metadata = { title: "Terminal" };

export default function TerminalRoute() {
  return <TerminalPage />;
}
