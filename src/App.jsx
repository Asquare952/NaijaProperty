import { Route, Routes } from "react-router";
// import Header from "./components/Header";
import Home from "./pages/home/Home";
import About from "./pages/about/About"
import Villas from "./pages/villas/Villas"
import Contact from "./pages/contact/Contact"

function App() {
  return (
    <>
      <section>
        {/* <Header /> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/villas" element={<Villas />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </section>
    </>
  );
}

export default App;
