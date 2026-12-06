import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Intro from "./components/Intro";
import BackToTop from "./components/BackToTop";
import { useState } from "react";



// Opening animation plays on every load (skipped for reduced-motion users).
const SHOW_INTRO =
  typeof window !== "undefined" &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function App(){

const [showIntro,setShowIntro]=useState(SHOW_INTRO);
// The site mounts as the intro starts fading out, so the hero's own
// animations (and the avatar's hello wave) begin right when it is revealed.
const [ready,setReady]=useState(!SHOW_INTRO);

return(

<>

{showIntro && (
  <Intro onReveal={()=>setReady(true)} onDone={()=>setShowIntro(false)} />
)}

{ready && (
<>
<Navbar/>

<main className="overflow-hidden">
  <Hero/>
  <About/>
  <Skills/>
  <Experience/>
  <Projects/>
  <Certifications/>
  <Achievements/>
  <Contact/>
</main>

<Footer/>
<BackToTop/>
</>
)}

</>

)

}


export default App;