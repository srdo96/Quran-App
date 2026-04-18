import type { Metadata } from "next";
import { SettingsPanel } from "./settings-panel";

export const metadata: Metadata = {
  title: "Settings — QuranApp",
  description: "Reading preferences: Arabic font, sizes.",
};

export default function SettingsPage() {
  return <SettingsPanel />;
}
