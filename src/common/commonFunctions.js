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

export function sortResult(array, key, order = "asc") {
  return [...array].sort((a, b) => {
    let valueA = a[key];
    let valueB = b[key];

    // Handle null/undefined values
    if (valueA === null || valueA === undefined) valueA = "";
    if (valueB === null || valueB === undefined) valueB = "";

    // Special handling for date-time strings in format "YYYY-MM-DD HH:MM:SS"
    const isDateTimeFormat = (val) => {
      if (typeof val !== "string") return false;
      return /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(val);
    };

    const isDateTimeA = isDateTimeFormat(valueA);
    const isDateTimeB = isDateTimeFormat(valueB);

    // If both are date-time strings, convert to Date objects for comparison
    if (isDateTimeA && isDateTimeB) {
      const dateA = new Date(valueA.replace(" ", "T")); // Convert to ISO format
      const dateB = new Date(valueB.replace(" ", "T")); // Convert to ISO format
      const comparison = dateA - dateB;
      return order.toLowerCase() === "desc" ? -comparison : comparison;
    }

    // If one is date-time and one isn't, date-time comes first (or last based on order)
    if (isDateTimeA && !isDateTimeB)
      return order.toLowerCase() === "desc" ? 1 : -1;
    if (!isDateTimeA && isDateTimeB)
      return order.toLowerCase() === "desc" ? -1 : 1;

    // Determine if values are numeric
    const isNumericA = typeof valueA === "number" || !isNaN(parseFloat(valueA));
    const isNumericB = typeof valueB === "number" || !isNaN(parseFloat(valueB));

    // If both values are numeric, compare as numbers
    if (isNumericA && isNumericB) {
      const numA = typeof valueA === "number" ? valueA : parseFloat(valueA);
      const numB = typeof valueB === "number" ? valueB : parseFloat(valueB);
      const comparison = numA - numB;
      return order.toLowerCase() === "desc" ? -comparison : comparison;
    }

    // Mixed types handling for numeric vs non-numeric
    if (isNumericA && !isNumericB)
      return order.toLowerCase() === "desc" ? 1 : -1;
    if (!isNumericA && isNumericB)
      return order.toLowerCase() === "desc" ? -1 : 1;

    // Both are non-numeric, non-date, compare as strings
    const strA = typeof valueA === "string" ? valueA : String(valueA);
    const strB = typeof valueB === "string" ? valueB : String(valueB);

    const comparison = strA.toLowerCase().localeCompare(strB.toLowerCase());
    return order.toLowerCase() === "desc" ? -comparison : comparison;
  });
}

export function getYearRange(startYear = null) {
  const currentYear = new Date().getFullYear();

  // If no start year is specified, default to 3 years before current year
  const start = startYear !== null ? startYear : currentYear - 3;

  const years = [];

  // Generate the range from start year to current year
  for (let year = start; year <= currentYear; year++) {
    years.push(year);
  }

  return years;
}

export function calculateDateProgress(
  startDateStr,
  endDateStr,
  currentDateStr = null
) {
  // Parse dates and set appropriate times
  const startDate = new Date(startDateStr);
  startDate.setHours(0, 0, 0, 0);

  const endDate = new Date(endDateStr);
  endDate.setHours(23, 59, 59, 999);

  // Use current date or today
  const currentDate = currentDateStr ? new Date(currentDateStr) : new Date();
  currentDate.setHours(0, 0, 0, 0);

  // Convert to milliseconds
  const startTime = startDate.getTime();
  const endTime = endDate.getTime();
  const currentTime = currentDate.getTime();

  // Handle edge cases
  if (currentTime < startTime) return 0.0;
  if (currentTime > endTime) return 100.0;

  // Calculate percentage
  const totalDuration = endTime - startTime;
  const elapsedDuration = currentTime - startTime;
  const percentage = (elapsedDuration / totalDuration) * 100;

  return Math.max(0.0, Math.min(100.0, Number(percentage.toFixed(2))));
}
