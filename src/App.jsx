import React from 'react';
import gsap from 'gsap';
import { ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";
gsap.registerPlugin(ScrollTrigger,SplitText);
import Navbar from "./Components/Navbar.jsx";
import Hero from "./Components/Hero.jsx";
import Cocktail from './Components/Cocktail.jsx';
function App(props) {
    return (
       <main>
           <Navbar/>
           <Hero/>
           <Cocktail/>
       </main>
    );
}

export default App;