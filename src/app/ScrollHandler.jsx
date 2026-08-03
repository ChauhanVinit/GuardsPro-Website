"use client";
import { useEffect } from "react";

export default function ScrollHandler() {
  useEffect(() => {
    const bar = document.querySelector(".custom-scrollbar");

    const handleScroll = () => {
        const scrollTop = window.scrollY;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = scrollTop / docHeight;

        bar.style.top = `${scrollPercent * 80 + 2}%`; // keeps inside viewport
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    }, []);

  return null;
}