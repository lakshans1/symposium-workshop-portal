
import Header from "./components/Header";

import Home from "./pages/Home";
import Workshops from "./pages/Workshops";
import Register from "./pages/Register";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/workshops" element={<Workshops />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
}

export default App;
