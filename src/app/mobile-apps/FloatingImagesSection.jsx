"use client";
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import mobileAppImgB from "../../assets/images/mobile-app-03.png";
import mobileAppImgC from "../../assets/images/mobile-app-04.png";
import mobileAppImgD from "../../assets/images/mobile-app-05.png";
import mobileAppImgE from "../../assets/images/mobile-app-06.png";
import mobileAppImgF from "../../assets/images/mobile-app-07.png";
import mobileAppImgG from "../../assets/images/mobile-app-08.png";

gsap.registerPlugin(ScrollTrigger);

const FloatingImagesSection = ({
  title = 'User-friendly & Affordable',
  topRow = [mobileAppImgB, mobileAppImgC, mobileAppImgD],
  bottomRow = [mobileAppImgD, mobileAppImgE, mobileAppImgF, mobileAppImgG],
}) => {
  const sectionRef = useRef(null);
  const floatingRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    const el = floatingRef.current;
    const textEl = textRef.current;
    const images = el.querySelectorAll("img");

    // Animate wrapper (slide up effect)
    gsap.set(el, { top: "100%" });
    const tween = gsap.to(el, {
      top: "0%",
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=200%",
        scrub: 1.8,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    // Text scaling
    gsap.set(textEl, { scale: 1 });
    const textTween = gsap.to(textEl, {
      scale: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=200%",
        scrub: 1.8,
      },
    });

    // Timeline for images (animate separately)
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top center",
        end: "+=200%",
        scrub: 1.5,
      },
    });                  

    // Each image separately with its own delay/duration
    tl.from(images[0], { opacity: 0, y: 100, duration: 1, ease: "power3.out" }, 0)
      .from(images[1], { opacity: 0, y: 100, duration: 1, ease: "power3.out" }, 0.3)
      .from(images[2], { opacity: 0, y: 100, duration: 1, ease: "power3.out" }, 0.6)
      .from(images[3], { opacity: 0, y: 100, duration: 1, ease: "power3.out" }, 0.9)
      .from(images[4], { opacity: 0, y: 100, duration: 1, ease: "power3.out" }, 1.2)
      .from(images[5], { opacity: 0, y: 100, duration: 1, ease: "power3.out" }, 1.5)
      .from(images[6], { opacity: 0, y: 100, duration: 1, ease: "power3.out" }, 1)
      .from(images[7], { opacity: 0, y: 100, duration: 1, ease: "power3.out" }, 1.5);

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      textTween.scrollTrigger?.kill();
      textTween.kill();
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  return (
    <div ref={sectionRef} className="w-full relative h-screen bg-[#131F5D] py-20 mb-10 overflow-hidden">
      <div ref={textRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <h1 className="text-nowrap text-center text-[72px] leading-[1.2] font-semibold tracking-[-1px] text-white/80">
          {title}
        </h1>
      </div>
      
      <div ref={floatingRef} className="w-full max-w-[1240px] mx-auto relative h-full">
        <div className="absolute w-full grid grid-cols-12 items-start top-[calc(50%-200px)] z-30">
          {topRow.map((imgSrc, idx) => (
            <div key={idx} className="col-span-4 flex justify-center">
              <Image src={imgSrc} alt="" className={idx === 0 ? "w-[350px] relative -left-34 -top-26" : idx === 1 ? "w-[180px] relative -top-20" : "w-[400px] relative -top-20"} />
            </div>
          ))}
        </div>

        <div className="absolute w-full grid grid-cols-12 items-start bottom-[calc(50%-400px)] z-20">
          {bottomRow.map((imgSrc, idx) => (
            <div key={idx} className="col-span-3 flex justify-center">
              <Image src={imgSrc} alt="" className={idx === 0 ? "w-[197px] relative top-10" : idx === 1 ? "w-[172px] relative -top-18" : idx === 2 ? "w-[198px] relative top-20" : idx === 3 ? "w-[189px] relative left-0 top-30" : ""} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FloatingImagesSection;

