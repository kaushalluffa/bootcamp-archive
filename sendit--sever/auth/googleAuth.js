const qs = require("querystring");
function googleAuth(req, res) {
  const queryParams = qs.stringify({
    redirect_uri: process.env.GOOGLE_REDIRECT_URI,
    client_id: process.env.GOOGLE_CLIENT_ID,
    access_type: "offline",
    response_type: "code",
    prompt: "consent",
    scope: [
      "https://www.googleapis.com/auth/userinfo.email",
      "https://www.googleapis.com/auth/userinfo.profile",
      "https://www.googleapis.com/auth/youtube",
      "https://www.googleapis.com/auth/youtube.force-ssl",
    ].join(" "),
  });
  res.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${queryParams}`);
}
module.exports = googleAuth