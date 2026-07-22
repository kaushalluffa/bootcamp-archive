const User = require("../models/User");

async function createUser(resp,userType){
    const userInDb = await User.exists({ userId: resp.data.id });

    if (!userInDb) {
      await User.create({
        accessToken: resp.access_token,
        refreshToken: resp.refresh_token,
        userId: resp.data.id,
        displayName: resp.data.name,
        provider: userType,
        expiresIn: resp.expires_in,
      });
      return resp.data.id;
    } else {
      await User.findOneAndUpdate(
        {
          userId: resp.data.id,
        },
        {
          accessToken: resp.access_token,
          refreshToken: resp.refresh_token,
          userId: resp.data.id,
          displayName: resp.data.name,
          provider: userType,
          expiresIn: resp.expires_in,
        }
      );
      return resp.data.id;
    }

}
module.exports = createUser