/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { Couple } from './components/Couple';
import { Events } from './components/Events';
import { Gallery } from './components/Gallery';
import { Wishes } from './components/Wishes';
import { EntryAnimation } from './components/EntryAnimation';

const SNOWFLAKES = Array.from({ length: 18 }, (_, index) => ({
  left: `${(index * 5) % 100}%`,
  size: `${0.8 + (index % 4) * 0.2}rem`,
  duration: `${10 + (index % 6) * 1.2}s`,
  delay: `${-(index % 8) * 0.9}s`,
}));

export default function App() {
  return (
    <div className="bg-bg-light min-h-screen text-text-dark selection:bg-primary/20 relative overflow-x-hidden">
      <EntryAnimation />
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="snow-wrapper">
          {SNOWFLAKES.map((flake, index) => (
            <span
              key={index}
              className="snowflake"
              style={{
                left: flake.left,
                fontSize: flake.size,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
              }}
            >
              ❄
            </span>
          ))}
        </div>
      </div>

      <div className="hidden lg:flex pointer-events-none absolute inset-y-0 left-0 w-24 flex-col items-center justify-center space-y-4 pl-2">
        {Array.from({ length: 10 }).map((_, index) => (
          <span key={`left-${index}`} className="flower-emoji text-3xl opacity-90">
            🌸
          </span>
        ))}
      </div>
      <div className="hidden lg:flex pointer-events-none absolute inset-y-0 right-0 w-24 flex-col items-center justify-center space-y-4 pr-2">
        {Array.from({ length: 10 }).map((_, index) => (
          <span key={`right-${index}`} className="flower-emoji text-3xl opacity-90">
            🌺
          </span>
        ))}
      </div>

      <Navbar />
      <main>
        <Home />
        <Couple />
        <Events />
        <Gallery />
        <Wishes />
      </main>
    </div>
  );
}
