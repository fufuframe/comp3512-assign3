// Entry point: creates the Express app, mounts the routers and starts listening.
const express = require('express');
const paintingRoutes = require('./scripts/routes/paintings');
const artistRoutes = require('./scripts/routes/artists');
const galleryRoutes = require('./scripts/routes/galleries');

const app = express();
const PORT = process.env.PORT || 8080;

app.use('/api', paintingRoutes);
app.use('/api', artistRoutes);
app.use('/api', galleryRoutes);

// Any other URL gets a JSON 404 instead of the default HTML page.
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.originalUrl} does not exist` });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});