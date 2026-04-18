"use client";

import React, { useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';

const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  
  // Use a ref so the requestAnimationFrame loop always has the latest theme
  // without needing to restart the effect
  const isDark = useRef(resolvedTheme === 'dark');

  useEffect(() => {
    isDark.current = resolvedTheme === 'dark';
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      colorType: 'primary' | 'secondary';

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
        this.colorType = Math.random() > 0.5 ? 'primary' : 'secondary';
      }

      update(mouse: {x: number, y: number}, mouseDistance: number) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouseDistance) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouseDistance - distance) / mouseDistance;
            this.vx -= forceDirectionX * force * 0.05;
            this.vy -= forceDirectionY * force * 0.05;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        // Define colors based on theme
        let r, g, b;
        if (isDark.current) {
          // Dark theme colors
          if (this.colorType === 'primary') {
            r = 255; g = 255; b = 255; // White
          } else {
            r = 147; g = 197; b = 253; // blue-300
          }
        } else {
          // Light theme colors
          if (this.colorType === 'primary') {
            r = 0; g = 174; b = 239; // brand blue (from Mira Hub)
          } else {
            r = 55; g = 65; b = 81; // gray-700
          }
        }
        
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.5)`;
        ctx.fill();
      }
    }

    const particles: Particle[] = [];
    const particleCount = 60; // Slightly reduced for multi-section performance
    const connectionDistance = 150;
    const mouseDistance = 200;
    let mouse = { x: -1000, y: -1000 };

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    
    // Check resize with a ResizeObserver to handle layout shifts dynamically
    const resizeObserver = new ResizeObserver(handleResize);
    // Observe the parent container (the section) instead of just window resize
    if(canvas.parentElement) {
        resizeObserver.observe(canvas.parentElement!);
    }
    
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleMouseLeave = () => {
      mouse = { x: -1000, y: -1000 };
    };
    
    // We bind to the section element using mousemove window listener, but calculate offset locally
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      particles.forEach((particle, index) => {
        particle.update(mouse, mouseDistance);
        particle.draw();

        for (let j = index + 1; j < particles.length; j++) {
          const dx = particles[index].x - particles[j].x;
          const dy = particles[index].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            
            // Connection line color based on theme
            const alpha = 1 - distance / connectionDistance;
            if (isDark.current) {
                ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.3})`; 
            } else {
                ctx.strokeStyle = `rgba(0, 174, 239, ${alpha * 0.4})`; // blue tinted
            }
            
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
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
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
