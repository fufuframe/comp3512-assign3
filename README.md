# COMP 3512 Assignment 3 – Art API

This API's purpose is to serve people, websites and applications that request art information through an API link. It retrieves specific data about paintings, artists and galleries from a set of JSON files, filters it based on the link that was accessed, and sends the results back as JSON.


## Built With
- Node.js
- Express
- Hosted on Render

## Live URL
https://comp3512-assign3-r2jw.onrender.com

 it's on Render's free tier, so the first request after a period of inactivity can take up to a minute while the service wakes up.

## Project Files

| File | Purpose |
|---|---|
| `server.js` | where the app starts, connects the routes, listens for request |
| `scripts/data-provider.js` | loads the json files on startup |
| `scripts/helpers.js` | error handling |
| `scripts/routes/paintings.js` | * handles painting data * |
| `scripts/routes/artists.js` | * handles artists data * |
| `scripts/routes/galleries.js` | * Handles gallery data* |



## Design Notes
1 I put the country first in the artists year route because that's how the test links are written, even though the route table puts it last.

2 For the artists year search, an artist only counts if they were born and died inside the year range.

3 If nothing matches, the API sends a 404 with a JSON message. If the year range is backwards, it sends a 400 with a JSON message.



## API Endpoints

| Endpoint | Description |
|---|---|
| `/api/paintings` | All paintings |
| `/api/painting/:id` | The painting with that id |
| `/api/painting/gallery/:id` | Paintings in the gallery with that id |
| `/api/painting/artist/:id` | Paintings by the artist with that id |
| `/api/painting/year/:min/:max` | Paintings made between min and max (inclusive) |
| `/api/painting/title/:text` | Paintings whose title contains the text (case-insensitive) |
| `/api/artists` | All artists |
| `/api/artists/:country` | Artists from that country (case-insensitive) |
| `/api/artists/year/:country/:min/:max` | Artists from that country born and died within the range |
| `/api/galleries` | All galleries |
| `/api/galleries/:country` | Galleries in that country (case-insensitive) |





## Test Links
- [/api/paintings](https://comp3512-assign3-r2jw.onrender.com/api/paintings)
- [/api/painting/433](https://comp3512-assign3-r2jw.onrender.com/api/painting/433)
- [/api/painting/sdfds](https://comp3512-assign3-r2jw.onrender.com/api/painting/sdfds)
- [/api/painting/43374534856](https://comp3512-assign3-r2jw.onrender.com/api/painting/43374534856)
- [/api/painting/gallery/7](https://comp3512-assign3-r2jw.onrender.com/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://comp3512-assign3-r2jw.onrender.com/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://comp3512-assign3-r2jw.onrender.com/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://comp3512-assign3-r2jw.onrender.com/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://comp3512-assign3-r2jw.onrender.com/api/painting/year/1850/1900)
- [/api/painting/year/1900/1850](https://comp3512-assign3-r2jw.onrender.com/api/painting/year/1900/1850)
- [/api/painting/year/2200/2400](https://comp3512-assign3-r2jw.onrender.com/api/painting/year/2200/2400)
- [/api/painting/title/self](https://comp3512-assign3-r2jw.onrender.com/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://comp3512-assign3-r2jw.onrender.com/api/painting/title/dfjkghdfkgh)
- [/api/artists](https://comp3512-assign3-r2jw.onrender.com/api/artists)
- [/api/artists/Netherlands](https://comp3512-assign3-r2jw.onrender.com/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://comp3512-assign3-r2jw.onrender.com/api/artists/sdfjjsdf)
- [/api/artists/year/France/1800/1900](https://comp3512-assign3-r2jw.onrender.com/api/artists/year/France/1800/1900)
- [/api/artists/year/dsfdskj/1800/1900](https://comp3512-assign3-r2jw.onrender.com/api/artists/year/dsfdskj/1800/1900)
- [/api/artists/year/France/1900/1700](https://comp3512-assign3-r2jw.onrender.com/api/artists/year/France/1900/1700)
- [/api/galleries](https://comp3512-assign3-r2jw.onrender.com/api/galleries)
- [/api/galleries/france](https://comp3512-assign3-r2jw.onrender.com/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://comp3512-assign3-r2jw.onrender.com/api/galleries/kcvhvxchbkcj)