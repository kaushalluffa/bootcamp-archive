const express = require("express");
const router = express.Router();
const User = require("../models/User");
const searchTracksYoutube = require("../utils/searchTracksYoutube");
const fetchAllSpotifyTracks = require("../utils/fetchAllSpotifyTracks");
const createNewPlaylistYoutube = require("../utils/createNewPlaylistYoutube");
const insertPlaylistItems = require("../utils/insertPlaylistItems");
router.post("/", async (req, res) => {
  const spotifyId = req.cookies.spotify;
  const googleId = req.cookies.google;
  const reqBody = req.body;
  const spotifyUser = await User.findOne({ userId: spotifyId });
  const googleUser = await User.findOne({ userId: googleId });
  const fetchedTracks = await fetchAllSpotifyTracks(
    spotifyUser.accessToken,
    reqBody.playlistId,
    reqBody.totalTracks
  );
  const result = await searchTracksYoutube(
    googleUser?.accessToken,
    fetchedTracks
  );

  const createdPlaylistId = await createNewPlaylistYoutube(
    googleUser?.accessToken
  );
  const itemsInsertedStatus = await insertPlaylistItems(
    createdPlaylistId,
    result,
    googleUser?.accessToken
  );

  res.send(itemsInsertedStatus);
  // res.send(result);
});

module.exports = router;
