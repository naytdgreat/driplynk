// app/settings/page.js
import { permanentRedirect } from "next/navigation";

export default function SettingsPage() {
  permanentRedirect("/seller/settings/profile/edit-profile");

  // This line will never be reached
  return null;
}
