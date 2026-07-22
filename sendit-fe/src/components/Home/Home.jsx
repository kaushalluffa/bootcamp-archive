import React from "react";
import { FaSpotify, FaYoutube, FaApple } from "react-icons/fa";
import { Link } from "react-router-dom";
const Home = () => {
  return (
    <div className="home">
      {/* <FaApple />
      <FaSpotify />
      <FaYoutube /> */}
      <div className="home__content">
        <div className="home__content--info">
          We help you to transfer your playlist from your one online music
          service to another in an easy manner. You don't need to worry about
          doing it manually we will do it for you automatically and faster.
        </div>
      </div>
      <button><Link to="/dashboard">Get Started</Link></button>
    </div>
  );
};

export default Home;
