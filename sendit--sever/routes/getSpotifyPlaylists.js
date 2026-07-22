const express = require("express");
const User = require("../models/User");
const getSpotifyPlaylist = require("../utils/getSpotifyPlaylists");
const router = express.Router();

router.get("/", async (req, res) => {
  const spotifyId = req.cookies.spotify;
  const user = await User.findOne({ userId: spotifyId });
  const playlistItems = await getSpotifyPlaylist(user?.accessToken);
  res.send(playlistItems);
});

module.exports = router;
