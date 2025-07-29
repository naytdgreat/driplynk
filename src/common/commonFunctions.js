export function trimString(str, length) {
  if (str.length < length) {
    return str;
  } else {
    return str.substr(0, length).trimEnd() + " ...";
  }
}
