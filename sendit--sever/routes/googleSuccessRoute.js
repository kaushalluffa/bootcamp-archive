const express = require("express");
const createUser = require("../utils/createUser");
const getToken = require("../utils/getToken");
const router = express.Router();
const accessTokenCookieOptions = {
  expires: new Date(Date.now() + 2700000),
};
router.get("/", async (req, res) => {
  const url = process.env.GOOGLE_TOKEN_URL;
  const client_id = process.env.GOOGLE_CLIENT_ID;
  const client_secret = process.env.GOOGLE_CLIENT_SECRET;
  const redirect_uri = process.env.GOOGLE_REDIRECT_URI;
  const get_user_url = process.env.GOOGLE_GET_USERINFO_URL;
  const code = req.query.code;
  const resp = await getToken(
    url,
    code,
    client_id,
    client_secret,
    redirect_uri,
    get_user_url
  );
  const user = await createUser(resp,"google");
  res.cookie("google", user, accessTokenCookieOptions);
  res.redirect(process.env.REDIRECT_URI_FRONTEND);
});

module.exports = router;
