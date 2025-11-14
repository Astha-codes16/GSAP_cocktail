import React from 'react';
import { navLinks } from "../../Constants/index.js";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger"; // <--- 1. Import ScrollTrigger

gsap.registerPlugin(ScrollTrigger); // <--- 2. Register the plugin

function Navbar(props) {
    useGSAP(() => {
        // Target the <nav> element for the animation
        const navTween = gsap.to('nav', {
            // New styles when the animation is complete
            backgroundColor: 'rgba(0, 0, 0, 0.5)', // Use rgba for transparency/blur
            backdropFilter: 'blur(10px)', // The correct CSS property for the blur effect
            ease: 'power1.inOut',
            duration: 0.5, // Reduced duration for a snappier feel

            // ScrollTrigger configuration
            scrollTrigger: {
                trigger: 'nav',
                start: 'bottom top', // Starts when the bottom of <nav> hits the top of the viewport
                toggleActions: 'play none none reverse', // Play on scroll down, reverse on scroll up
                // Optionally add scrub: true for a continuous animation linked to scroll position
                // scrub: true,
            }
        });

        // Initial state (optional, based on your CSS default)
        // If your initial CSS has background-color: transparent, you don't need a .fromTo or .from
        // If you need to explicitly ensure the navbar is clear at the start, you can use:
        // gsap.set('nav', {backgroundColor: 'transparent', backdropFilter: 'blur(0px)'});

    }, []); // Empty dependency array ensures it runs once on mount

    return (
        <nav className="fixed w-full z-50"> {/* Add fixed positioning and full width for the sticky effect */}
            <div className="flex justify-between items-center max-w-7xl mx-auto p-4">
                <a href="#home" className="flex items-center gap-2 text-white">
                    <img src="/images/logo.png" alt="logo" className="h-8 w-auto" />
                    <p className="font-bold text-xl">Velvet Pour</p>
                </a>
                <ul className="flex gap-6">
                    {navLinks.map((link) => (
                        <li key={link.id}>
                            <a href={`#${link.id}`} className="text-white hover:text-gray-300 transition duration-300">
                                {link.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;