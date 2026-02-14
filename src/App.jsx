import Header from "./components/Header";
import Footer from "./components/Footer";

import { Routes, Route } from "react-router-dom";

import "./App.css";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Education from "./pages/Education";
import About from "./pages/AboutMe";
import Resume from "./pages/Resume";

import ScrollToTop from "./components/ScrollToTop";

import SpendWiseDetails from "./pages/SpendWiseDetails";
import MallocDetails from "./pages/MallocDetails";
import BleatBookDetails from "./pages/BleatBookDetails";

function App() {
  return (
    <>
      <div className="page-layout">
        <div>
          <Header />
        </div>
        <main className="page-content">
          <ScrollToTop />

          <div className="container mt-5">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/education" element={<Education />} />
              <Route path="/about" element={<About />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/spendwise-details" element={<SpendWiseDetails />} />
              <Route path="/malloc-details" element={<MallocDetails />} />
              <Route path="/bleatbook-details" element={<BleatBookDetails />} />
            </Routes>
          </div>
        </main>
        <div>
          <Footer />
        </div>
      </div>
    </>
  );
}

export default App;
