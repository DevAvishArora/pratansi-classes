"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../theme-provider";

interface BackgroundParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  type: "circle" | "square" | "triangle" | "book" | "code" | "star";
  rotation: number;
  rotationSpeed: number;
}

export function MovingBackground() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles: BackgroundParticle[] = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
      opacity: Math.random() * 0.15 + 0.05,
      speed: Math.random() * 60 + 30,
      type: ["circle", "square", "triangle", "book", "code", "star"][
        Math.floor(Math.random() * 6)
      ] as any,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
    }));
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  const getParticleShape = (type: string, size: number, isDark: boolean) => {
    const color = isDark ? "rgba(212, 175, 55, 0.3)" : "rgba(158, 0, 0, 0.15)";

    switch (type) {
      case "circle":
        return (
          <div
            className="rounded-full"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              background: color,
            }}
          />
        );
      case "square":
        return (
          <div
            className="rounded-md"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              background: color,
            }}
          />
        );
      case "triangle":
        return (
          <div
            style={{
              width: 0,
              height: 0,
              borderLeft: `${size / 2}px solid transparent`,
              borderRight: `${size / 2}px solid transparent`,
              borderBottom: `${size}px solid ${color}`,
            }}
          />
        );
      case "book":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 19.5V4.5C4 3.4 4.4 2.5 5.2 1.9C6 1.3 6.9 1 8 1H19V18H8.5C7.5 18 6.8 18.2 6.3 18.7C5.8 19.2 5.5 19.7 5.5 20.5C5.5 21.3 5.8 21.8 6.3 22.3C6.8 22.8 7.5 23 8.5 23H20V1C20 1 16 1 16 1M9 23C8.4 23 8 22.8 7.6 22.4C7.2 22 7 21.6 7 21C7 20.4 7.2 20 7.6 19.6C8 19.2 8.4 19 9 19H18V23H9Z"
              fill={color}
            />
          </svg>
        );
      case "code":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 3H5C3.9 3 3 3.9 3 5V8M21 8V5C21 3.9 20.1 3 19 3H16M16 21H19C20.1 21 21 20.1 21 19V16M3 16V19C3 20.1 3.9 21 5 21H8"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 9L7 12L9 15M15 9L17 12L15 15"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case "star":
        return (
          <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
              fill={color}
            />
          </svg>
        );
      default:
        return (
          <div
            className="rounded-full"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              background: color,
            }}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={
            {
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              opacity: 0.5,
            } as React.CSSProperties
          }
          animate={{
            y: ["0%", "100%"],
            rotate: [
              particle.rotation,
              particle.rotation + particle.rotationSpeed * 360,
            ],
          }}
          transition={{
            duration: particle.speed,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "loop",
            ease: "linear",
          }}
        >
          {getParticleShape(particle.type, particle.size, isDark)}
        </motion.div>
      ))}
    </div>
  );
}
