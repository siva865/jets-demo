import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Intro from "./Components/Intro";
import Experience from "./Components/Experience";
import Fleet from "./Components/Fleet";
import Destinations from "./Components/Destinations";
import About from "./Components/About";
import CTA from "./Components/CTA";
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="bg-[#f3f1ec] text-[#111]">
      <Navbar />

      <main>
        <Hero />
        <Intro />
        <Experience />
        <Fleet />
        <Destinations />
        <About />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}

export default App;