// Routes for /api/artists/...
const express = require('express');
const { artists } = require('../data-provider');
const { sendResults, sameText, checkYearRange } = require('../helpers');

const router = express.Router();

// GET /api/artists - all artists
router.get('/artists', (req, res) => {
  res.json(artists);
});

// GET /api/artists/year/:country/:min/:max
// Artists from a country who were born and died within the range.
// Country comes first to match the required test links.
router.get('/artists/year/:country/:min/:max', (req, res) => {
  const { country } = req.params;
  const min = Number(req.params.min);
  const max = Number(req.params.max);
  const error = checkYearRange(min, max);
  if (error) {
    return res.status(400).json({ message: error });
  }
  // Years are stored as strings in artists.json, so convert them first.
  const matches = artists.filter((a) =>
    sameText(a.Nationality, country) &&
    Number(a.YearOfBirth) >= min &&
    Number(a.YearOfDeath) <= max
  );
  sendResults(res, matches, `No artists from ${country} found between ${min} and ${max}`);
});

// GET /api/artists/:country - artists from a country
router.get('/artists/:country', (req, res) => {
  const { country } = req.params;
  const matches = artists.filter((a) => sameText(a.Nationality, country));
  sendResults(res, matches, `No artists found from ${country}`);
});

module.exports = router;