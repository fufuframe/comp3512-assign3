// Loads the three JSON data files once, when the server starts,
// and shares them with the route modules.
const fs = require('fs');
const path = require('path');

// Reads a JSON file from the data folder and returns the parsed array.
const loadJson = (fileName) => {
  // Reference: path.join with __dirname - https://nodejs.org/api/path.html#pathjoinpaths
  const filePath = path.join(__dirname, '..', 'data', fileName);
  // Reference: fs.readFileSync - https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
};

const paintings = loadJson('paintings-nested.json');
const artists = loadJson('artists.json');
const galleries = loadJson('galleries.json');

module.exports = { paintings, artists, galleries };