import type { Metadata } from "next";
import { WorkPage } from "@/os/apps";

export const metadata: Metadata = { title: "Work", description: "Six case studies and a workbench of smaller builds by Swapnil Ghosh." };

export default function Work() {
  return <WorkPage />;
}
