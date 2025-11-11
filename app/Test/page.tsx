'use client'
import Image from "next/image";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useLenis from "../hooks/useLenis";
import { useContext, useEffect, useRef, useState } from "react";



gsap.registerPlugin(ScrollTrigger);


export default function Home() {
  useLenis()
      const tl1 = useRef(gsap.timeline())
      
      useGSAP(() => {
        tl1.current
          .fromTo('.flower',
              { rotate: 0, scale: 1, y:0, opacity: 0.7 },
              {
                  rotate: -110,
                  scale: 0.5,
                  y: '100vh',
                  opacity: 1,
                  scrollTrigger: {
                      start: 'top top',
                      end: '120% top',
                      scrub: true,
                      trigger: '.xx1',
                      // markers: true,
                      // pin: 'reveal',
                      // pinSpacing: false
                  }
              }
          )
      })
  return (
    <>
      <div className=" w-full h-[100vh] main-color relative xx1">
        <div className="absolute top-0 left-0 w-full h-full bg-[red]">
          <video className="w-full h-full object-cover" autoPlay muted loop>
            <source src="/assets/vid1.mp4" type="video/mp4" />
            {/* <source src="movie.ogg" type="video/ogg"/> */}
            Your browser does not support the video tag.
          </video> 
        </div>
        <div className="bg-[black] absolute top-0 left-0 w-full h-full opacity-[70%] mix-blend-multiply"></div>

        <div className="flex justify-between items-center w-full px-[20px] pt-[10px] overflow-hidden relative">

          <div className="border-[#FFEBC6] border-solid border-[0px] rounded-full relative mb-[20px] px-[6px] box-border">
            <img src="/assets/logo.svg" alt="" className="animate-rotates w-[120px]"/>
          </div>

          <div className="flex flex-col justify-between items-center gap-[10px] w-[80px]">
            <div className="w-full h-[5px] bg-[#FFEBC6]"></div>
            <div className="w-full h-[5px] bg-[#FFEBC6]"></div>
            <div className="w-full h-[5px] bg-[#FFEBC6]"></div>
          </div>

        </div>

        <div className="relative main-text text-[200px] mr-dafoe-regular text-center z-[1] mt-[-4%] pt-0">
          Floracasa
        </div>
          <div className="relative w-[35%] aspect-[0.85/1] mx-auto mt-[-12%] z-[0] flower">
          {/* <img src="./assets/flowers.png" alt="" /> */}
          <Image
          src={'/assets/flowers1.png'}
          fill={true}
          className="relative block"
          alt="a"
          
          />
        </div>
    
      </div>

      <div className="w-full ">
        <div className="px-[20px] w-full .second-color flex items-center justify-end">
          <img src="/assets/girl.png" alt="" className="w-[450PX]"/>
        </div>
        <div className="px-[20px] w-full main-color flex items-center justify-start">
          <img src="/assets/guy.png" alt="" className="w-[400PX]"/>
        </div>

      </div>
    </>
  );
}
