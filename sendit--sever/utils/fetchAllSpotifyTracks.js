const axios = require("axios");
async function fetchAllSpotifyTracks(accessToken, playlistId, total) {
  const tempTracks = [];
  const count = Math.ceil(total / 100)
  for (let i = 0; i <= count - 1; i++) {
    await axios
      .get(
        `https://api.spotify.com/v1/playlists/${playlistId}/tracks?offset=${
          i * 100
        }&limit=100`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )
      .then((res) => {
        tempTracks.push(...res?.data?.items);
      });
  }
  return tempTracks;
}

module.exports = fetchAllSpotifyTracks;
