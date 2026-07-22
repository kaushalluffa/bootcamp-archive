const axios = require("axios");
const getUser = require("./getUser");
async function getToken(url,code, client_id, client_secret, redirect_uri,get_user_url) {
  let body = "grant_type=authorization_code";
  body += `&code=${code}`;
  body += `&client_id=${client_id}`;
  body += `&client_secret=${client_secret}`;
  body += `&redirect_uri=${redirect_uri}`;
  const headers = {
    "Content-Type": "application/x-www-form-urlencoded",
    Authorization: `Basic ${btoa(client_id + ":" + client_secret)}`,
  };
  const data = await axios.post(url, body, headers).then(async (res) => {
    const user = await getUser(get_user_url,
      res.data.access_token,
      res.data.refresh_token,
      res.data.expires_in
    );
    return user;
  });
  return data;
}
module.exports = getToken