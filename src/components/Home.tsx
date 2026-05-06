import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// ── 3D Falling Hearts Layer ────────────────────────────────────────────────────
function FloatingHearts() {
  const hearts = useMemo(() => {
    const colors = [
      '#ff6b8a', '#ff4d6d', '#ff85a1', '#ffb3c6',
      '#ffd6e0', '#ff0a54', '#ff477e', '#c9184a',
    ];
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left: 2 + (i / 22) * 96 + (Math.random() - 0.5) * 3,
      size: 14 + Math.random() * 28,
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: 7 + Math.random() * 9,
      // negative delay = start mid-fall so screen is populated immediately
      delay: -(Math.random() * 16),
      rotateX: -40 + Math.random() * 80,
      rotateZEnd: -180 + Math.random() * 360,
      swayAmp: 3 + Math.random() * 8,
      swayDir: Math.random() > 0.5 ? 1 : -1,
      // scale simulates z-depth: small = far, large = near
      scaleDepth: 0.45 + Math.random() * 0.75,
      // some hearts slightly blurred to enhance depth-of-field
      blurPx: Math.random() > 0.55 ? Math.random() * 1.5 : 0,
      opacity: 0.55 + Math.random() * 0.45,
    }));
  }, []);

  return (
    <div
      className="absolute inset-0 z-[1] pointer-events-none overflow-hidden"
      style={{ perspective: '900px', perspectiveOrigin: '50% 30%' }}
    >
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{
            top: '-8%',
            left: `${h.left}%`,
            x: '0vw',
            rotateX: h.rotateX,
            rotateZ: 0,
            scale: h.scaleDepth,
            opacity: 0,
          }}
          animate={{
            top: ['-8%', '20%', '50%', '80%', '108%'],
            x: [
              `${0}vw`,
              `${h.swayAmp * h.swayDir * 0.5}vw`,
              `${-h.swayAmp * h.swayDir}vw`,
              `${h.swayAmp * h.swayDir * 0.7}vw`,
              `${0}vw`,
            ],
            rotateX: [h.rotateX, h.rotateX + 20, h.rotateX - 15, h.rotateX],
            rotateZ: [
              0,
              h.rotateZEnd * 0.25,
              h.rotateZEnd * 0.6,
              h.rotateZEnd,
            ],
            scale: [
              h.scaleDepth,
              h.scaleDepth * 1.12,
              h.scaleDepth * 0.96,
              h.scaleDepth * 1.06,
              h.scaleDepth,
            ],
            opacity: [0, h.opacity, h.opacity, h.opacity * 0.75, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'linear',
            times: [0, 0.15, 0.5, 0.85, 1],
          }}
          style={{
            position: 'absolute',
            width: h.size,
            height: h.size,
            transformStyle: 'preserve-3d',
            filter: [
              h.blurPx > 0 ? `blur(${h.blurPx}px)` : '',
              `drop-shadow(0 6px ${h.size * 0.55}px ${h.color}88)`,
            ].filter(Boolean).join(' '),
          }}
        >
          <svg
            viewBox="0 0 32 30"
            fill={h.color}
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '100%', height: '100%' }}
          >
            <path d="M16 28.5C16 28.5 1 18.5 1 9.5C1 5.36 4.36 2 8.5 2C11.02 2 13.25 3.27 14.61 5.2L16 7.07L17.39 5.2C18.75 3.27 20.98 2 23.5 2C27.64 2 31 5.36 31 9.5C31 18.5 16 28.5 16 28.5Z" />
            {/* gloss highlight */}
            <path
              d="M9 5C7 6.5 5.5 8.5 5.5 10.5"
              stroke="rgba(255,255,255,0.42)"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

// ── Home ───────────────────────────────────────────────────────────────────────
export function Home() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0, hours: 0, minutes: 0, seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date('May 18, 2026 09:30:00').getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      if (distance < 0) { clearInterval(interval); return; }
      setTimeLeft({
        days:    Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours:   Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: 'Days',  value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins',  value: timeLeft.minutes },
    { label: 'Secs',  value: timeLeft.seconds },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop")',
          backgroundPosition: 'center 40%',
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 z-0 bg-black/45" />

      {/* ── 3D FALLING HEARTS ── */}
      <FloatingHearts />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center mt-20">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8"
        >
          <span className="text-white/80 uppercase tracking-[0.3em] text-xs sm:text-sm md:text-base font-medium">
            Wedding Invitation
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-white mb-10 flex flex-col items-center"
        >
          <h1 className="font-heading text-7xl md:text-8xl lg:text-9xl tracking-[0.12em] text-primary-light drop-shadow-[0_10px_40px_rgba(255,203,99,0.35)] mb-2">
            Harish & Anusha
          </h1>
          <div className="hidden md:flex flex-col items-center mt-4 space-y-2 uppercase tracking-[0.35em] text-sm text-white/90">
            <span className="font-sans">Harish M B.E (MECH) & MBA (HR)</span>
            <span className="text-primary-light italic text-xs font-script lowercase">weds</span>
            <span className="font-sans">Anusha T BE (CSE) & MBA (HR)</span>
          </div>
          <div className="flex md:hidden flex-col items-center mt-6 space-y-3 uppercase tracking-[0.35em] text-[10px] text-white/90">
            <span className="font-sans">Harish M, BE & MBA</span>
            <span className="text-primary-light font-script italic lowercase">weds</span>
            <span className="font-sans">Anusha T, BE & MBA</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="max-w-2xl mx-auto px-4 mb-16"
        >
          <p className="text-white/90 font-heading italic text-base md:text-lg leading-relaxed drop-shadow-md">
            "With the blessings of our families, we invite you to celebrate our wedding."
          </p>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex space-x-4 md:space-x-8"
        >
          {timeBlocks.map((block) => (
            <div key={block.label} className="flex flex-col items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                <span className="text-2xl md:text-4xl text-white font-light font-sans">
                  {String(block.value).padStart(2, '0')}
                </span>
              </div>
              <span className="text-white/80 uppercase tracking-widest text-[10px] md:text-xs">
                {block.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}