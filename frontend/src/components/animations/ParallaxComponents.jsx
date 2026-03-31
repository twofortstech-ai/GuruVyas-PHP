import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

// Parallax Section wrapper
export const ParallaxSection = ({ children, className = '', speed = 0.5 }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100 * speed, -100 * speed]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
};

// Parallax Background Image
export const ParallaxImage = ({ src, alt, className = '', speed = 0.3 }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [-50 * speed, 50 * speed]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  return (
    <motion.div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img 
        src={src} 
        alt={alt} 
        style={{ y, scale }}
        className="w-full h-full object-cover"
      />
    </motion.div>
  );
};

// Parallax Hero with overlay
export const ParallaxHero = ({ 
  backgroundImage, 
  children, 
  overlayClass = "hero-gradient",
  className = "",
  minHeight = "min-h-[70vh]"
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.5]);

  return (
    <section ref={ref} className={`relative ${minHeight} flex items-center overflow-hidden ${className}`}>
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <motion.img 
          src={backgroundImage} 
          alt="Background" 
          className="w-full h-full object-cover"
          style={{ opacity }}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
        <div className={`absolute inset-0 ${overlayClass}`}></div>
      </motion.div>
      <div className="relative z-10 w-full">
        {children}
      </div>
    </section>
  );
};

// Floating parallax element
export const FloatingParallax = ({ children, className = '', direction = 'up' }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const yRange = direction === 'up' ? [50, -50] : [-50, 50];
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, direction === 'up' ? 5 : -5]);

  return (
    <motion.div ref={ref} style={{ y, rotate }} className={className}>
      {children}
    </motion.div>
  );
};
