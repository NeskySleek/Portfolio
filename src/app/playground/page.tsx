import type { Metadata } from "next";
import { PlaygroundCanvas } from "@/components/playground-canvas";

export const metadata: Metadata = { title: "Design Playground", description: "An infinite canvas of Newman Ogbo's visual experiments, product fragments, images and motion studies." };

export default function PlaygroundPage() {
  return <PlaygroundCanvas/>;
}
