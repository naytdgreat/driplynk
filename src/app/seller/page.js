// app/settings/page.js
import { permanentRedirect } from "next/navigation";

export default function SettingsPage() {
  permanentRedirect("/seller/dashboard/");
  // This line will never be reached
  return null;
}
