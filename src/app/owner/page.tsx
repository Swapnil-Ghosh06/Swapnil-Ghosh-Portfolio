import type { Metadata } from "next";
import { OwnerPage } from "@/os/apps";

export const metadata: Metadata = { title: "Owner sign-in", robots: { index: false, follow: false } };

export default function Owner() {
  return <OwnerPage />;
}
