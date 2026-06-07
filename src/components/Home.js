import React from "react";
import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
//import "./Home.css";
const Home = () => {
  return (
    <div className="home-container">
      <TopBar />
      <Dashboard />
    </div>
  );
};

export default Home;
