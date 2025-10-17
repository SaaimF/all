import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, ZoomOut, X } from "lucide-react";

const ImagePanZoomViewer = ({
  image,
  alt,
  title,
  subtitle,
  tags = [],
  onClose,
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [boundingRect, setBoundingRect] = useState(null);
  const [dragConstraints, setDragConstraints] = useState({ top: 0, bottom: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [cursorType, setCursorType] = useState('zoom-in');
  const imageRef = useRef(null);

  // Function to calculate drag constraints based on viewport and image size
  const calculateDragConstraints = () => {
    if (!imageRef.current) return { top: 0, bottom: 0 };
    
    const viewportHeight = window.innerHeight;
    const imageHeight = imageRef.current.offsetHeight;
    const imageTop = imageRef.current.offsetTop;
    
    // Calculate how much the image can move up and down
    const maxUp = Math.max(0, imageHeight - viewportHeight) / 2;
    const maxDown = Math.max(0, imageHeight - viewportHeight) / 2;
    
    return {
      top: -maxUp - 100,
      bottom: maxDown + 100
    };
  };

  // Function to get and update bounding rect
  const updateBoundingRect = () => {
    if (imageRef.current) {
      const rect = imageRef.current.getBoundingClientRect();
      setBoundingRect({
        top: rect.top,
        left: rect.left,
        right: rect.right,
        bottom: rect.bottom,
        width: rect.width,
        height: rect.height,
        x: rect.x,
        y: rect.y
      });
      
      // Update drag constraints when bounding rect changes
      const constraints = calculateDragConstraints();
      setDragConstraints(constraints);
    }
  };

  // Function to get center point of the image
  const getImageCenter = () => {
    if (boundingRect) {
      return {
        x: boundingRect.left + boundingRect.width / 2,
        y: boundingRect.top + boundingRect.height / 2
      };
    }
    return null;
  };

  // Function to check if a point is within the image bounds
  const isPointInImage = (x, y) => {
    if (boundingRect) {
      return x >= boundingRect.left && 
             x <= boundingRect.right && 
             y >= boundingRect.top && 
             y <= boundingRect.bottom;
    }
    return false;
  };

  // Update bounding rect when component mounts and when zoom state changes
  useEffect(() => {
    // Delay to ensure image has rendered with new dimensions after animation
    const timer = setTimeout(() => {
      updateBoundingRect();
    }, 600); // Slightly longer delay to account for animation duration
    
    return () => clearTimeout(timer);
  }, [isZoomed]);

  // Update constraints when animation completes
  useEffect(() => {
    if (!isAnimating) {
      const timer = setTimeout(() => {
        updateBoundingRect();
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  // Update bounding rect on window resize
  useEffect(() => {
    const handleResize = () => updateBoundingRect();
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update cursor when zoom state changes
  useEffect(() => {
    if (!isAnimating && !isDragging) {
      setCursorType(isZoomed ? 'grab' : 'zoom-in');
    }
  }, [isZoomed, isAnimating, isDragging]);

  // Update bounding rect when image loads
  const handleImageLoad = () => {
    updateBoundingRect();
  };

  // Reset drag position to center
  const resetDragPosition = () => {
    setDragY(0);
  };

  // Function to determine cursor type
  const getCursorType = () => {
    if (isDragging) return 'grabbing';
    if (isAnimating) return 'wait';
    if (isZoomed) return 'grab';
    return 'zoom-in';
  };

  // Handle drag start
  const handleDragStart = () => {
    setIsDragging(true);
    setCursorType('grabbing');
  };

  // Handle drag end
  const handleDragEnd = () => {
    // Small delay to prevent click event from firing after drag
    setTimeout(() => {
      setIsDragging(false);
      setCursorType(isZoomed ? 'grab' : 'zoom-in');
    }, 100);
  };

  // Animated zoom in function
  const handleZoomIn = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setIsZoomed(true);
    setCursorType('wait');
    
    // Reset animation state after transition completes
    setTimeout(() => {
      setIsAnimating(false);
      setCursorType('grab');
    }, 500);
  };

  // Animated zoom out function
  const handleZoomOut = () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setIsZoomed(false);
    setCursorType('wait');

    // Reset animation state after transition completes
    setTimeout(() => {
      setIsAnimating(false);
      setCursorType('zoom-in');
    }, 500);
  };

  // Handle image click with drag check
  const handleImageClick = (e) => {
    e.stopPropagation();
    
    // Only toggle zoom if not dragging and not animating
    if (!isDragging && !isAnimating) {
      if (isZoomed) {
        handleZoomOut();
      } else {
        handleZoomIn();
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex justify-center items-start bg-black/90 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        drag={isZoomed ? "y" : false}
        dragConstraints={isZoomed ? dragConstraints : undefined}
        dragElastic={0.1}
        dragMomentum={false}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        whileDrag={{ 
          scale: 1.02,
          transition: { duration: 0.2 }
        }}
        animate={{ 
          y: 0,
          scale: isZoomed ? 1 : 0.95,
          transition: { 
            type: "spring", 
            stiffness: 300, 
            damping: 30,
            duration: 0.5
          }
        }}
        className={`select-none cursor-${getCursorType()}`}
      >
        <motion.div
          className="relative"
          animate={{
            width: isZoomed ? "90vw" : "auto",
            height: isZoomed ? "auto" : "90vh",
            transition: {
              type: "spring",
              stiffness: 300,
              damping: 30,
              duration: 0.5
            }
          }}
        >
          <Image
            ref={imageRef}
            src={image}
            alt={alt}
            width={1200}
            height={800}
            className={`object-contain transition-all duration-500 mx-auto ${
              isZoomed ? "w-full h-auto" : "w-full h-full"
            }`}
            priority
            draggable={false}
            onLoad={handleImageLoad}
            onClick={handleImageClick}
          />
        </motion.div>
      </motion.div>
    
    </motion.div>
  );
 };

export default ImagePanZoomViewer;
