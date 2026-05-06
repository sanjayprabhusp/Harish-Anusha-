import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Heart, Send } from 'lucide-react';

interface Wish {
  id: number;
  name: string;
  message: string;
  date: string;
}

const DEFAULT_WISHES: Wish[] = [
  { id: 1, name: "Family",    message: "Wishing you a lifetime of love and happiness!", date: "2 days ago" },
  { id: 2, name: "Friends",   message: "Happy married life!",                            date: "1 day ago"  },
  { id: 3, name: "Relatives", message: "May your journey together be filled with joy!",  date: "Just now"   },
];

// ── 3D Falling Hearts (same as Home) ──────────────────────────────────────────
function FloatingHearts() {
  const hearts = useMemo(() => {
    const colors = [
      '#ff6b8a', '#ff4d6d', '#ff85a1', '#ffb3c6',
      '#ffd6e0', '#ff0a54', '#ff477e', '#c9184a',
    ];
    return Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left:        2 + (i / 22) * 96 + (Math.random() - 0.5) * 3,
      size:        14 + Math.random() * 28,
      color:       colors[Math.floor(Math.random() * colors.length)],
      duration:    7 + Math.random() * 9,
      delay:       -(Math.random() * 16),
      rotateX:     -40 + Math.random() * 80,
      rotateZEnd:  -180 + Math.random() * 360,
      swayAmp:     3 + Math.random() * 8,
      swayDir:     Math.random() > 0.5 ? 1 : -1,
      scaleDepth:  0.45 + Math.random() * 0.75,
      blurPx:      Math.random() > 0.55 ? Math.random() * 1.5 : 0,
      opacity:     0.45 + Math.random() * 0.35,   // slightly softer than hero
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
            top: '-8%',
            left: `${h.left}%`,
            x: '0vw',
            rotateX: h.rotateX,
            rotateZ: 0,
            scale: h.scaleDepth,
            opacity: 0,
          }}
          animate={{
            top:     ['-8%', '20%', '50%', '80%', '108%'],
            x: [
              '0vw',
              `${h.swayAmp * h.swayDir * 0.5}vw`,
              `${-h.swayAmp * h.swayDir}vw`,
              `${h.swayAmp * h.swayDir * 0.7}vw`,
              '0vw',
            ],
            rotateX:  [h.rotateX, h.rotateX + 20, h.rotateX - 15, h.rotateX],
            rotateZ:  [0, h.rotateZEnd * 0.25, h.rotateZEnd * 0.6, h.rotateZEnd],
            scale:    [h.scaleDepth, h.scaleDepth * 1.12, h.scaleDepth * 0.96, h.scaleDepth * 1.06, h.scaleDepth],
            opacity:  [0, h.opacity, h.opacity, h.opacity * 0.75, 0],
          }}
          transition={{
            duration: h.duration,
            delay:    h.delay,
            repeat:   Infinity,
            ease:     'linear',
            times:    [0, 0.15, 0.5, 0.85, 1],
          }}
          style={{
            position:       'absolute',
            width:          h.size,
            height:         h.size,
            transformStyle: 'preserve-3d',
            filter: [
              h.blurPx > 0 ? `blur(${h.blurPx}px)` : '',
              `drop-shadow(0 6px ${h.size * 0.55}px ${h.color}77)`,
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

// ── Wishes ─────────────────────────────────────────────────────────────────────
export function Wishes() {
  const [wishes, setWishes] = useState<Wish[]>(DEFAULT_WISHES);
  const [name,    setName]    = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && message.trim()) {
      setWishes([
        { id: Date.now(), name: name.trim(), message: message.trim(), date: 'Just now' },
        ...wishes,
      ]);
      setName('');
      setMessage('');
    }
  };

  return (
    <section
      id="wishes"
      className="py-24 relative overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Soft section background */}
      <div className="absolute inset-0 bg-secondary/10 z-[-1]" />

      {/* ── 3D FALLING HEARTS ── */}
      <FloatingHearts />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Wishes</h2>
          <div className="w-24 h-[1px] bg-primary mx-auto mb-8" />
          <p className="font-serif text-lg text-text-dark/80 italic flex items-center justify-center space-x-2">
            <span>Your presence is the greatest gift for us</span>
            <Heart className="w-4 h-4 text-primary fill-primary animate-pulse" />
          </p>
          <p className="font-serif text-lg text-text-dark/80 italic mt-2">
            Kindly bless us with your wishes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white/85 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-secondary"
          >
            <h3 className="text-2xl font-serif text-text-dark mb-6">Send a Wish</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm uppercase tracking-widest text-text-light mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-bg-light border border-secondary rounded-xl focus:outline-none focus:border-primary transition-colors"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm uppercase tracking-widest text-text-light mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 bg-bg-light border border-secondary rounded-xl focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Write your wishes here..."
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-primary text-white uppercase tracking-widest text-sm rounded-xl hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
              >
                <span>Send Wish</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>

          {/* Wishes List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar"
          >
            {wishes.map((wish, index) => (
              <motion.div
                key={wish.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/85 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-secondary relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-secondary/50 to-transparent rounded-bl-3xl opacity-50 pointer-events-none" />
                <p className="font-serif italic text-text-dark/80 mb-4 text-base md:text-lg">
                  "{wish.message}"
                </p>
                <div className="flex justify-between items-end">
                  <span className="font-medium text-text-dark tracking-wide">{wish.name}</span>
                  <span className="text-xs text-text-light/70">{wish.date}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-24 text-center pb-8 relative z-10">
        <p className="font-script text-3xl text-primary/60 mb-2">H & A</p>
        <p className="text-xs text-text-light uppercase tracking-widest">
          © 2026 Harish & Anusha. All Rights Reserved.
        </p>
      </div>
    </section>
  );
}