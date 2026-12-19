import type { Metadata } from "next";
import LittleLionApp from "@/components/little-lion-app";

export const metadata: Metadata = {
  title: "Little Lion Learning | Learn through wonder",
  description: "A bilingual learning playground for curious young explorers and their families.",
  robots: { index: false, follow: false },
};

export default function LittleLionPage() {
  return <LittleLionApp />;
}
