import { useRef, useState } from "react";

// This is a separate component for each slide with zoom functionality
const ZoomableSlide = ({ image, alt, zoomLevel = 1.5 }) => {
  const containerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Reset the image transform when mouse leaves
    if (containerRef.current) {
      const img = containerRef.current.querySelector("img");
      if (img) {
        img.style.transform = "scale(1)";
        img.style.transformOrigin = "center center";
      }
    }
  };

  const handleMouseMove = (e) => {
    // Only zoom if we're hovered and have a container
    if (!isHovered || !containerRef.current) return;

    const container = containerRef.current;
    const img = container.querySelector("img");
    if (!img) return;

    // Get mouse position relative to the container
    const rect = container.getBoundingClientRect();
    const x = (e.clientX - rect.left) / container.clientWidth;
    const y = (e.clientY - rect.top) / container.clientHeight;

    // Apply the zoom transform
    img.style.transformOrigin = `${x * 100}% ${y * 100}%`;
    img.style.transform = `scale(${zoomLevel})`;
  };

  return (
    <div
      ref={containerRef}
      className="zoom-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        cursor: "zoom-in",
      }}
    >
      <img
        src={image}
        alt={alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "transform 0.1s ease-out",
        }}
      />
    </div>
  );
};

export default ZoomableSlide;
