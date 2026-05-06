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
      opacity:    0.40 + Math.random() * 0.32,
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

// ── Gallery ────────────────────────────────────────────────────────────────────
export function Gallery() {
  const images = [
    { src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070&auto=format&fit=crop', alt: 'Wedding Couple',  gridClass: 'md:col-span-2 md:row-span-2' },
    { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop', alt: 'Bride and Groom', gridClass: 'md:col-span-1 md:row-span-1' },
    { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=2070&auto=format&fit=crop', alt: 'Wedding Rings',   gridClass: 'md:col-span-1 md:row-span-1' },
    { src: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?q=80&w=2070&auto=format&fit=crop', alt: 'Wedding Moment',  gridClass: 'md:col-span-2 md:row-span-1' },
  ];

  return (
    <section
      id="gallery"
      className="py-24 bg-bg-light relative overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Section background (behind hearts) */}
      <div className="absolute inset-0 z-[-1] bg-bg-light" />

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
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Our Memories</h2>
          <div className="w-24 h-[1px] bg-primary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-xl group ${img.gridClass}`}
            >
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${img.src})` }}
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}