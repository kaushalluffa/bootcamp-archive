const qs = require("querystring");

function spotifyLogin(req, res) {
  const scope =
    "user-read-private user-read-email playlist-read-private playlist-modify-private playlist-modify-public user-library-read user-library-modify";
  const queryParams = qs.stringify({
    response_type: "code",
    client_id: process.env.SPOTIFY_CLIENT_ID,
    scope: scope,
    redirect_uri: process.env.SPOTIFY_REDIRECT_URI,
    show_dialog: true,
  });
  res.redirect(`https://accounts.spotify.com/authorize?${queryParams}`);
}

module.exports = spotifyLogin;
