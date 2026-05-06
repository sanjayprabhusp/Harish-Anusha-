import { useMemo } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin } from 'lucide-react';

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
      opacity:    0.35 + Math.random() * 0.30,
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
            <path d="M16 28.5C16 28.5 1 18.5 1 9.5C1 5.36 4.36 2 8.5 2C11.02 2 13.25 3.27 14.61 5.2L16 7.07L17.39 5.2C18.75 3.27 20.98 2 23.5 2C27.64 2 31 9.5C31 18.5 16 28.5 16 28.5Z" />
            <path d="M9 5C7 6.5 5.5 8.5 5.5 10.5" stroke="rgba(255,255,255,0.42)" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

// ── Events ─────────────────────────────────────────────────────────────────────
export function Events() {
  const eventsInfo = [
    { title: "Engagement", date: "May 17, 2026", time: "7:00 PM onwards",        icon: "💍" },
    { title: "Muhurtham",  date: "May 18, 2026", time: "9:30 AM to 10:30 AM",    icon: "🎉" },
  ];

  return (
    <section
      id="events"
      className="py-24 bg-white relative overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* White base (behind hearts) */}
      <div className="absolute inset-0 z-[-1] bg-white" />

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
          <h2 className="font-script text-5xl md:text-6xl text-primary mb-4">Wedding Events</h2>
          <div className="w-24 h-[1px] bg-primary mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {eventsInfo.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-sm border border-secondary relative overflow-hidden group hover:shadow-md transition-shadow"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-light via-primary to-primary-light origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

              <div className="text-4xl mb-6 text-center">{event.icon}</div>
              <h3 className="text-2xl font-serif text-text-dark text-center mb-6">{event.title}</h3>

              <div className="space-y-4">
                <div className="flex items-center space-x-4 text-text-dark/80">
                  <Calendar className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center space-x-4 text-text-dark/80">
                  <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-start space-x-4 text-text-dark/80">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span>
                    <strong>MRJ Mahal</strong><br />
                    Vayalur Road, Somarasampettai<br />
                    Trichy
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full h-96 bg-gray-200 rounded-3xl overflow-hidden shadow-sm border border-secondary flex flex-col items-center justify-center relative"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.665516086821!2d78.65345711533256!3d10.83517899228126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baaf50774dfdcc1%3A0xc3cf33054f284ded!2sTrichy%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-700 opacity-80"
          />
          <div className="pointer-events-none absolute inset-0 bg-secondary/10 mix-blend-color" />
        </motion.div>
      </div>
    </section>
  );
}