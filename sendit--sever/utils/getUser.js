const axios = require('axios');

async function getUser(url,access_token, refresh_token, expires_in) {
  const response = await axios
    .get(url, {
      headers: {
        Authorization: `Bearer ${access_token}`,
        "Content-Type": "application/json",
      },
    })
    .then((res) => {
      return { access_token, refresh_token, expires_in, data: res.data };
    });
  return response;
}
module.exports = getUser