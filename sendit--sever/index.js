const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");
mongoose.connect(process.env.MONGO);

//routes
const spotifyLogin = require("./auth/spotifyLogin");
const googleAuth = require("./auth/googleAuth");
const spotifySuccessRoute = require("./routes/spotifySuccessRoute");
const googleSuccessRoute = require("./routes/googleSuccessRoute");
const getSpotifyPlaylistsRoute = require("./routes/getSpotifyPlaylists");
const getGooglePlaylistRoute = require("./routes/getGooglePlaylists");
const convertToYoutubeRoute = require("./routes/convertToYoutube");
//middleware
app.use(cookieParser());
app.use(cors({ origin: "https://senditapp.netlify.app/", credentials: true }));
app.use(express.json());

app.get("/", (req, res) => {
  console.log(req.cookies);
  res.send(req.cookies);
});

//spotify oauth
app.get("/spotifylogin", spotifyLogin);
app.use("/spotifysuccess", spotifySuccessRoute);

//google login
app.get("/googlelogin", googleAuth);
app.use("/googlesuccess", googleSuccessRoute);

//spotify data crud
app.use("/getSpotifyPlaylists", getSpotifyPlaylistsRoute);

//google crud
app.use("/getGooglePlaylist", getGooglePlaylistRoute);
app.use("/convertToYoutube", convertToYoutubeRoute);

app.listen(process.env.PORT, () => {
  console.log(`listening on port ${process.env.PORT}`);
});
