"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent, motion } from "framer-motion";

const FRAME_COUNT = 80;

function getFramePath(index: number): string {
  const num = String(index + 1).padStart(3, "0");
  return `/frames/ezgif-frame-${num}.jpg`;
}

export default function HeadphoneScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const currentFrameRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  // Text overlay opacities
  const titleOpacity = useTransform(scrollYProgress, [0, 0.08, 0.15, 0.22], [1, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.22], [0, -60]);
  
  const text1Opacity = useTransform(scrollYProgress, [0.2, 0.28, 0.38, 0.44], [0, 1, 1, 0]);
  const text1X = useTransform(scrollYProgress, [0.2, 0.28], [-40, 0]);
  
  const text2Opacity = useTransform(scrollYProgress, [0.44, 0.52, 0.62, 0.68], [0, 1, 1, 0]);
  const text2X = useTransform(scrollYProgress, [0.44, 0.52], [40, 0]);
  
  const ctaOpacity = useTransform(scrollYProgress, [0.75, 0.85, 0.95, 1], [0, 1, 1, 1]);
  const ctaScale = useTransform(scrollYProgress, [0.75, 0.85], [0.9, 1]);

  // Preload all images
  useEffect(() => {
    let loaded = 0;
    const images: HTMLImageElement[] = [];

    const loadImage = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = getFramePath(index);
        img.onload = () => {
          loaded++;
          setLoadProgress(Math.round((loaded / FRAME_COUNT) * 100));
          resolve();
        };
        img.onerror = () => {
          loaded++;
          resolve();
        };
        images[index] = img;
      });
    };

    Promise.all(
      Array.from({ length: FRAME_COUNT }, (_, i) => loadImage(i))
    ).then(() => {
      imagesRef.current = images;
      setIsLoading(false);
      // Draw first frame
      drawFrame(0);
    });
  }, []);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[index];

    if (!canvas || !ctx || !img) return;

    // Set canvas resolution to match container
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, rect.width, rect.height);

    // Calculate "contain" fit
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = rect.width / rect.height;

    let drawWidth: number, drawHeight: number, drawX: number, drawY: number;

    if (imgAspect > canvasAspect) {
      drawWidth = rect.width;
      drawHeight = rect.width / imgAspect;
      drawX = 0;
      drawY = (rect.height - drawHeight) / 2;
    } else {
      drawHeight = rect.height;
      drawWidth = rect.height * imgAspect;
      drawX = (rect.width - drawWidth) / 2;
      drawY = 0;
    }

    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);

    // Cover watermark (Veo logo) by stamping a clean patch from the image itself
    // We take a patch from the right edge, just ABOVE the watermark, to match texture exactly
    const patchRelativeW = 0.15; // 15% of width
    const patchRelativeH = 0.15; // 15% of height
    
    const srcX = img.naturalWidth * (1 - patchRelativeW);
    const srcY = img.naturalHeight * (1 - (patchRelativeH * 2)); // Grab from above
    const srcW = img.naturalWidth * patchRelativeW;
    const srcH = img.naturalHeight * patchRelativeH;

    const destW = drawWidth * patchRelativeW;
    const destH = drawHeight * patchRelativeH;
    const destX = drawX + drawWidth - destW;
    const destY = drawY + drawHeight - destH;

    ctx.drawImage(
      img,
      srcX, srcY, srcW, srcH,       // Source patch
      destX, destY, destW, destH    // Destination (bottom right corner)
    );
  }, []);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const index = Math.min(Math.round(latest), FRAME_COUNT - 1);
    if (index !== currentFrameRef.current) {
      currentFrameRef.current = index;
      drawFrame(index);
    }
  });

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      drawFrame(currentFrameRef.current);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  return (
    <section id="scroll-animation" ref={containerRef} className="relative h-[400vh]">
      {/* Sticky Canvas Container */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Loading State */}
        {isLoading && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-6 bg-[#050505]">
            <div className="spinner" />
            <div className="flex flex-col items-center gap-2">
              <p className="text-white/60 text-sm tracking-widest uppercase">
                Loading Experience
              </p>
              <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#c9a84c] transition-all duration-300 ease-out rounded-full"
                  style={{ width: `${loadProgress}%` }}
                />
              </div>
              <p className="text-white/40 text-xs tabular-nums">{loadProgress}%</p>
            </div>
          </div>
        )}

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ display: isLoading ? "none" : "block" }}
        />

        {/* Text Overlays */}
        {!isLoading && (
          <>
            {/* Title Section - 0% */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-4"
              style={{ opacity: titleOpacity, y: titleY }}
            >
              <motion.p
                className="text-[#c9a84c] text-sm md:text-base tracking-[0.3em] uppercase mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
              >
                Introducing
              </motion.p>
              <motion.h1
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white/90 text-center"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.8 }}
              >
                Zenith X
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl text-white/50 mt-4 tracking-wide"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                Precision Redefined
              </motion.p>
              <motion.div
                className="mt-12 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
              >
                <p className="text-white/30 text-xs tracking-[0.2em] uppercase">Scroll to explore</p>
                <div className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
              </motion.div>
            </motion.div>

            {/* Text 1 - 30% - Left aligned */}
            <motion.div
              className="absolute left-6 md:left-16 lg:left-24 top-1/2 -translate-y-1/2 z-10 pointer-events-none max-w-md"
              style={{ opacity: text1Opacity, x: text1X }}
            >
              <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-3">
                Craftsmanship
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white/90 leading-tight">
                Swiss Precision
                <br />
                Engineering
              </h2>
              <p className="text-white/50 mt-4 text-sm md:text-base leading-relaxed max-w-sm">
                Every component meticulously crafted. 142 individual parts assembled 
                by master watchmakers in Le Locle, Switzerland.
              </p>
            </motion.div>

            {/* Text 2 - 60% - Right aligned */}
            <motion.div
              className="absolute right-6 md:right-16 lg:right-24 top-1/2 -translate-y-1/2 z-10 pointer-events-none max-w-md text-right"
              style={{ opacity: text2Opacity, x: text2X }}
            >
              <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-3">
                Innovation
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white/90 leading-tight">
                El Primero
                <br />
                Movement
              </h2>
              <p className="text-white/50 mt-4 text-sm md:text-base leading-relaxed max-w-sm ml-auto">
                36,000 vibrations per hour. The world&apos;s most precise 
                series-made chronograph movement since 1969.
              </p>
            </motion.div>

            {/* CTA - 90% */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-4"
              style={{ opacity: ctaOpacity, scale: ctaScale }}
            >
              <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-4">
                The Masterpiece
              </p>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white/90 text-center">
                Experience Mastery
              </h2>
              <p className="text-white/50 mt-4 text-base md:text-lg text-center max-w-lg">
                Where centuries of tradition meet cutting-edge precision.
              </p>
              <a
                href="#reserve"
                className="mt-8 pointer-events-auto px-8 py-3 bg-[#c9a84c] text-black font-semibold text-sm tracking-wider uppercase rounded-none hover:bg-[#e8d48b] transition-all duration-300 hover:shadow-[0_0_30px_rgba(201,168,76,0.3)]"
              >
                Reserve Yours
              </a>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
