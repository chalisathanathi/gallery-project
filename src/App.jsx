import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./Navbar";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      {/* <Routes>
        <Route path="/work" element={<div>Work</div>} />
        <Route path="/playground" element={<div>Playground</div>} />
        <Route path="/about" element={<div>About</div>} />
        <Route path="/contact" element={<div>Contact</div>} />
      </Routes> */}
    </BrowserRouter>
  );
}