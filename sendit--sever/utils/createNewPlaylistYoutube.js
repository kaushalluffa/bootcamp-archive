const axios = require("axios");
 async function createNewPlaylistYoutube( accessToken) {
  const createPlaylistUrl = process.env.CREATE_YOUTUBE_PLAYLIST_URL;
    
  const res = await axios.post(
    `${createPlaylistUrl}?part=snippet&key=${process.env.GOOGLE_API_KEY}`,
    {
      "snippet": {
        "title": "From Spotify",
      },
    },
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    }
  );
  return res.data.id
}
module.exports = createNewPlaylistYoutube