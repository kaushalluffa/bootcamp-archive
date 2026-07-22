const axios = require("axios");

async function getSpotifyToken(code) {
  const url = "https://accounts.spotify.com/api/token";

  const client_id = process.env.SPOTIFY_CLIENT_ID;
  const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
  let body = "grant_type=authorization_code";
  body += `&code=${code}`;
  body += `&redirect_uri=${encodeURI(process.env.SPOTIFY_REDIRECT_URI)}`;
  body += `&client_id=${client_id}`;
  body += `&client_secret=${client_secret}`;

  const headers = {
    "Content-Type": "application/x-www-form-urlencoded",
    Authorization: `Basic ${btoa(client_id + ":" + client_secret)}`,
  };
  const data = await axios.post(url, body, headers).then(async (res) => {
    const user = await getUser(
      res.data.access_token,
      res.data.refresh_token,
      res.data.expires_in
    );
    return user;
  });
  return data;
}
async function getUser(access_token, refresh_token, expires_in) {
  const response = await axios
    .get("https://api.spotify.com/v1/me", {
      headers: {
        Authorization: `Bearer ${access_token}`,
        "Content-Type": "application/json",
      },
    })
    .then((response) => {
      return { access_token, refresh_token, expires_in, data: response.data };
    });
  return response;
}
module.exports = getSpotifyToken;
