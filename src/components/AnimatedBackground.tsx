"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

type ParticleColorType = "primary" | "secondary";

type Particle = {
  colorType: ParticleColorType;
  size: number;
  vx: number;
  vy: number;
  x: number;
  y: number;
};

function createParticle(width: number, height: number): Particle {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.5,
    vy: (Math.random() - 0.5) * 0.5,
    size: Math.random() * 2 + 1,
    colorType: Math.random() > 0.5 ? "primary" : "secondary",
  };
}

function updateParticle(
  particle: Particle,
  width: number,
  height: number,
  mouse: { x: number; y: number },
  mouseDistance: number,
) {
  particle.x += particle.vx;
  particle.y += particle.vy;

  if (particle.x < 0 || particle.x > width) particle.vx *= -1;
  if (particle.y < 0 || particle.y > height) particle.vy *= -1;

  const dx = mouse.x - particle.x;
  const dy = mouse.y - particle.y;
  const distance = Math.sqrt(dx * dx + dy * dy);

  if (distance > 0 && distance < mouseDistance) {
    const forceDirectionX = dx / distance;
    const forceDirectionY = dy / distance;
    const force = (mouseDistance - distance) / mouseDistance;
    particle.vx -= forceDirectionX * force * 0.05;
    particle.vy -= forceDirectionY * force * 0.05;
  }
}

function drawParticle(
  ctx: CanvasRenderingContext2D,
  particle: Particle,
  isDark: boolean,
) {
  ctx.beginPath();
  ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);

  let r: number;
  let g: number;
  let b: number;

  if (isDark) {
    if (particle.colorType === "primary") {
      r = 255;
      g = 255;
      b = 255;
    } else {
      r = 147;
      g = 197;
      b = 253;
    }
  } else if (particle.colorType === "primary") {
    r = 0;
    g = 174;
    b = 239;
  } else {
    r = 55;
    g = 65;
    b = 81;
  }

  ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.5)`;
  ctx.fill();
}

const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  // Use a ref so the requestAnimationFrame loop always has the latest theme
  // without needing to restart the effect.
  const isDark = useRef(resolvedTheme === "dark");

  useEffect(() => {
    isDark.current = resolvedTheme === "dark";
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Particle[] = [];
    const particleCount = 60;
    const connectionDistance = 150;
    const mouseDistance = 200;
    let mouse = { x: -1000, y: -1000 };

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle(width, height));
    }

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse = { x: -1000, y: -1000 };
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    let animationFrameId = 0;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((particle, index) => {
        updateParticle(particle, width, height, mouse, mouseDistance);
        drawParticle(ctx, particle, isDark.current);

        for (let j = index + 1; j < particles.length; j++) {
          const dx = particles[index].x - particles[j].x;
          const dy = particles[index].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();

            const alpha = 1 - distance / connectionDistance;
            ctx.strokeStyle = isDark.current
              ? `rgba(255, 255, 255, ${alpha * 0.3})`
              : `rgba(0, 174, 239, ${alpha * 0.4})`;

            ctx.lineWidth = 1;
            ctx.moveTo(particles[index].x, particles[index].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-[100vw] h-[100vh] z-0 pointer-events-none opacity-60"
    />
  );
};

export default AnimatedBackground;
