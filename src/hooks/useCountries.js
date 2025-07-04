import { useState, useEffect } from "react";

const useCountries = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        // Specify required fields in the URL
        const response = await fetch(
          "https://restcountries.com/v3.1/all?fields=cca2,name,flags"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch countries");
        }

        const data = await response.json();

        // Format the response
        const formattedCountries = data.map((country) => ({
          countryCode: country.cca2,
          name: country.name.common,
          flagUrl: country.flags.png, // or .svg
        }));

        setCountries(formattedCountries);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  return { countries, loading, error };
};

export default useCountries;
