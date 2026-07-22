const express = require("express");
const router = express.Router();
const axios = require("axios");
const User = require("../models/User");

router.get("/", async (req, res) => {
  const apiKey = process.env.GOOGLE_API_KEY;
  const user = await User.findOne({ provider: "google" });
  axios
    .get(
      `https://youtube.googleapis.com/youtube/v3/playlists?part=snippet&part=id&mine=true&key=${apiKey}`,
      {
        headers: {
          Authorization: `Bearer ${user?.accessToken}`,
          Accept: "application/json",
        },
      }
    )
    .then((resp) => {
      //   res.send(resp);

      res.send(resp.data);
    });
});

module.exports = router;
