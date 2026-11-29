
"use client";

import React, { useState } from "react";
import { ScrollyCanvas } from "@/components/CanvasScroller/ScrollyCanvas";
import { Overlay } from "@/components/CanvasScroller/Overlay";
import { Preloader } from "@/components/CanvasScroller/Preloader";
import { Projects } from "@/components/Portfolio/Projects";
import { Certifications } from "@/components/Portfolio/Certifications";
import { ColorGradeSlider } from "@/components/Video/ColorGradeSlider";
import { DeveloperTerminal } from "@/components/Code/DeveloperTerminal";
import { Capabilities } from "@/components/Portfolio/Capabilities";
import { Philosophy } from "@/components/Portfolio/Philosophy";
import { Experience } from "@/components/Portfolio/Experience";
import { Contact } from "@/components/Portfolio/Contact";
import { Footer } from "@/components/Portfolio/Footer";

export default function HomePage() {
  const [loadedFrames, setLoadedFrames] = useState(0);
  const totalFrames = 180;

  return (
    <>
      <Preloader loaded={loadedFrames} total={totalFrames} />

      <ScrollyCanvas
        totalFrames={totalFrames}
        onLoadingProgress={(loaded) => {
          setLoadedFrames(loaded);
        }}
      >
        <Overlay />
      </ScrollyCanvas>

      <Philosophy />
      <Capabilities />
      <Projects />
      <Certifications />

      <div>
        <ColorGradeSlider />
      </div>

      <div>
        <DeveloperTerminal />
      </div>

      <Experience />
      <Contact />
      <Footer />
    </>
  );
}
