const express = require("express");
const createUser = require("../utils/createUser");
const getToken = require("../utils/getToken");
const router = express.Router();

const accessTokenCookieOptions = {
  domain: 'localhost',
  expires: new Date(Date.now() + 900000),
};

router.get("/", async (req, res) => {
  const url = process.env.SPOTIFY_TOKEN_URL;
  const client_id = process.env.SPOTIFY_CLIENT_ID;
  const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
  const redirect_uri = process.env.SPOTIFY_REDIRECT_URI;
  const get_user_url = process.env.SPOTIFY_GET_USERINFO_URL;
  const code = req.query.code;
  const resp = await getToken(
    url,
    code,
    client_id,
    client_secret,
    redirect_uri,
    get_user_url
  );
  const user = await createUser(resp,"spotify");
  if (user) {
    res.cookie("spotify", user, accessTokenCookieOptions);
    res.redirect(process.env.REDIRECT_URI_FRONTEND);
  }
});

module.exports = router;
