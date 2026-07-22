const axios = require("axios");

async function getGoogleToken(code) {
  const url = "https://oauth2.googleapis.com/token";
  const client_id = process.env.GOOGLE_CLIENT_ID;
  const client_secret = process.env.GOOGLE_CLIENT_SECRET;
  let body = "grant_type=authorization_code";
  body += `&code=${code}`;
  body += `&client_id=${client_id}`;
  body += `&client_secret=${client_secret}`;
  body += `&redirect_uri=${process.env.GOOGLE_REDIRECT_URI}`;
  const headers = {
    "Content-Type": "application/x-www-form-urlencoded",
    Authorization: `Basic ${btoa(client_id + ":" + client_secret)}`,
  };
  const data = await axios.post(url, body,headers).then(async (res) => {
    const user = await getUser(res.data.access_token,res.data.refresh_token,res.data.expires_in)
    return user 
  });
  return data
}
async function getUser(access_token,refresh_token,expires_in){
    const response = await axios.get('https://www.googleapis.com/oauth2/v2/userinfo',{
        headers:{
            Authorization: `Bearer ${access_token}`,
            "Content-Type": "application/json"
        }
    }).then(res=>{
        return{access_token,refresh_token,expires_in,data:res.data}
    })
    return response
}
module.exports = getGoogleToken;
