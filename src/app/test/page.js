async function getProducts(params = {}) {
  try {
    const queryString = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join("&");

    const url = `https://driplynkapi.coderigi.co/v1/product${
      queryString ? `?${queryString}` : ""
    }`;

    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      return null;
    }
    return await response.json();
  } catch (error) {
    return null;
  }
}

const Test = () => {
  const products = getProducts({
    order: "DESC",
    limit: 10,
    sort: "created_at",
    page: 1,
    per_page: 10,
  });

  return <>this is a test</>;
};

export default Test;
