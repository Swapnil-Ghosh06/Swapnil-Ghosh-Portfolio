import { getContributions } from "@/data/github";
import { PROFILE } from "@/data/portfolio";
import { Desk } from "@/os/Desk";

export default async function Home() {
  return <Desk contributions={await getContributions(PROFILE.github.split("/").pop()!)} />;
}
