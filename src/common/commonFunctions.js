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

export function chunkArray(items, { chunkSize, numChunks }) {
  // Validate inputs
  if (!Array.isArray(items)) {
    throw new Error("First argument must be an array");
  }
  if (!Number.isInteger(chunkSize) || chunkSize <= 0) {
    throw new Error("chunkSize must be a positive integer");
  }
  if (!Number.isInteger(numChunks) || numChunks <= 0) {
    throw new Error("numChunks must be a positive integer");
  }

  const result = [];
  const maxItems = chunkSize * numChunks;
  const usableItems = items.slice(0, maxItems); // Truncate if too many items

  for (let i = 0; i < numChunks; i++) {
    const start = i * chunkSize;
    const end = start + chunkSize;
    result.push(usableItems.slice(start, end));
  }

  return result;
}

export function formatDate(input) {
  const inputDate = new Date(input);
  const date = inputDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return date;
}

export function formatDateTwo(input) {
  const inputDate = new Date(input);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const outputDate =
    days[inputDate.getDay()] +
    ", " +
    inputDate.getDate().toString().padStart(2, "0") +
    " " +
    inputDate.toLocaleString("default", { month: "short" }) +
    " " +
    inputDate.getFullYear();
  return outputDate;
}

export function convertTime(timeString) {
  // Check if timeString is in valid format
  const timeRegex = /^([0-1][0-9]|2[0-3]):([0-5][0-9])(:[0-5][0-9])?$/;
  if (!timeRegex.test(timeString)) {
    return "Invalid time format. Please use HH:MM[:SS] format.";
  }

  // Extract hours, minutes, and (optional) seconds
  const [hours, minutes, seconds = "00"] = timeString.split(":");
  const parsedHours = parseInt(hours);

  // Convert to 12-hour format
  let amPm = "AM";
  let newHours = parsedHours;
  if (parsedHours >= 12) {
    amPm = "PM";
    newHours -= 12;
  }
  if (newHours === 0) {
    newHours = 12;
  }

  // Format the time string
  return `${newHours.toString().padStart(2, "0")}:${minutes} ${amPm}`;
}
