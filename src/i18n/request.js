import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async () => {
  // Static for now, we'll change this later
  //const locale = "en";
  const locale = "fr";
  //const locale = "de";

  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
