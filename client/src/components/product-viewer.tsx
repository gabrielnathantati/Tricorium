import { useState, useRef, useEffect } from "react";
import { 
  motion, 
  useMotionValue, 
  useTransform, 
  useSpring, 
  PanInfo, 
  useAnimationFrame,
  useMotionValueEvent
} from "framer-motion";
import { Rotate3d } from "lucide-react";

interface ProductViewerProps {
  images: string[];
}

export function ProductViewer({ images }: ProductViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // 3D Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || isDragging) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    
    const xPct = mouseXPos / width - 0.5;
    const yPct = mouseYPos / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    if (!isDragging) {
      x.set(0);
      y.set(0);
    }
  };

  // Rotation Logic
  const rotation = useMotionValue(0);
  const dragX = useMotionValue(0);
  
  // Auto-rotation speed (pixels per frame) - REMOVED

  // Sync drag to rotation when dragging
  useMotionValueEvent(dragX, "change", (latest) => {
    if (isDragging) {
       // We need to keep the rotation value in sync with drag but relative
       // easier: just let drag drive the index directly, or update rotation
       // Actually, let's just add the delta.
    }
  });

  // Simplified: Map a single "Rotation" value to the index
  useMotionValueEvent(rotation, "change", (latest) => {
    const sensitivity = 100; // pixels per image
    const idx = Math.floor(latest / -sensitivity); 
    const safeIndex = ((idx % images.length) + images.length) % images.length;
    setCurrentIndex(safeIndex);
  });

  const onDragStart = () => {
    setIsDragging(true);
  };

  const onDrag = (_: any, info: PanInfo) => {
    // Add drag delta to rotation directly
    const current = rotation.get();
    rotation.set(current + info.delta.x);
  };

  const onDragEnd = () => {
    setIsDragging(false);
    x.set(0); 
    y.set(0);
  };

  return (
    <div 
      className="relative w-full max-w-[500px] aspect-[4/5] perspective-1000"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          rotateX: isDragging ? 0 : rotateX,
          rotateY: isDragging ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full relative flex items-center justify-center"
      >
        <div className="absolute inset-0 bg-gold/20 blur-[80px] rounded-full opacity-40 -z-10" />
        
        {/* Interaction Layer */}
        <motion.div 
          className="absolute inset-0 z-30 cursor-grab active:cursor-grabbing"
          drag="x"
          dragConstraints={{ left: 0, right: 0 }} // Unconstrained dragging feeling
          dragElastic={0}
          dragMomentum={false} // We handle rotation manually
          onDragStart={onDragStart}
          onDrag={onDrag}
          onDragEnd={onDragEnd}
        />

        {/* Images Stack */}
        <div className="relative w-full h-full pointer-events-none z-20">
          {images.map((src, index) => (
            <motion.img
              key={src}
              src={src}
              alt={`Product View ${index + 1}`}
              className="absolute inset-0 w-full h-full object-contain drop-shadow-2xl"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ 
                opacity: index === currentIndex ? 1 : 0,
                scale: index === currentIndex ? 1 : 0.95,
                rotateY: 0 
              }}
              transition={{ duration: 0.3 }}
            />
          ))}

          {/* Hint Overlay */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-background/60 backdrop-blur-md px-4 py-2 rounded-full border border-gold/30">
            <Rotate3d className="w-4 h-4 text-gold" />
            <span className="text-xs font-bold text-gold uppercase tracking-wider">
              Arraste para girar
            </span>
          </div>
          
           {/* Progress Dots */}
           <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, idx) => (
              <div 
                key={idx} 
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === currentIndex ? "bg-gold scale-125" : "bg-gold/30"
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
