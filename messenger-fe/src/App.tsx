import { Route, Routes } from "react-router-dom";
import Signup from "./components/Signup/Signup";
import Login from "./components/Login/Login";
import Chats from "./components/Chats/Chats";

import { loadErrorMessages, loadDevMessages } from "@apollo/client/dev";
import { useEffect } from "react";

const env = "dev";
function App() {
  if (env === "dev") {
    // Adds messages only in a dev environment

    loadDevMessages();

    loadErrorMessages();
  }
  useEffect(() => {
    const queryString = window.location.search;
    if (queryString) {
      console.log(queryString, "queryString");
    }
  }, []);
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/chats" element={<Chats />} />
        <Route path="/chats/:conversationId" element={<Chats />} />
      </Routes>
    </>
  );
}

export default App;
