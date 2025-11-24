import { useState, useEffect } from "react";
import { useTranslations } from "use-intl";
import { setActiveLanguage } from "@/redux/actions/uiActions";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

const Language = () => {
  const t = useTranslations("settings");
  const dispatch = useDispatch();
  const router = useRouter();
  const [languages, setLanguages] = useState([
    {
      language: t("english"),
      code: "en",
      origin_country: "United Kingdom",
      major_countries: ["United States", "United Kingdom", "Canada"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Flag_of_Great_Britain_%281707%E2%80%931800%29.svg/640px-Flag_of_Great_Britain_%281707%E2%80%931800%29.svg.png",
      checked: false,
    },
    {
      language: t("spanish"),
      code: "es",
      origin_country: "Spain",
      major_countries: ["Spain", "Mexico", "Colombia"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Spain.svg",
      checked: false,
    },
    {
      language: t("french"),
      code: "fr",
      origin_country: "France",
      major_countries: ["France", "Senegal", "Ivory Coast"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Flag_of_France.svg/640px-Flag_of_France.svg.png",
      checked: false,
    },
    {
      language: t("german"),
      code: "de",
      origin_country: "Germany",
      major_countries: [
        "Germany",
        "Austria",
        "Switzerland",
        "Belgium",
        "Luxembourg",
      ],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Flag_of_Germany.svg/640px-Flag_of_Germany.svg.png",
      checked: true, // Default to German checked
    },
    {
      language: t("dutch"),
      code: "nl",
      origin_country: "Netherlands",
      major_countries: ["Netherlands", "Belgium", "Suriname"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Flag_of_the_Netherlands.svg/640px-Flag_of_the_Netherlands.svg.png",
      checked: false,
    },
    {
      language: t("mandarin"),
      code: "zh",
      origin_country: "China",
      major_countries: ["China", "Taiwan", "Singapore"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Flag_of_the_People%27s_Republic_of_China.svg/640px-Flag_of_the_People%27s_Republic_of_China.svg.png",
      checked: false,
    },
    {
      language: t("arabic"),
      code: "ar",
      origin_country: "Saudi Arabia",
      major_countries: ["Saudi Arabia", "Egypt", "Iraq"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Flag_of_Saudi_Arabia.svg/640px-Flag_of_Saudi_Arabia.svg.png",
      checked: false,
    },
    {
      language: t("portuguese"),
      code: "pt",
      origin_country: "Portugal",
      major_countries: ["Portugal", "Brazil"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_Portugal.svg/640px-Flag_of_Portugal.svg.png",
      checked: false,
    },
    {
      language: t("russian"),
      code: "ru",
      origin_country: "Russia",
      major_countries: ["Russia", "Belarus", "Kazakhstan"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Flag_of_Russia.svg/640px-Flag_of_Russia.svg.png",
      checked: false,
    },
    {
      language: t("hindi"),
      code: "hi",
      origin_country: "India",
      major_countries: ["India", "Nepal", "Fiji"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Flag_of_India.svg/640px-Flag_of_India.svg.png",
      checked: false,
    },
    {
      language: t("japanese"),
      code: "ja",
      origin_country: "Japan",
      major_countries: ["Japan"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Flag_of_Japan.svg/640px-Flag_of_Japan.svg.png",
      checked: false,
    },
  ]);

  // Set initial language based on cookie or default to German
  useEffect(() => {
    const getCookie = (name) => {
      const value = `; ${document.cookie}`;
      const parts = value.split(`; ${name}=`);
      if (parts.length === 2) return parts.pop().split(";").shift();
    };

    const savedLanguage = getCookie("preferred-language");
    if (savedLanguage) {
      setLanguages((prevLanguages) =>
        prevLanguages.map((lang) => ({
          ...lang,
          checked: lang.code === savedLanguage,
        }))
      );
    }
  }, []);

  const setCookie = (name, value, days = 365) => {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${value}; expires=${expires}; path=/`;
  };

  const selectLanguage = (selectedLanguage) => {
    setLanguages((prevLanguages) =>
      prevLanguages.map((language) => ({
        ...language,
        checked: language.code === selectedLanguage.code,
      }))
    );

    // Set cookie for server-side detection
    setCookie("preferred-language", selectedLanguage.code);

    // Refresh the page to apply new language
    router.refresh();
  };

  // Separate current and available languages
  const currentLanguage = languages.find((lang) => lang.checked);
  const availableLanguages = languages.filter((lang) => !lang.checked);

  return (
    <div className="languages">
      <h4>{t("language")}</h4>
      <div className="list">
        {currentLanguage && (
          <div key={currentLanguage.code} className="language-item">
            <div className="language-info">
              <img
                src={currentLanguage.country_map}
                alt="country"
                width="30"
                height="20"
              />
              <span>
                {currentLanguage.language}
                {/* ({currentLanguage.major_countries.join(", ")}) */}
              </span>
            </div>
            <input
              type="checkbox"
              checked={currentLanguage.checked}
              onChange={() => selectLanguage(currentLanguage)}
            />
          </div>
        )}
      </div>

      <h4>{t("selectLanguage")}</h4>
      <div className="list">
        {availableLanguages.map((language) => (
          <div key={language.code} className="language-item">
            <div className="language-info">
              <img
                src={language.country_map}
                alt="country"
                width="30"
                height="20"
              />
              <span>
                {language.language}
                {/* ({language.major_countries.join(", ")}) */}
              </span>
            </div>
            <input
              type="checkbox"
              checked={language.checked}
              onChange={() => selectLanguage(language)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Language;
