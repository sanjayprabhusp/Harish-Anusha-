import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Music, Music2 } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Couple', href: '#couple' },
  { name: 'Events', href: '#events' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Wishes', href: '#wishes' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // We create a dummy audio element that could be hooked up to a real mp3 later
    audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play().catch(e => console.log('Audio play failed:', e));
    }
    setIsPlaying(!isPlaying);
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a 
          href="#home" 
          onClick={(e) => scrollToSection(e, '#home')}
          className={`font-script text-3xl md:text-4xl tracking-wider transition-all ${isScrolled ? 'text-primary' : 'text-white drop-shadow-md'}`}
        >
          A & H
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              whileHover={{ y: -2, rotateX: 10, scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className={`text-sm uppercase tracking-[0.18em] font-semibold transition-all ${
                isScrolled ? 'text-text-dark hover:text-primary' : 'text-white/90 hover:text-primary'
              }`}
            >
              {link.name}
            </motion.a>
          ))}
          
          {/* Music Toggle Desktop */}
          <button 
            onClick={toggleMusic}
            className={`p-3 rounded-full transition-colors shadow-lg ${
              isScrolled 
                ? 'bg-primary/10 text-primary hover:bg-primary/20' 
                : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
            }`}
          >
            {isPlaying ? <Music className="w-4 h-4 animate-pulse" /> : <Music2 className="w-4 h-4 opacity-70" />}
          </button>
        </div>

        {/* Mobile Nav Right Controls */}
        <div className="md:hidden flex items-center space-x-4">
          <button 
            onClick={toggleMusic}
            className={`p-2 rounded-full transition-colors ${
              isScrolled 
                ? 'bg-primary/10 text-primary hover:bg-primary/20' 
                : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
            }`}
          >
            {isPlaying ? <Music className="w-4 h-4 animate-pulse" /> : <Music2 className="w-4 h-4 opacity-70" />}
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="p-2 text-primary bg-white/10 rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-text-dark' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-text-dark' : 'text-white'}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-lg border-t border-secondary overflow-hidden absolute w-full shadow-2xl"
          >
            <div className="flex flex-col py-5 px-6 space-y-4">
              {NAV_LINKS.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  whileHover={{ x: 8 }}
                  transition={{ duration: 0.2 }}
                  className="text-text-dark uppercase tracking-[0.35em] text-sm hover:text-primary transition-colors py-2"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
