import { useState } from "react";

import { Route, Routes, Link } from "react-router";
import "./App.css";
import CreatePost from "./pages/CreatePost";
import Feed from "./pages/Feed";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  return (
    <>
      <nav className="flex justify-center gap-4 p-4">
        <Link to="/">HOME</Link>
        <Link to="/about">ABOUT</Link>
        <Link to="/create-post">CREATE-POST</Link>
        <Link to="/feed">FEED</Link>
      </nav>
      <Routes className='bg-sky-300 w-screen h-screen overflow-hidden'>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/create-post" element={<CreatePost />} />
        <Route path="/feed" element={<Feed />} />
      </Routes>
    </>
  );
}

export default App;
