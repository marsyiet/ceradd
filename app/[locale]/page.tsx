"use client"

import { useEffect, useRef, useState } from "react";
import About from "@/components/custom/about";
import Articles from "@/components/custom/articles";
import CtaVolunteer from "@/components/custom/cta";
import Footer from "@/components/custom/footer";
import Hero from "@/components/custom/hero";
import Mission from "@/components/custom/mission";
import Navbar from "@/components/custom/navbar";
import PartnersScroll from "@/components/custom/partners-scroll";
import ProgressBar from "@/components/custom/progress-bar";
import ScrollToTop from "@/components/custom/scroll-to-top";
import SmoothScroll from "@/components/custom/smooth-scroll";
import Stories from "@/components/custom/stories";
import Timeline from "@/components/custom/timeline";
import Metrics from "@/components/custom/metrics";
import Team from "@/components/custom/team";

export default function Home() {
  const footerRef = useRef<HTMLDivElement>(null);
  const [footerHeight, setFooterHeight] = useState(0);

  useEffect(() => {
    const update = () => setFooterHeight(footerRef.current?.offsetHeight ?? 0);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div className="">
      <SmoothScroll />

      <div ref={footerRef} className="fixed bottom-0 inset-x-0 z-0">
        <Footer />
      </div>

      <main className="relative z-10 bg-transparent" style={{ marginBottom: footerHeight }}>
        <Navbar className="fixed z-50 top-0" effect />
        <Hero />

        {/* <PartnersScroll /> */}
        <About />
        <Mission />
        {/* <Stories /> */}
        {/* <Articles /> */}
        <Metrics />
        <Timeline />
        <Team />
        <CtaVolunteer />
        <ProgressBar />
      </main>
      <ScrollToTop />
    </div>
  );
}