export function trimString(str, length) {
  if (str.length < length) {
    return str;
  } else {
    return str.substr(0, length).trimEnd() + " ...";
  }
}

export function calculateAverageRating(ratingSummary) {
  const total =
    ratingSummary["1_star"] * 1 +
    ratingSummary["2_star"] * 2 +
    ratingSummary["3_star"] * 3 +
    ratingSummary["4_star"] * 4 +
    ratingSummary["5_star"] * 5;

  const count =
    ratingSummary["1_star"] +
    ratingSummary["2_star"] +
    ratingSummary["3_star"] +
    ratingSummary["4_star"] +
    ratingSummary["5_star"];

  return count > 0 ? total / count : 0;
}

export function getStockLevel(available_stock, total_stock) {
  if (total_stock <= 0) {
    return "Error: Total stock must be greater than 0";
  }

  const percentage = (available_stock / total_stock) * 100;

  if (percentage === 0) {
    return "Out of Stock";
  } else if (percentage <= 20) {
    return "Low";
  } else if (percentage <= 39) {
    return "Limited";
  } else if (percentage <= 69) {
    return "Medium";
  } else {
    return "High";
  }
}

export function cleanAndFormat(text) {
  // Words to keep lowercase (unless they're the first word)
  const smallWords = new Set([
    "a",
    "an",
    "or",
    "of",
    "and",
    "the",
    "but",
    "for",
    "at",
    "by",
    "to",
  ]);

  // Replace undesired characters with spaces
  text = text.replace(/[_.-]/g, " ");

  // Split into words and process each one
  const words = text.split(/\s+/).filter((word) => word.length > 0);
  if (words.length === 0) return "";

  const processedWords = words.map((word, index) => {
    const lowerWord = word.toLowerCase();

    // Keep lowercase if it's a small word and not the first word
    if (smallWords.has(lowerWord) && index !== 0) {
      return lowerWord;
    }

    // Capitalize the first letter and lowercase the rest
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });

  // Join the words back together with spaces
  return processedWords.join(" ");
}

export function formatToNumber(amount) {
  return `${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

export function containsPath(text, path) {
  // Ensure the path ends with '/' for proper matching
  // (unless it's an exact match without trailing slash)
  if (!path.endsWith("/")) {
    path = path + "/";
  }

  // Check if the text starts with the path
  // or contains the path followed by more path segments
  return (
    text.startsWith(path) || text.includes(path) || text === path.slice(0, -1)
  ); // Check for exact match without trailing slash
}
