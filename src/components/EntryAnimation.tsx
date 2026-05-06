import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function EntryAnimation() {
  const [isVisible, setIsVisible] = useState(true);
  const [handsJoined, setHandsJoined] = useState(false);
  const [phase, setPhase] = useState('approach'); // approach | hold | glow | sparkle

  useEffect(() => {
    const t1 = setTimeout(() => setHandsJoined(true), 800);
    const t2 = setTimeout(() => setPhase('hold'), 1800);
    const t3 = setTimeout(() => setPhase('glow'), 2400);
    const t4 = setTimeout(() => setPhase('sparkle'), 2900);
    const t5 = setTimeout(() => setIsVisible(false), 5000);
    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout);
  }, []);

  const sparks = useMemo(() => {
    const colors = ['#FFD700', '#FF69B4', '#FF4500', '#00CFFF', '#FF1493', '#FFA500', '#ADFF2F', '#C084FC'];
    return Array.from({ length: 48 }).map((_, i) => {
      const angle = (i / 48) * 360 + Math.random() * 7;
      const dist = 18 + Math.random() * 38;
      const rad = (angle * Math.PI) / 180;
      return {
        x: Math.cos(rad) * dist,
        y: Math.sin(rad) * dist,
        color: colors[i % colors.length],
        size: 3 + Math.random() * 7,
        delay: 2.9 + Math.random() * 0.7,
        duration: 0.9 + Math.random() * 0.6,
        trail: Math.random() > 0.45,
      };
    });
  }, []);

  const confetti = useMemo(() => {
    const colors = ['#FF4500', '#FFD700', '#00CFFF', '#FF69B4', '#C084FC', '#FFA500'];
    return Array.from({ length: 36 }).map(() => ({
      x: 5 + Math.random() * 90,
      delay: 3.2 + Math.random() * 1.2,
      duration: 1.5 + Math.random() * 1.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotate: Math.random() * 360,
      size: 5 + Math.random() * 9,
    }));
  }, []);

  const heartParticles = useMemo(() =>
    Array.from({ length: 10 }).map((_, i) => ({
      x: (Math.random() - 0.5) * 18,
      yEnd: -(25 + Math.random() * 25),
      delay: 2.0 + i * 0.18,
      size: 10 + Math.random() * 14,
      color: i % 2 === 0 ? '#FF69B4' : '#FF1493',
    })), []);

  const rings = [0, 0.14, 0.28];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8 } }}
          className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
          style={{ perspective: '1200px' }}
        >
          {/* ─── BACKGROUND ─── */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse at 50% 60%, #1a0030 0%, #0a0015 60%, #000 100%)',
            }}
          />

          {/* ─── AMBIENT FLOOR GLOW ─── */}
          <motion.div
            className="absolute bottom-0 left-0 w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'glow' || phase === 'sparkle' ? 0.55 : 0 }}
            transition={{ duration: 1.0 }}
            style={{
              height: '38%',
              background: 'radial-gradient(ellipse 70% 60% at 50% 100%, rgba(255,100,200,0.28) 0%, transparent 80%)',
            }}
          />

          {/* ─── 3D SCENE WRAPPER ─── */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* ─── LEFT ARM (her) ─── */}
            <motion.div
              style={{
                position: 'absolute',
                transformStyle: 'preserve-3d',
                transformOrigin: 'left center',
              }}
              initial={{ x: '-42vw', rotateY: -35, rotateZ: -18 }}
              animate={handsJoined
                ? { x: '-9vw', rotateY: -10, rotateZ: -12 }
                : { x: '-42vw', rotateY: -35, rotateZ: -18 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Sleeve */}
              <motion.div
                style={{
                  width: 160,
                  height: 52,
                  borderRadius: '30px 0 0 30px',
                  background: 'linear-gradient(135deg, #c084fc 0%, #a855f7 55%, #7c3aed 100%)',
                  boxShadow: 'inset -6px 0 18px rgba(0,0,0,0.35), 4px 4px 20px rgba(160,80,255,0.4)',
                  position: 'relative',
                }}
              >
                {/* Sleeve sheen */}
                <div style={{
                  position: 'absolute', top: 6, left: 20, width: '50%', height: 8,
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.18)',
                }}/>
              </motion.div>
              {/* Wrist + hand */}
              <motion.div style={{ position: 'relative', marginLeft: 'auto', marginTop: -10 }}>
                {/* Wrist */}
                <div style={{
                  width: 44, height: 38,
                  background: 'linear-gradient(160deg, #ffe0cc 0%, #e8a87c 60%, #c97b50 100%)',
                  borderRadius: '10px 10px 4px 4px',
                  boxShadow: 'inset -3px 0 10px rgba(0,0,0,0.2)',
                  marginLeft: 108,
                }}/>
                {/* Palm */}
                <div style={{
                  width: 62, height: 52,
                  background: 'linear-gradient(150deg, #ffe0cc 0%, #e8a87c 70%, #c97b50 100%)',
                  borderRadius: '10px 12px 12px 8px',
                  boxShadow: 'inset -4px -4px 12px rgba(0,0,0,0.22), 2px 2px 10px rgba(0,0,0,0.3)',
                  position: 'absolute',
                  top: 14,
                  left: 96,
                }}/>
                {/* Fingers (her) */}
                {[
                  { h: 38, l: 134, color: '#ffe0cc', delay: 0 },
                  { h: 44, l: 148, color: '#ffd5b8', delay: 0.05 },
                  { h: 42, l: 160, color: '#ffe0cc', delay: 0.1 },
                  { h: 34, l: 171, color: '#ffd5b8', delay: 0.15 },
                ].map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0.4 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.4, delay: 1.2 + f.delay }}
                    style={{
                      position: 'absolute',
                      width: 13,
                      height: f.h,
                      background: f.color,
                      borderRadius: '8px 8px 4px 4px',
                      top: -f.h + 30,
                      left: f.l,
                      boxShadow: 'inset -2px 0 6px rgba(0,0,0,0.18)',
                      transformOrigin: 'bottom center',
                    }}
                  />
                ))}
                {/* Thumb (her) */}
                <motion.div
                  initial={{ rotate: -40 }}
                  animate={{ rotate: handsJoined ? -20 : -40 }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                  style={{
                    position: 'absolute',
                    width: 14,
                    height: 28,
                    background: '#ffe0cc',
                    borderRadius: '8px 8px 4px 4px',
                    top: 18,
                    left: 92,
                    transformOrigin: 'bottom center',
                    transform: 'rotate(-30deg)',
                    boxShadow: 'inset -2px 0 5px rgba(0,0,0,0.15)',
                  }}
                />
                {/* Ring with gem */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: phase === 'hold' || phase === 'glow' || phase === 'sparkle' ? 1 : 0 }}
                  transition={{ duration: 0.4, delay: 0 }}
                  style={{
                    position: 'absolute',
                    width: 15,
                    height: 6,
                    background: 'linear-gradient(to right, #ffd700, #fffacd, #ffd700)',
                    borderRadius: 4,
                    top: 36,
                    left: 148,
                    boxShadow: '0 0 8px rgba(255,215,0,0.9)',
                  }}
                >
                  <div style={{
                    width: 6, height: 6,
                    background: 'radial-gradient(circle at 35% 30%, #fff, #ff69b4)',
                    borderRadius: '50%',
                    margin: '0 auto',
                    boxShadow: '0 0 6px #ff69b4',
                  }}/>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* ─── RIGHT ARM (him) ─── */}
            <motion.div
              style={{
                position: 'absolute',
                transformStyle: 'preserve-3d',
                transformOrigin: 'right center',
              }}
              initial={{ x: '42vw', rotateY: 35, rotateZ: 18 }}
              animate={handsJoined
                ? { x: '9vw', rotateY: 10, rotateZ: 12 }
                : { x: '42vw', rotateY: 35, rotateZ: 18 }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Sleeve */}
              <motion.div
                style={{
                  width: 160,
                  height: 54,
                  borderRadius: '0 30px 30px 0',
                  background: 'linear-gradient(225deg, #38bdf8 0%, #0284c7 55%, #075985 100%)',
                  boxShadow: 'inset 6px 0 18px rgba(0,0,0,0.35), -4px 4px 20px rgba(0,120,255,0.35)',
                  position: 'relative',
                }}
              >
                <div style={{
                  position: 'absolute', top: 6, right: 20, width: '50%', height: 8,
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.15)',
                }}/>
              </motion.div>
              {/* Wrist + hand */}
              <motion.div style={{ position: 'relative', marginTop: -10 }}>
                {/* Wrist */}
                <div style={{
                  width: 46, height: 40,
                  background: 'linear-gradient(160deg, #d4a574 0%, #b8834a 60%, #9a6535 100%)',
                  borderRadius: '10px 10px 4px 4px',
                  boxShadow: 'inset 3px 0 10px rgba(0,0,0,0.2)',
                  marginLeft: 6,
                }}/>
                {/* Palm */}
                <div style={{
                  width: 66, height: 56,
                  background: 'linear-gradient(150deg, #d4a574 0%, #b8834a 60%, #9a6535 100%)',
                  borderRadius: '12px 10px 8px 12px',
                  boxShadow: 'inset 4px -4px 12px rgba(0,0,0,0.25), -2px 2px 10px rgba(0,0,0,0.3)',
                  position: 'absolute',
                  top: 14,
                  left: 0,
                }}/>
                {/* Fingers (him) */}
                {[
                  { h: 40, l: -14, color: '#d4a574', delay: 0 },
                  { h: 46, l: -1, color: '#c8975f', delay: 0.05 },
                  { h: 44, l: 11, color: '#d4a574', delay: 0.1 },
                  { h: 36, l: 22, color: '#c8975f', delay: 0.15 },
                ].map((f, i) => (
                  <motion.div
                    key={i}
                    initial={{ scaleY: 0.4 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.4, delay: 1.2 + f.delay }}
                    style={{
                      position: 'absolute',
                      width: 15,
                      height: f.h,
                      background: f.color,
                      borderRadius: '8px 8px 4px 4px',
                      top: -f.h + 30,
                      left: f.l,
                      boxShadow: 'inset 2px 0 6px rgba(0,0,0,0.2)',
                      transformOrigin: 'bottom center',
                    }}
                  />
                ))}
                {/* Thumb (him) */}
                <motion.div
                  initial={{ rotate: 40 }}
                  animate={{ rotate: handsJoined ? 20 : 40 }}
                  transition={{ duration: 0.5, delay: 1.3 }}
                  style={{
                    position: 'absolute',
                    width: 16,
                    height: 30,
                    background: '#d4a574',
                    borderRadius: '8px 8px 4px 4px',
                    top: 18,
                    left: 52,
                    transformOrigin: 'bottom center',
                    transform: 'rotate(28deg)',
                    boxShadow: 'inset 2px 0 5px rgba(0,0,0,0.18)',
                  }}
                />
              </motion.div>
            </motion.div>

            {/* ─── CLASPED CENTER GLOW ─── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{
                opacity: phase === 'glow' || phase === 'sparkle' ? [0, 0.9, 0.6, 0.8] : 0,
                scale: phase === 'glow' || phase === 'sparkle' ? [0.3, 1.4, 1.0, 1.2] : 0.3,
              }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                width: 140,
                height: 140,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,180,255,0.85) 0%, rgba(255,100,200,0.4) 45%, transparent 75%)',
                filter: 'blur(2px)',
                zIndex: 10,
              }}
            />

            {/* ─── HEART PARTICLES floating up ─── */}
            {heartParticles.map((h, i) => (
              <motion.div
                key={i}
                initial={{ x: `calc(50% + ${h.x}vw)`, y: '50%', opacity: 0, scale: 0 }}
                animate={{
                  y: `calc(50% + ${h.yEnd}vh)`,
                  opacity: [0, 1, 1, 0],
                  scale: [0, 1, 0.8, 0],
                  x: [`calc(50% + ${h.x}vw)`, `calc(50% + ${h.x + (Math.random() - 0.5) * 6}vw)`],
                }}
                transition={{ duration: 1.8, delay: h.delay, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  fontSize: h.size,
                  color: h.color,
                  textShadow: `0 0 10px ${h.color}`,
                  zIndex: 20,
                }}
              >
                ♥
              </motion.div>
            ))}

            {/* ─── CRACKER SPARKS from join point ─── */}
            {sparks.map((spark, i) => (
              <motion.div
                key={i}
                initial={{ x: '50%', y: '50%', opacity: 1, scale: 0 }}
                animate={{
                  x: `calc(50% + ${spark.x}vw)`,
                  y: `calc(50% + ${spark.y}vh)`,
                  opacity: [1, 1, 0],
                  scale: [0.2, 1, 0],
                }}
                transition={{ duration: spark.duration, delay: spark.delay, ease: [0.2, 0.8, 0.4, 1] }}
                style={{
                  position: 'absolute',
                  width: spark.trail ? spark.size * 0.55 : spark.size,
                  height: spark.trail ? spark.size * 2.8 : spark.size,
                  borderRadius: spark.trail ? '50% 50% 50% 50% / 30% 30% 70% 70%' : '50%',
                  background: spark.color,
                  boxShadow: `0 0 ${spark.size * 2}px ${spark.color}`,
                  transform: spark.trail
                    ? `rotate(${Math.atan2(spark.y, spark.x) * (180 / Math.PI) + 90}deg)`
                    : undefined,
                  zIndex: 30,
                }}
              />
            ))}

            {/* ─── RADIAL BURST RINGS ─── */}
            {rings.map((delay, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0.9 }}
                animate={{ scale: 3.5, opacity: 0 }}
                transition={{ duration: 1.3, delay: 2.5 + delay, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                  border: `${3 - i}px solid rgba(255,140,220,${0.85 - i * 0.22})`,
                  boxShadow: `0 0 20px rgba(255,100,200,0.3)`,
                  zIndex: 25,
                }}
              />
            ))}

            {/* ─── CONFETTI FALL ─── */}
            {confetti.map((c, i) => (
              <motion.div
                key={i}
                initial={{ x: `${c.x}vw`, y: '-5vh', opacity: 1, rotate: c.rotate }}
                animate={{
                  y: '110vh',
                  opacity: [1, 1, 0],
                  rotate: c.rotate + 540,
                  x: [`${c.x}vw`, `${c.x + (Math.random() - 0.5) * 14}vw`],
                }}
                transition={{ duration: c.duration + 1.5, delay: c.delay, ease: 'easeIn' }}
                style={{
                  position: 'absolute',
                  width: c.size,
                  height: c.size * 0.45,
                  background: c.color,
                  borderRadius: 2,
                  zIndex: 40,
                }}
              />
            ))}

            {/* ─── LIGHT FLASH at join ─── */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 0.7, 0] }}
              transition={{ duration: 0.5, delay: 2.0, times: [0, 0.1, 0.4, 1] }}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse 40% 40% at 50% 50%, rgba(255,210,255,0.95) 0%, transparent 70%)',
                zIndex: 50,
              }}
            />
          </div>

          {/* ─── FADE IN OVERLAY (end) ─── */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 4.2 }}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(ellipse at 50% 60%, #1a0030 0%, #0a0015 60%, #000 100%)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}