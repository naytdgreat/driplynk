import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export default getRequestConfig(async () => {
  const cookieStore = cookies();
  const languageCookie = cookieStore.get("preferred-language");

  // Use cookie preference if available, otherwise default to German
  const locale = languageCookie?.value || "nl";

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
