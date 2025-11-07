import React from 'react';
import gsap from 'gsap';
import { ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";
gsap.registerPlugin(ScrollTrigger,SplitText);
function App(props) {
    return (
        <div className='text-2xl text-blue-500 flex-center h-[100vh]'>App</div>
    );
}

export default App;