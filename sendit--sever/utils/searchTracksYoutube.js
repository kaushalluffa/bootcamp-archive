const axios = require("axios");

async function searchTracksYoutube(accessToken, tracks) {
  const apiKey = process.env.GOOGLE_API_KEY;
  const ids = [];
  // tracks.map(async (t) => {
  //   const q = encodeURI(`${t.name} by ${t.artists}`);

  //   const response = await axios.get(
  //     `https://youtube.googleapis.com/youtube/v3/search?part=id&q=${q}&key=${apiKey}`,
  //     {
  //       headers: {
  //         Authorization: `Bearer ${accessToken}`,
  //         Accept: "application/json",
  //       },
  //     }
  //   );
  //   console.log(response.data);
  //   // ids.push(response.data.items[0].id.videoId);
  // });

  for (let i = 0; i < 6; i++) {
    const q = encodeURI(
      `${tracks[i].track.name} by ${tracks[i].track.artists[0].name}`
    );

    const a = await axios.get(
      `https://youtube.googleapis.com/youtube/v3/search?part=snippet&q=${q}&key=${apiKey}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/json",
        },
      }
    );

    const x = a.data.items.find(
      (y) =>
        y.snippet.channelTitle.toLowerCase().trim() ==
        tracks[i].track.artists[0].name.toLowerCase().trim()
    );

    if (x) {
      ids.push(x.id.videoId);
    }
    if(!x && a) {
    ids.push(a.data.items[i].id.videoId);
    // ids.push(a.data.items[i]);
    }
  }

  return ids;
  // return tracks
}

module.exports = searchTracksYoutube;
