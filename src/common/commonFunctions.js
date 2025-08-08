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
