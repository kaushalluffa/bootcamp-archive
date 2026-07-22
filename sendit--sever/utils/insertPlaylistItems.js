const axios = require('axios');
async function insertPlaylistItems(createdPlaylistId, result, accessToken) {
    const insertItemUrl = process.env.INSERT_YOUTUBE_PLAYLIST_URL;
  //   for (let i =0;i<result.length;i++){
  //       const insertItems = await axios.post(
  //         `${insertItemUrl}?part=snippet&key=${process.env.GOOGLE_API_KEY}`,
  //         {
  //         snippet: {
  //           playlistId: createdPlaylistId,
  //           resourceId: {
  //             kind: "youtube#video",
  //             videoId: result[i],
  //           },
  //         },
  //       },
  //         {
  //           headers: {
  //             Authorization: `Bearer ${googleUser?.accessToken}`,
  //             Accept: "application/json",
  //           },
  //         }
  //       );
  //   }
  for (let i = 0; i < 3; i++) {
    const insertItems = await axios.post(
      `${insertItemUrl}?part=snippet&key=${process.env.GOOGLE_API_KEY}`,
      {
        snippet: {
          playlistId: createdPlaylistId,
          resourceId: {
            kind: "youtube#video",
            videoId: result[i],
          },
        },
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/json",
        },
      }
    );
  }
  return "Success"
}
module.exports = insertPlaylistItems;
