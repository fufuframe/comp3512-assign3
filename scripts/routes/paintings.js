// Routes for /api/paintings and /api/painting/...
const express = require('express');
// Reference: object destructuring, e.g. const { paintings } = ... - https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring
const { paintings } = require('../data-provider');
const { sendResults, checkYearRange } = require('../helpers');

const router = express.Router();

// GET /api/paintings - all paintings
router.get('/paintings', (req, res) => {
  res.json(paintings);
});

// GET /api/painting/gallery/:id - paintings in a gallery
// Reference: route parameters (:id) and req.params - https://expressjs.com/en/guide/routing/#route-parameters
router.get('/painting/gallery/:id', (req, res) => {
  const id = Number(req.params.id);
  const matches = paintings.filter((p) => p.gallery.galleryID === id);
  sendResults(res, matches, `No paintings found for gallery id ${req.params.id}`);
});

// GET /api/painting/artist/:id - paintings by an artist
router.get('/painting/artist/:id', (req, res) => {
  const id = Number(req.params.id);
  const matches = paintings.filter((p) => p.artist.artistID === id);
  sendResults(res, matches, `No paintings found for artist id ${req.params.id}`);
});

// GET /api/painting/year/:min/:max - paintings made between two years (inclusive)
router.get('/painting/year/:min/:max', (req, res) => {
  const min = Number(req.params.min);
  const max = Number(req.params.max);
  const error = checkYearRange(min, max);
  if (error) {
    return res.status(400).json({ message: error });
  }
  const matches = paintings.filter((p) => p.yearOfWork >= min && p.yearOfWork <= max);
  sendResults(res, matches, `No paintings found between ${min} and ${max}`);
});

// GET /api/painting/title/:text - paintings whose title contains the text
router.get('/painting/title/:text', (req, res) => {
  const text = req.params.text.toLowerCase();
  const matches = paintings.filter((p) => p.title.toLowerCase().includes(text));
  sendResults(res, matches, `No paintings found with "${req.params.text}" in the title`);
});

// GET /api/painting/:id - a single painting
router.get('/painting/:id', (req, res) => {
  const id = Number(req.params.id);
  const painting = paintings.find((p) => p.paintingID === id);
  if (painting) {
    res.json(painting);
  } else {
    res.status(404).json({ message: `No painting found with id ${req.params.id}` });
  }
});

module.exports = router;