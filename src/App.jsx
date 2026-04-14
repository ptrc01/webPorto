import Navbar from "./components/navbar";
import Hero from "./components/hero";
import Projects from "./components/projects";
import Stack from "./components/stack";
import Contact from "./components/contact";
import Footer from "./components/footer";
import "./styles.css";

export default function App() {
  return (
    <>
      <div className="app">
        <Navbar />

        <div className="container">
          <Hero />
          <Projects />
          <Stack />
          <Contact />
        </div>

        <Footer />
      </div>
    </>
  );
}