// Small helpers shared by all the routers.

// Sends the results as JSON, or a 404 JSON message when nothing matched.
const sendResults = (res, results, message) => {
  if (results.length > 0) {
    res.json(results);
  } else {
    res.status(404).json({ message });
  }
};

// Case-insensitive comparison of two strings.
const sameText = (a, b) => a.toLowerCase() === b.toLowerCase();

// Validates a min/max year pair from the URL.
// Returns an error message, or null when the pair is valid.
const checkYearRange = (min, max) => {
  // Reference: Number.isNaN - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN
  if (Number.isNaN(min) || Number.isNaN(max)) {
    return 'Years must be numbers';
  }
  if (min > max) {
    return `Invalid range: min year (${min}) is greater than max year (${max})`;
  }
  return null;
};

module.exports = { sendResults, sameText, checkYearRange };