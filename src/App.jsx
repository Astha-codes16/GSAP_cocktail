import React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";  // <-- correct
gsap.registerPlugin(ScrollTrigger, SplitText);

import Navbar from "./Components/Navbar.jsx";
import Hero from "./Components/Hero.jsx";
import Cocktail from './Components/Cocktail.jsx';
import About from './Components/About.jsx';

function App() {
    return (
       <main>
           <Navbar/>
           <Hero/>
           <Cocktail/>
           <About/>
       </main>
    );
}

export default App;
