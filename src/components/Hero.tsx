import React, { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import './Hero.css';

const FRAME_COUNT = 240;

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const tempImages: HTMLImageElement[] = [];

    const drawInitialFrame = (img: HTMLImageElement) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (ctx && img.naturalWidth) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const hRatio = canvas.width / img.naturalWidth;
        const vRatio = canvas.height / img.naturalHeight;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.naturalWidth * ratio) / 2;
        const centerShift_y = (canvas.height - img.naturalHeight * ratio) / 2;
        ctx.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight,
          centerShift_x, centerShift_y, img.naturalWidth * ratio, img.naturalHeight * ratio);
      }
    };

    const loadImage = (i: number) => {
      const img = new Image();
      const frameStr = i.toString().padStart(3, '0');
      img.src = `/images/herosection/ezgif-frame-${frameStr}.png`;
      img.onload = () => {
        loadedCount++;
        setLoadingProgress(Math.floor((loadedCount / FRAME_COUNT) * 100));
        
        if (i === 1) {
          drawInitialFrame(img);
        }

        if (loadedCount === FRAME_COUNT) {
          setIsLoaded(true);
        }
      };
      tempImages[i - 1] = img;
    };

    for (let i = 1; i <= FRAME_COUNT; i++) {
      loadImage(i);
    }
    setImages(tempImages);
  }, []);

  const drawFrame = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    const imgWidth = img.naturalWidth || img.width;
    const imgHeight = img.naturalHeight || img.height;
    if (!imgWidth || !imgHeight) return;

    const hRatio = canvas.width / imgWidth;
    const vRatio = canvas.height / imgHeight;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - imgWidth * ratio) / 2;
    const centerShift_y = (canvas.height - imgHeight * ratio) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, imgWidth, imgHeight,
       centerShift_x, centerShift_y, imgWidth * ratio, imgHeight * ratio);
  };

  // Render canvas frame tied to scroll progress
  useEffect(() => {
    return scrollYProgress.on("change", (latest) => {
      if (images.length === 0 || !isLoaded) return;
      
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(latest * FRAME_COUNT)
      );

      const img = images[frameIndex];
      if (img) {
        drawFrame(img);
      }
    });
  }, [scrollYProgress, images, isLoaded]);

  // Adjust canvas size on resize
  useEffect(() => {
    const handleResize = () => {
      if (images.length === FRAME_COUNT && isLoaded) {
        const frameIndex = Math.min(
          FRAME_COUNT - 1,
          Math.floor(scrollYProgress.get() * FRAME_COUNT)
        );
        const img = images[frameIndex];
        if (img) {
          drawFrame(img);
        }
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [images, isLoaded, scrollYProgress]);

  return (
    <div ref={containerRef} className="hero-scroll-container" id="about">
      <div className="hero-sticky">
        <canvas ref={canvasRef} className="hero-canvas"></canvas>
        <div className="canvas-gradient-overlay"></div>

        {/* Loading overlay */}
        {!isLoaded && (
          <div className="hero-loader">
            <div className="loader-box glass-card">
              <div className="loader-title mono highlight">&gt; INITIATING 3D SYSTEM</div>
              <div className="loader-bar-bg">
                <div className="loader-bar-fill" style={{ width: `${loadingProgress}%` }}></div>
              </div>
              <div className="loader-percentage mono">{loadingProgress}% LOADED</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hero;
