import type { Metadata } from "next";
import { HiPage } from "@/os/apps";

export const metadata: Metadata = { title: "Say hi", description: "How to reach Swapnil Ghosh for internships, hackathons and good ideas." };

export default function Hi() {
  return <HiPage />;
}
