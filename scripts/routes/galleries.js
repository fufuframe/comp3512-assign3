// Routes for /api/galleries/...
const express = require('express');
const { galleries } = require('../data-provider');
const { sendResults, sameText } = require('../helpers');

const router = express.Router();

// GET /api/galleries - all galleries
router.get('/galleries', (req, res) => {
  res.json(galleries);
});

// GET /api/galleries/:country - galleries in a country
router.get('/galleries/:country', (req, res) => {
  const { country } = req.params;
  const matches = galleries.filter((g) => sameText(g.GalleryCountry, country));
  sendResults(res, matches, `No galleries found in ${country}`);
});

module.exports = router;