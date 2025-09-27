// app/settings/page.js
import { permanentRedirect } from "next/navigation";

export default function ProductsPageTemp() {
  permanentRedirect("/");
  // This line will never be reached
  return null;
}
