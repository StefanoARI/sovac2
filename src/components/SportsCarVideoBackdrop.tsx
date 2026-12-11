import { useEffect, useRef } from 'react';
import { MotionValue, motion, useReducedMotion } from 'motion/react';

interface SportsCarVideoBackdropProps {
  parallaxY: MotionValue<number>;
  parallaxScale: MotionValue<number>;
}

const SPORTS_CAR_STILL = '/src/assets/images/sports_car_hero_1796986661659.jpg';

interface RoadStreak {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  thickness: number;
  color: string;
}

export function SportsCarVideoBackdrop({
  parallaxY,
  parallaxScale,
}: SportsCarVideoBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const streaks: RoadStreak[] = [];
    const STREAK_COUNT = 34;

    const resetStreak = (streak: RoadStreak, randomizeX = false) => {
      const isTailGlow = Math.random() > 0.78;
      streak.x = randomizeX ? Math.random() * width : width + Math.random() * 240;
      // Concentrate speed streaks along lower highway zone
      streak.y = height * (0.56 + Math.random() * 0.4);
      streak.length = 70 + Math.random() * 190;
      streak.speed = 6 + Math.random() * 12;
      streak.opacity = isTailGlow ? 0.18 + Math.random() * 0.22 : 0.08 + Math.random() * 0.18;
      streak.thickness = 1 + Math.random() * 2.2;
      streak.color = isTailGlow ? '255, 68, 76' : '124, 196, 248';
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (streaks.length === 0) {
        for (let i = 0; i < STREAK_COUNT; i++) {
          const s: RoadStreak = {
            x: 0,
            y: 0,
            length: 0,
            speed: 0,
            opacity: 0,
            thickness: 1,
            color: '124, 196, 248',
          };
          resetStreak(s, true);
          streaks.push(s);
        }
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let tick = 0;
    const render = () => {
      tick += 0.025;
      ctx.clearRect(0, 0, width, height);

      // Subtle dynamic headlight beam flare on left-center road
      const beamPulse = 0.14 + Math.sin(tick * 1.4) * 0.04;
      const beamGrad = ctx.createRadialGradient(
        width * 0.44,
        height * 0.62,
        10,
        width * 0.38,
        height * 0.68,
        width * 0.28
      );
      beamGrad.addColorStop(0, `rgba(210, 235, 255, ${beamPulse})`);
      beamGrad.addColorStop(1, 'rgba(10, 42, 68, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, height * 0.35, width * 0.7, height * 0.65);

      // Subtle red taillight reflection pulse on asphalt
      const tailPulse = 0.16 + Math.cos(tick * 1.8) * 0.05;
      const tailGrad = ctx.createRadialGradient(
        width * 0.72,
        height * 0.65,
        8,
        width * 0.74,
        height * 0.75,
        width * 0.22
      );
      tailGrad.addColorStop(0, `rgba(255, 56, 68, ${tailPulse})`);
      tailGrad.addColorStop(1, 'rgba(10, 42, 68, 0)');
      ctx.fillStyle = tailGrad;
      ctx.fillRect(width * 0.45, height * 0.45, width * 0.55, height * 0.55);

      // High-speed directional road streaks matching highway perspective
      for (const s of streaks) {
        s.x -= s.speed;
        s.y += s.speed * 0.085;

        if (s.x + s.length < -40 || s.y > height + 20) {
          resetStreak(s, false);
        }

        const grad = ctx.createLinearGradient(s.x, s.y, s.x + s.length, s.y - s.length * 0.085);
        grad.addColorStop(0, `rgba(${s.color}, 0)`);
        grad.addColorStop(0.5, `rgba(${s.color}, ${s.opacity})`);
        grad.addColorStop(1, `rgba(${s.color}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = s.thickness;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x + s.length, s.y - s.length * 0.085);
        ctx.stroke();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Scroll-linked parallax wrapper */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxY, scale: parallaxScale }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Continuous cinematic tracking-shot camera loop */}
        <motion.img
          src={SPORTS_CAR_STILL}
          alt=""
          referrerPolicy="no-referrer"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: [1.05, 1.12, 1.05],
                  x: ['0%', '-1.8%', '0%'],
                  y: ['0%', '-0.8%', '0%'],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: 14,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          className="w-full h-full object-cover object-center opacity-55 will-change-transform"
        />
      </motion.div>

      {/* 60fps Canvas speed-light & reflection overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full mix-blend-screen opacity-90"
      />

      {/* Measured dark navy contrast scrims for >=4.5:1 typography legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A2A44] via-[#0A2A44]/88 to-[#0A2A44]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A2A44] via-transparent to-[#0A2A44]/65" />
    </div>
  );
}
