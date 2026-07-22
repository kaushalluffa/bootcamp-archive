const axios = require("axios");

async function getSpotifyPlaylist(accessToken) {
  const response = await axios.get("https://api.spotify.com/v1/me/playlists?limit=50", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
  });
  
  return response.data
}

module.exports = getSpotifyPlaylist;
