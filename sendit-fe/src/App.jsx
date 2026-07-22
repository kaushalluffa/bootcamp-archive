import axios from "axios";
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from './components/Navbar/Navbar'
import "./App.scss";
import Home from "./components/Home/Home";

function App() {
  // const [user, setUser] = useState(null);
  // const [playlists, setPlaylists] = useState([]);
  // function openWindow(){
  //   const windowOpened = window.open('http://localhost:8080/auth/spotify', '_blank', "widht=600,height=600")
  //   setTimeout(()=>{
  //     window.close()
  //   },2000)
  // }
  // function logIn() {
  //   axios.get("http://localhost:8080/users").then((res) => {
  //     setUser(res.data);
  //     console.log(res.data);
  //   });
  // }
  // function getPlaylists() {
  //   if (user) {
  //     axios
  //       .get(
  //         `https://api.spotify.com/v1/users/${user.userId}/playlists?limit=50`,
  //         {
  //           headers: {
  //             "Content-Type": "application/json",
  //             Authorization: `Bearer ${user.accessToken}`,
  //           },
  //         }
  //       )
  //       .then((res) => {
  //         const playlist = res.data.items.find((p) => p.name === "Youtube");
  //         setPlaylists(playlist);
  //         console.log(playlist);
  //       });
  //   }
  // }
  // function savePlaylists() {
  //   const data = {
  //     playlistId: playlists?.id,
  //     name: playlists?.name,
  //     public: playlists?.public,
  //     tracksHref: playlists?.tracks?.href,
  //     tracksTotal: playlists?.tracks?.total,
  //     type: playlists.type,
  //   };
  //   if (playlists) {
  //     axios
  //       .post(`http://localhost:8080/create-playlist`, data)
  //       .then((res) => console.log(res.data));
  //   }
  // }
  // function getPlaylistsSongs() {
  //   axios
  //     .get(`https://api.spotify.com/v1/playlists/${playlists.id}/tracks`, {
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${user.accessToken}`,
  //       },
  //     })
  //     .then((res) => console.log(res.data.items));
  // }
  return (
    <div className="App">
      {/* <button onClick={openWindow}>Open</button>
      <button onClick={logIn}>Login with youtube</button>
      <button onClick={getPlaylists}>Get playlists</button>
      <button onClick={savePlaylists}>Save playlists</button>
      <button onClick={getPlaylistsSongs}>Get playlists Song</button>
      <br /> */}
      {/* <ul>
        {playlistSongs && playlistSongs.map(s=>{
          return(
            <li></li>
          )
        })}
      </ul> */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/success" element={""}/>
      </Routes>
    </div>
  );
}

export default App;
