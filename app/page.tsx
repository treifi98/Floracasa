"use client";

import { useRef } from "react";
import Image from "next/image";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useLenis from "./hooks/useLenis";
import { Playfair_Display } from "next/font/google";
import InfiniteHorizontalScroll from "./components/InfiniteHorizontalScroll";

gsap.registerPlugin(ScrollTrigger);

const Playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic", "normal"],
});

const tags = [
  "Handcrafted Bouquets",
  "Luxury Roses",
  "Same-Day Delivery",
  "Wedding Arrangements",
  "Customized Gifts",
  "Premium Wrapping",
];

export default function Home() {
  // 🔹 FOR NOW: comment this out to verify snap works with plain scroll.
  // Once it's fine, you can hook Lenis + ScrollTrigger properly.
  useLenis();

  const container = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef(null);
  const sectionRefs = useRef<HTMLDivElement[]>([]);

  useGSAP(
    () => {
      // Timeline with ScrollTrigger attached directly
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".header",
          start: "top top",
          end: "100% top",
          scrub: true,
          pin: true, // pin the header (trigger)
          pinSpacing: false,
          

          // 🔹 Very obvious snap between start (0) and end (1)


          // markers: true,
        },
      });
      

      // Animations in that scrubbed timeline
      tl.fromTo(
        ".line-animation",
        { rotate: 0, y: 0, x: 0 },
        {
          rotate: -4,
          y: "-100vh",
          x: "-30%",
        },
        0 // start at time 0
      )
      .to(
        ".vid",
        {
          scale:1.3
        },
        0.1 // start at time 0
      )
      
    },
    { scope: container }
  );


  // -------------------------------------
      useGSAP(() => {
        sectionRefs.current.forEach((section, index) => {
          ScrollTrigger.create({
            trigger: section,
            start: "top center", // When the top of the section hits the center of the viewport
            end: "bottom center", // When the bottom of the section hits the center of the viewport
            // snap: 1, // Snap to the start of the section
            snap: [-0.5,0.5],
            // snap: (sectionRefs.current.length - 1),
            // scrub: true, // Optional: smooth scrubbing effect
            // pin: true, // Optional: pin the section while scrolling through its content
          });
        });

        // Cleanup ScrollTriggers on unmount
        return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      }, { scope: containerRef }); // Scope animations to the container

      
  // ------------------------------------

  return (
    <>
      <div ref={container} className="w-full overflow-hidden">
        {/* HERO / HEADER */}
        <div className="relative w-full h-[100vh] flex flex-col justify-between select-none header overflow-hidden">
          <div className="absolute top-0 left-0 h-[100vh] w-full">
            <video
              autoPlay
              muted
              loop
              className="w-full h-full relative object-cover object-center vid"
            >
              <source src="/assets/vid2.mp4" type="video/mp4" />
            </video>
            <div className="w-full h-full bg-[black] absolute top-0 left-0 opacity-[0.7]" />
          </div>

          {/* NAVBAR */}
          <div className="w-full px-[100px] h-[100px] relative flex justify-between items-center border-b-[1px] border-[#fff]">
            <div>
              <img src="/assets/logo.png" alt="" className="w-[140px]" />
            </div>
            <div className="flex items-baseline gap-[12px] text-[#fff] text-[20px] text-nowrap">
              <div>Home</div>
              <div className="text-[80px] leading-[0]">.</div>
              <div>Arrangements</div>
              <div className="text-[80px] leading-[0]">.</div>
              <div>Weddings &amp; Events</div>
              <div className="text-[80px] leading-[0]">.</div>
              <div>Best Sellers</div>
              <div className="text-[80px] leading-[0]">.</div>
              <div>Shop All</div>
              <div className="text-[80px] leading-[0]">.</div>
              <div>Corporate Services</div>
              <div className="text-[80px] leading-[0]">.</div>
              <div>About Us</div>
              <div className="text-[80px] leading-[0]">.</div>
              <div>Contact Us</div>
            </div>
            <div className="flex items-baseline gap-[10px] text-[#fff] text-[20px] text-nowrap">
              <div>Logo</div>
              <div className="text-[80px] leading-[0]">.</div>
              <div>Icon</div>
            </div>
          </div>

          <div className="text-[#fff] relative ml-[100px] leading-[650%] mt-[100px]">
            <div className={`text-[120px] italic ${Playfair.className}`}>
              Floracasa
            </div>
              <div className="text-[40px] relative w-fit">
              <span className="relative z-[1] w-fit">
                Signature Bouquets for Special Moments.
              </span>
                <div className="absolute w-[60%] h-[17px] bg-[#FFEBC6] opacity-[0.7] bottom-[28px] left-[10px] z-[0] rotate-[-2deg] rounded-es-md rounded-se-lg"></div>
            </div>
            <div className="mt-[20px] w-[200px] rounded-[20rem] bg-[#fff] flex justify-center items-center text-[20px] text-[#000] h-[56.76px] select-none hover:cursor-pointer opacity-[0.9]">
              Button
            </div>
          </div>

          <div
            className={`w-full flex justify-center items-center relative z-[99] text-[#fff] text-[140px] flex-nowrap text-nowrap ${Playfair.className} line-animation`}
          >
            <InfiniteHorizontalScroll
              speedSeconds={60}
              items={tags.map((label) => (
                <div className="flex items-center gap-[40px]" key={label}>
                  <div>{label}</div>
                  <div className="h-[40px] aspect-square rounded-full bg-[#fff] relative translate-y-[50%]" />
                </div>
              ))}
            />
          </div>


        </div>
        
        {/* ----------------------------------------------------------------- */}
          <div ref={containerRef} className="w-full relative">
            <div ref={el => sectionRefs.current[0] = el} className="w-full h-[100vh] bg-[#111111]">
  
                  <div className={`${Playfair.className} relative text-[#fff] text-[100px] text-center`}>Best Sellers</div>
                  <div className="text-[#fff] text-center text-[22px] max-w-[50%] mx-auto">
                    Explore <span className="relative"><span className="relative z-[1] font-black">Floracasa's</span> <span className="w-full h-[8px] bg-[#FFEBC6] absolute bottom-0 left-0 opacity-[0.6] rotate-[-1deg]"></span></span> Best Sellers—our most-loved bouquets, crafted with fresh, premium flowers and elegant wrapping. These favorites are the go-to choice for any occasion, guaranteed to impress from the moment they arrive. 🌸
                  </div>

                  <div className="w-full flex items-center justify-center gap-[80px] mt-[60px]">
                    <div className="flex flex-col justify-center items-center gap-[20px] group">
                      
                      <div className="relative flex justify-center items-center rounded-full h-[500px] aspect-square overflow-hidden border-[4px] border-[#fff] group-hover:shadow-[#333131] shadow-lg">
                        <div className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-[0.5] transition-all">
                          <img src="assets/b1.jpeg" alt="" className=" w-full h-full object-cover object-center rounded-full blur-sm" />
                          <div className="absolute bg-[#FFEBC6] w-full h-full top-0 left-0 opacity-[0.9] mix-blend-multiply"></div>
                        </div>
                          <div className="relative w-[400px] group-hover:w-[400px] transition-all">
                            <img src="assets/f1.png" alt="" className="w-full grayscale group-hover:grayscale-0 transition- all " />
                        </div>
                      </div>
                        <div className="relative text-[#fff] max-w-[400px] text-[18px] text-center opacity-0 translate-y-[-20px] group-hover:opacity-[1] transition-all duration-[0.3s] group-hover:translate-y-0 ">
                          <div className="absolute  w-full h-full flex flex-col gap-[5px] justify-center items-center shrink-0">
                            <div className="w-[60%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  "></div>
                            <div className="w-[50%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  rotate-[2deg]"></div>
                            <div className="w-[80%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  rotate-[-4deg] "></div>
                            <div className="w-[50%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  rotate-[6deg] "></div>
                          </div>
                          Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis, ad? Alias, autem accusantium. Architecto dignissimos animi nostrum officia consectetur, quaerat, quisquam, sapiente velit quae deserunt fuga reiciendis eum sit distinctio!
                        </div>
                    </div>
                    <div className="flex flex-col justify-center items-center gap-[20px] group">
                      
                      <div className="relative flex justify-center items-center rounded-full h-[500px] aspect-square overflow-hidden border-[4px] border-[#fff] group-hover:shadow-[#333131] shadow-lg">
                        <div className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-[0.5] transition-all">
                          <img src="assets/b1.jpeg" alt="" className=" w-full h-full object-cover object-center rounded-full blur-sm" />
                          <div className="absolute bg-[#FFEBC6] w-full h-full top-0 left-0 opacity-[0.9] mix-blend-multiply"></div>
                        </div>
                          <div className="relative w-[400px] group-hover:w-[400px] transition-all">
                            <img src="assets/f1.png" alt="" className="w-full grayscale group-hover:grayscale-0 transition- all " />
                        </div>
                      </div>
                        <div className="text-[#fff] max-w-[400px] text-[18px] text-center opacity-0 translate-y-[-20px] group-hover:opacity-[1] transition-all duration-[0.3s] group-hover:translate-y-0">
                                <div className="absolute  w-full h-max flex flex-col gap-[5px] justify-center items-center shrink-0">
                            <div className="w-[60%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  "></div>
                            <div className="w-[50%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  rotate-[2deg]"></div>
                            <div className="w-[80%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  rotate-[-4deg] "></div>
                            <div className="w-[50%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  rotate-[6deg] "></div>
                          </div>
                          Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        </div>
                    </div>
                    <div className="flex flex-col justify-center items-center gap-[20px] group">
                      
                      <div className="relative flex justify-center items-center rounded-full h-[500px] aspect-square overflow-hidden border-[4px] border-[#fff] group-hover:shadow-[#333131] shadow-lg">
                        <div className="absolute top-0 left-0 w-full h-full opacity-0 group-hover:opacity-[0.5] transition-all">
                          <img src="assets/b1.jpeg" alt="" className=" w-full h-full object-cover object-center rounded-full blur-sm" />
                          <div className="absolute bg-[#FFEBC6] w-full h-full top-0 left-0 opacity-[0.9] mix-blend-multiply"></div>
                        </div>
                          <div className="relative w-[400px] group-hover:w-[400px] transition-all">
                            <img src="assets/f1.png" alt="" className="w-full grayscale group-hover:grayscale-0 transition- all " />
                        </div>
                      </div>
                        <div className="text-[#fff] max-w-[400px] text-[18px] text-center opacity-0 translate-y-[-20px] group-hover:opacity-[1] transition-all duration-[0.3s] group-hover:translate-y-0">
                                <div className="absolute  w-full h-max flex flex-col gap-[5px] justify-center items-center shrink-0">
                            <div className="w-[60%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  "></div>
                            <div className="w-[50%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  rotate-[2deg]"></div>
                            <div className="w-[80%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  rotate-[-4deg] "></div>
                            <div className="w-[50%] h-[20px] bg-[#FFEBC6] opacity-[0.3]  rotate-[6deg] "></div>
                          </div>
                          Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis, ad? Alias, autem accusantium. 
                        </div>
                    </div>
                 
                    
          
                  </div>

            </div>
          </div>
            <div  className="w-full h-[100vh] bg-[blue]"></div>
      </div>
    </>
  );
}
