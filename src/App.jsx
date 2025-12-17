import React from "react";
import Homepage from "./pages/Homepage";
import CompressPage from "./pages/CompressPage"; // 加入這行
import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import BackgroundRemove from "./pages/backgroundRemove";

function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/compress" element={<CompressPage />} /> {/* 加入這行 */}
        <Route path="/remove-bg" element={<BackgroundRemove />} />
      </Routes>
    </>
  );
}

export default App;
