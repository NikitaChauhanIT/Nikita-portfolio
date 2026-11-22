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
      {/* 2K Cinematic Sequence Preloader */}
      <Preloader loaded={loadedFrames} total={totalFrames} />

      {/* Scrollytelling 500vh Sticky Canvas & Dual Parallax Overlay */}
      <ScrollyCanvas
        totalFrames={totalFrames}
        onLoadingProgress={(loaded) => {
          if (loaded <= 7) setLoadedFrames(loaded);
        }}
      >
        <Overlay />
      </ScrollyCanvas>

      {/* Profile introduction */}
      <Philosophy />

      {/* Verified skills and interests */}
      <Capabilities />

      {/* Project catalog */}
      <Projects />

      {/* Verified certificates and achievements */}
      <Certifications />

      {/* Adapted profile focus comparison, retaining the draggable interaction */}
      <div>
        <ColorGradeSlider />
      </div>

      {/* Signature Module 2: Interactive Developer Terminal */}
      <div>
        <DeveloperTerminal />
      </div>

      {/* Education and internship placeholder */}
      <Experience />

      {/* Closing section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </>
  );
}
