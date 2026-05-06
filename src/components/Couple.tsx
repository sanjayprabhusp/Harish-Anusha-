import { useMemo } from 'react';
import { motion } from 'motion/react';

// ── 3D Falling Hearts ──────────────────────────────────────────────────────────
function FloatingHearts() {
  const hearts = useMemo(() => {
    const colors = [
      '#ff6b8a', '#ff4d6d', '#ff85a1', '#ffb3c6',
      '#ffd6e0', '#ff0a54', '#ff477e', '#c9184a',
    ];
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left:       2 + (i / 22) * 96 + (Math.random() - 0.5) * 3,
      size:       14 + Math.random() * 28,
      color:      colors[Math.floor(Math.random() * colors.length)],
      duration:   7 + Math.random() * 9,
      delay:      -(Math.random() * 16),
      rotateX:    -40 + Math.random() * 80,
      rotateZEnd: -180 + Math.random() * 360,
      swayAmp:    3 + Math.random() * 8,
      swayDir:    Math.random() > 0.5 ? 1 : -1,
      scaleDepth: 0.45 + Math.random() * 0.75,
      blurPx:     Math.random() > 0.55 ? Math.random() * 1.5 : 0,
      opacity:    0.38 + Math.random() * 0.30,
    }));
  }, []);

  return (
    <div
      className="absolute inset-0 z-[0] pointer-events-none overflow-hidden"
      style={{ perspective: '900px', perspectiveOrigin: '50% 30%' }}
    >
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{
            top: '-8%', left: `${h.left}%`,
            x: '0vw', rotateX: h.rotateX,
            rotateZ: 0, scale: h.scaleDepth, opacity: 0,
          }}
          animate={{
            top:    ['-8%', '20%', '50%', '80%', '108%'],
            x: [
              '0vw',
              `${h.swayAmp * h.swayDir * 0.5}vw`,
              `${-h.swayAmp * h.swayDir}vw`,
              `${h.swayAmp * h.swayDir * 0.7}vw`,
              '0vw',
            ],
            rotateX: [h.rotateX, h.rotateX + 20, h.rotateX - 15, h.rotateX],
            rotateZ: [0, h.rotateZEnd * 0.25, h.rotateZEnd * 0.6, h.rotateZEnd],
            scale:   [h.scaleDepth, h.scaleDepth * 1.12, h.scaleDepth * 0.96, h.scaleDepth * 1.06, h.scaleDepth],
            opacity: [0, h.opacity, h.opacity, h.opacity * 0.75, 0],
          }}
          transition={{
            duration: h.duration, delay: h.delay,
            repeat: Infinity, ease: 'linear',
            times: [0, 0.15, 0.5, 0.85, 1],
          }}
          style={{
            position: 'absolute', width: h.size, height: h.size,
            transformStyle: 'preserve-3d',
            filter: [
              h.blurPx > 0 ? `blur(${h.blurPx}px)` : '',
              `drop-shadow(0 6px ${h.size * 0.55}px ${h.color}77)`,
            ].filter(Boolean).join(' '),
          }}
        >
          <svg viewBox="0 0 32 30" fill={h.color} xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
            <path d="M16 28.5C16 28.5 1 18.5 1 9.5C1 5.36 4.36 2 8.5 2C11.02 2 13.25 3.27 14.61 5.2L16 7.07L17.39 5.2C18.75 3.27 20.98 2 23.5 2C27.64 2 31 5.36 31 9.5C31 18.5 16 28.5 16 28.5Z" />
            <path d="M9 5C7 6.5 5.5 8.5 5.5 10.5" stroke="rgba(255,255,255,0.42)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

// ── Couple ─────────────────────────────────────────────────────────────────────
export function Couple() {
  const containerVariants = {
    hidden:  { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3, duration: 0.8 } },
  };

  const itemVariants = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section
      id="couple"
      className="py-24 bg-bg-light relative overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Ambient blobs (kept from original, pushed behind hearts) */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/30 rounded-full blur-3xl z-[-1]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-light/20 rounded-full blur-3xl z-[-1]" />

      {/* ── 3D FALLING HEARTS ── */}
      <FloatingHearts />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">The Couple</h2>
          <div className="w-24 h-[1px] bg-primary mx-auto" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-8 lg:gap-16"
        >
          {/* Groom */}
          <motion.div variants={itemVariants} className="flex flex-col items-center flex-1 max-w-sm text-center">
            <div className="relative mb-6 group">
              <div className="w-[240px] h-[300px] border border-primary-light p-2 rounded-t-full rounded-b-xl transition-transform duration-500 group-hover:-translate-y-2 flex items-center justify-center bg-white/80 backdrop-blur-sm">
                <img
                  src="https://images.unsplash.com/photo-1606800052052-a08af7148866?w=500&auto=format&fit=crop&q=60"
                  alt="Groom"
                  className="w-full h-full object-contain rounded-t-full rounded-b-lg"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/40 text-[10px] uppercase tracking-[0.25em] text-white">
                  Groom
                </span>
              </div>
            </div>
            <h3 className="text-2xl text-text-dark font-medium uppercase tracking-widest mb-2">Harish M</h3>
            <p className="text-text-light text-sm tracking-widest uppercase mb-4 opacity-80">The Groom</p>
            <p className="text-text-dark/70 text-sm max-w-[280px]">
              B.E (Mechanical Engineering)<br />MBA (HR)
            </p>
          </motion.div>

          {/* Center ampersand */}
          <motion.div variants={itemVariants} className="hidden md:flex flex-col items-center justify-center px-4">
            <span className="font-script text-6xl text-primary opacity-60 flex items-center justify-center leading-none">&amp;</span>
          </motion.div>

          {/* Bride */}
          <motion.div variants={itemVariants} className="flex flex-col items-center flex-1 max-w-sm text-center">
            <div className="relative mb-6 group">
              <div className="w-[240px] h-[300px] border border-primary-light p-2 rounded-t-full rounded-b-xl transition-transform duration-500 group-hover:-translate-y-2 flex items-center justify-center bg-white/80 backdrop-blur-sm">
                <img
                  src="https://images.unsplash.com/photo-1606800052052-a08af7148866?w=500&auto=format&fit=crop&q=60"
                  alt="Bride"
                  className="w-full h-full object-contain rounded-t-full rounded-b-lg"
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/40 text-[10px] uppercase tracking-[0.25em] text-white">
                  Bride
                </span>
              </div>
            </div>
            <h3 className="text-2xl text-text-dark font-medium uppercase tracking-widest mb-2">Anusha T</h3>
            <p className="text-text-light text-sm tracking-widest uppercase mb-4 opacity-80">The Bride</p>
            <p className="text-text-dark/70 text-sm max-w-[280px]">
              B.E (Computer Science Engineering)<br />MBA (HR)
            </p>
          </motion.div>
        </motion.div>

        {/* Quotes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 flex flex-col md:flex-row justify-center gap-8 md:gap-16 text-center text-text-dark/80 font-serif italic"
        >
          <p className="text-lg">"Two hearts, one soul ❤️"</p>
          <p className="text-lg hidden md:block">"Together is a beautiful place to be 💕"</p>
          <p className="text-lg">"A perfect love story begins here 💍"</p>
        </motion.div>
      </div>
    </section>
  );
}