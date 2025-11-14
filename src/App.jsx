import React from 'react';
import gsap from 'gsap';
import { ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";
gsap.registerPlugin(ScrollTrigger,SplitText);
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
function App(props) {
    return (
       <main>
           <Navbar/>
           <Hero/>
           <div className='h-dvh bg-black'></div>
       </main>
    );
}

export default App;