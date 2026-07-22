const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  accessToken: String,
  refreshToken: String,
  userId: String,
  displayName: String,
  provider: String,
  expiresIn: Number
});
module.exports = mongoose.model("User", schema);
