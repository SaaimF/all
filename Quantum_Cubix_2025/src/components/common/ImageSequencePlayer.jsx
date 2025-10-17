"use client";

import { useEffect, useRef, useState } from "react";

const ImageSequencePlayer = ({
  totalFrames,
  frameRate = 30,
  imagePath,
  filenamePrefix,
  padLength = 5,
  loop = true,
  reverseLoop = false, // NEW: set to true to enable reverse playback
  className = "w-full max-w-xl mx-auto",
}) => {
  const [currentFrame, setCurrentFrame] = useState(0);
  const frameRef = useRef(0);
  const directionRef = useRef(1); // 1 for forward, -1 for reverse
  const rafRef = useRef(null);
  const imagesRef = useRef([]);
  const previousTimeRef = useRef(0);
  const frameDuration = 1000 / frameRate;

  const pad = (n, width) => n.toString().padStart(width, "0");

  // Preload all images
  useEffect(() => {
    const preloadImages = () => {
      for (let i = 0; i < totalFrames; i++) {
        const img = new Image();
        img.src = `${imagePath}/${filenamePrefix}${pad(i, padLength)}.webp`;
        imagesRef.current[i] = img;
      }
    };
    preloadImages();
  }, [imagePath, filenamePrefix, padLength, totalFrames]);

  // Animation loop
  useEffect(() => {
    const updateFrame = (time) => {
      if (!previousTimeRef.current) previousTimeRef.current = time;

      const delta = time - previousTimeRef.current;

      if (delta >= frameDuration) {
        frameRef.current += directionRef.current;

        // Looping logic
        if (reverseLoop) {
          if (frameRef.current >= totalFrames - 1) {
            directionRef.current = -1;
          } else if (frameRef.current <= 0) {
            directionRef.current = 1;
          }
        } else {
          if (frameRef.current >= totalFrames) {
            if (loop) {
              frameRef.current = 0;
            } else {
              return;
            }
          }
        }

        setCurrentFrame(frameRef.current);
        previousTimeRef.current = time;
      }

      rafRef.current = requestAnimationFrame(updateFrame);
    };

    rafRef.current = requestAnimationFrame(updateFrame);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [totalFrames, frameRate, loop, reverseLoop]);

  const imageSrc = imagesRef.current[currentFrame]?.src;

  return (
    <div className={className}>
      {imageSrc && (
        <img
          src={imageSrc}
          alt={`Frame ${currentFrame}`}
          className="w-full h-auto"
          loading="eager"
        />
      )}
    </div>
  );
};

export default ImageSequencePlayer;
