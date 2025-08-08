import { redirect } from "next/navigation";

export default function SettingsPage() {
  redirect("/settings/notifications");

  // This line will never be reached
  return null;
}
