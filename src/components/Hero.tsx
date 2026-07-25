import { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [minTimeElapsed, setMinTimeElapsed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const showLoader = !isLoaded || !minTimeElapsed;

  // Force scroll position reset to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Guarantee page scroll is locked when loading
  useEffect(() => {
    if (showLoader) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [showLoader]);

  // Force video play inside React hook to bypass browser autoplay restrictions
  useEffect(() => {
    if (showLoader && videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.warn("Autoplay was prevented by browser security policy. Retrying play...", err);
        });
      }
    }
  }, [showLoader]);

  // Enforce 3-second minimum loading duration with smooth progress increment
  useEffect(() => {
    const startTime = Date.now();
    const duration = 3000; // 3 seconds

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(Math.floor((elapsed / duration) * 100), 99);
      setLoadingProgress(progress);

      if (elapsed >= duration) {
        setMinTimeElapsed(true);
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  // Preload images (using only existing files to prevent 404 network warnings and speed up loads)
  useEffect(() => {
    let loadedCount = 0;
    const tempImages: HTMLImageElement[] = [];
    let resolved = false;

    // Filter out missing frame ranges: 209-215, 222-228, 235-240
    const validFrameNumbers: number[] = [];
    for (let i = 1; i <= 313; i++) {
      if (!(i >= 209 && i <= 215) && !(i >= 222 && i <= 228) && !(i >= 235 && i <= 240)) {
        validFrameNumbers.push(i);
      }
    }

    const drawInitialFrame = (img: HTMLImageElement) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const imgWidth = img.naturalWidth || img.width;
      const imgHeight = img.naturalHeight || img.height;
      
      if (ctx && imgWidth && imgHeight) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const hRatio = canvas.width / imgWidth;
        const vRatio = canvas.height / imgHeight;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - imgWidth * ratio) / 2;
        const centerShift_y = (canvas.height - imgHeight * ratio) / 2;
        ctx.drawImage(img, 0, 0, imgWidth, imgHeight,
          centerShift_x, centerShift_y, imgWidth * ratio, imgHeight * ratio);
      }
    };

    const handleLoadComplete = () => {
      if (resolved) return;
      loadedCount++;
      if (loadedCount >= validFrameNumbers.length) {
        resolved = true;
        setIsLoaded(true);
      }
    };

    validFrameNumbers.forEach((frameNum, index) => {
      const img = new Image();
      const frameStr = frameNum.toString().padStart(3, '0');
      img.src = `/images/herosection/ezgif-frame-${frameStr}.png`;
      
      img.onload = () => {
        if (index === 0) {
          drawInitialFrame(img);
        }
        handleLoadComplete();
      };

      img.onerror = () => {
        console.warn(`Frame ezgif-frame-${frameStr}.png failed to load.`);
        handleLoadComplete();
      };

      tempImages[index] = img;
    });

    setImages(tempImages);

    // Fail-safe force loader resolve after 1.5 seconds if frames are cached
    const forceLoadTimeout = setTimeout(() => {
      if (!resolved) {
        resolved = true;
        setIsLoaded(true);
        if (tempImages[0]) {
          drawInitialFrame(tempImages[0]);
        }
      }
    }, 1500);

    return () => clearTimeout(forceLoadTimeout);
  }, []);

  const drawFrame = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imgWidth = img.naturalWidth || img.width;
    const imgHeight = img.naturalHeight || img.height;
    if (!imgWidth || !imgHeight) return;

    if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    const hRatio = canvas.width / imgWidth;
    const vRatio = canvas.height / imgHeight;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - imgWidth * ratio) / 2;
    const centerShift_y = (canvas.height - imgHeight * ratio) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, imgWidth, imgHeight,
       centerShift_x, centerShift_y, imgWidth * ratio, imgHeight * ratio);
  };

  // Render canvas frame tied to scroll progress (rAF-throttled to prevent frame stacking)
  useEffect(() => {
    let rafId: number | null = null;

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      if (images.length === 0 || !isLoaded) return;

      if (rafId !== null) return; // skip if a draw is already scheduled

      rafId = requestAnimationFrame(() => {
        const frameIndex = Math.min(
          images.length - 1,
          Math.floor(latest * images.length)
        );

        const img = images[frameIndex];
        if (img && (img.naturalWidth || img.width)) {
          drawFrame(img);
        }
        rafId = null;
      });
    });

    return () => {
      unsubscribe();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [scrollYProgress, images, isLoaded]);

  // Adjust canvas size on resize
  useEffect(() => {
    const handleResize = () => {
      if (images.length > 0 && isLoaded) {
        const frameIndex = Math.min(
          images.length - 1,
          Math.floor(scrollYProgress.get() * images.length)
        );
        const img = images[frameIndex];
        if (img && (img.naturalWidth || img.width)) {
          drawFrame(img);
        }
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [images, isLoaded, scrollYProgress]);

  // Complete progress bar when fully loaded
  const displayProgress = !isLoaded ? loadingProgress : 100;

  return (
    <div ref={containerRef} className="hero-scroll-container" id="home">
      <div className="hero-sticky">
        <canvas ref={canvasRef} className="hero-canvas"></canvas>
        <div className="canvas-gradient-overlay"></div>

        {/* Loading overlay with background video */}
        {showLoader && (
          <div className="hero-loader">
            <video 
              ref={videoRef}
              className="loader-video"
              src="/video/loading_page_video.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="loader-video-overlay"></div>
            
            <div className="loader-box glass-card">
              <div className="loader-title mono highlight">&gt; INITIATING 3D SYSTEM</div>
              <div className="loader-bar-bg">
                <div className="loader-bar-fill" style={{ width: `${displayProgress}%` }}></div>
              </div>
              <div className="loader-percentage mono">{displayProgress}% LOADED</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hero;
