import { useState } from "react";

const Language = () => {
  const [languages, setLanguages] = useState([
    {
      language: "English",
      origin_country: "United Kingdom",
      major_countries: ["United States", "United Kingdom", "Canada"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Flag_of_Great_Britain_%281707%E2%80%931800%29.svg/640px-Flag_of_Great_Britain_%281707%E2%80%931800%29.svg.png",
      checked: true,
    },
    {
      language: "Spanish",
      origin_country: "Spain",
      major_countries: ["Spain", "Mexico", "Colombia"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/9/9a/Flag_of_Spain.svg",
      checked: false,
    },
    {
      language: "French",
      origin_country: "France",
      major_countries: ["France", "Senegal", "Ivory Coast"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Flag_of_France.svg/640px-Flag_of_France.svg.png",
      checked: false,
    },
    {
      language: "German",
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
      checked: false,
    },
    {
      language: "Mandarin Chinese",
      origin_country: "China",
      major_countries: ["China", "Taiwan", "Singapore"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Flag_of_the_People%27s_Republic_of_China.svg/640px-Flag_of_the_People%27s_Republic_of_China.svg.png",
      checked: false,
    },
    {
      language: "Arabic",
      origin_country: "Saudi Arabia",
      major_countries: ["Saudi Arabia", "Egypt", "Iraq"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Flag_of_Saudi_Arabia.svg/640px-Flag_of_Saudi_Arabia.svg.png",
      checked: false,
    },
    {
      language: "Portuguese",
      origin_country: "Portugal",
      major_countries: ["Portugal", "Brazil"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_Portugal.svg/640px-Flag_of_Portugal.svg.png",
      checked: false,
    },
    {
      language: "Russian",
      origin_country: "Russia",
      major_countries: ["Russia", "Belarus", "Kazakhstan"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Flag_of_Russia.svg/640px-Flag_of_Russia.svg.png",
      checked: false,
    },
    {
      language: "Hindi",
      origin_country: "India",
      major_countries: ["India", "Nepal", "Fiji"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Flag_of_India.svg/640px-Flag_of_India.svg.png",
      checked: false,
    },
    {
      language: "Japanese",
      origin_country: "Japan",
      major_countries: ["Japan"],
      country_map:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Flag_of_Japan.svg/640px-Flag_of_Japan.svg.png",
      checked: false,
    },
  ]);

  const selectLanguage = (selectedLanguage) => {
    setLanguages((prevLanguages) =>
      prevLanguages.map((language) => ({
        ...language,
        checked: language.language === selectedLanguage,
      }))
    );
  };

  return (
    <div className="languages">
      <h4>Language</h4>
      <div className="list">
        {languages.map((language) => {
          if (language.checked) {
            return (
              <div key={language.language} className="language-item">
                <div className="language-info">
                  <img
                    src={language.country_map}
                    alt="country"
                    width="30"
                    height="20"
                  />
                  <span>
                    {language.language} ({language.major_countries.join(", ")})
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={language.checked}
                  onChange={() => selectLanguage(language.language)}
                />
              </div>
            );
          }
          return null;
        })}
      </div>

      <h4>Select Language</h4>
      <div className="list">
        {languages.map((language) => {
          if (!language.checked) {
            return (
              <div key={language.language} className="language-item">
                <div className="language-info">
                  <img
                    src={language.country_map}
                    alt="country"
                    width="30"
                    height="20"
                  />
                  <span>
                    {language.language} ({language.major_countries.join(", ")})
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={language.checked}
                  onChange={() => selectLanguage(language.language)}
                />
              </div>
            );
          }
          return null;
        })}
      </div>
    </div>
  );
};

export default Language;
