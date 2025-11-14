import React from 'react';
import {useGSAP} from "@gsap/react";
import {SplitText} from "gsap/SplitText";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger, SplitText);
function Hero(props) {
    useGSAP(()=>{
//we give it an empty array which means
// it only has to run in the start
        const heroSplit=new SplitText('.title',{type:'chars'});
        const paraSplit=new SplitText('.subtitle',{type:'lines'});
        //text-gradient is a utility class
        heroSplit.chars.forEach((char)=>char.classList.add('text-gradient'));
        gsap.from(heroSplit.chars,{
            yPercent:100,
            duration:1.8,
            ease:'expo.out',
            //each character will come one after another in a wave effect after 0.06 seconds
            stagger:0.06
        })
        gsap.from(paraSplit.lines,{
             opacity:0,
            yPercent:100,
            duration:1.8,
            ease:'expo.out',
            stagger:0.06,
            //this animation will start after the first one animation
            delay:1,

        })
        gsap.timeline({
            scrollTrigger:{
                //we have to trigger on hero section

              trigger:'#hero',
                //start when the top of homepage hits the top of the screen
                //end when bottom of homepade hits the top of screen
                start:'top top',
                end:'bottom top',
                //animation progress will be
                // directly related to the scroll
                scrub:true,
            }
        }).to('.right-leaf',{y:200},0)
            .to('.left-leaf',{y:-200},0)
    },[]);
    return (
        <>
            <section id='hero' className='noisy'>
            <h1 className='title'>MOJITO</h1>
                <img
                    src="/images/hero-left-leaf.png" alt='logo'
                     className='left-leaf'/>
                <img
                    src="/images/hero-right-leaf.png" alt='logo'
                    className='right-leaf'/>
                <div className='body'>
                    <div className='content'>
                        <div className='space-y-5 hidden md:block' >
                            <p>Cool. Crisp. Classic.</p>
                            <p className='subtitle'>
                                Sip the Spirit <br/> of Summer
                            </p>
                        </div>
                        <div className='view-cocktails'>
                        <p className='subtitle'>
                            Every cocktail on our menu is a blend of premium ingredients, creative flair, and timeless recipes - designed to delight your senses
                        </p>
                            <a href='#cocktails'>View Cocktails</a>
                        </div>
                    </div>
                </div>
            </section></>
    );
}

export default Hero;