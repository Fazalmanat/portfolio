import React, { useEffect, useRef, useState } from 'react';
import { achievements } from '../data/credentials';
import '../styles/extras.css';
import '../styles/sections.css';

const N = achievements.length;
const STEP = 360 / N;
const RADIUS = 210;

export default function PistaAchievements() {
  const stage = useRef(null);
  const [scrollAngle, setScrollAngle] = useState(0);
  const [manual, setManual] = useState(0);

  // The ring rolls as the page scrolls past it.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      const r = stage.current.getBoundingClientRect();
      const vh = window.innerHeight;
      setScrollAngle(((vh / 2 - (r.top + r.height / 2)) / vh) * 600);
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const angle = scrollAngle + manual;
  const sel = ((Math.round(-angle / STEP) % N) + N) % N;
  const a = achievements[sel];

  const spinTo = (i) => {
    // Bring coin i to the front by the shortest turn.
    const turns = Math.round((angle + i * STEP) / 360);
    setManual(-i * STEP + 360 * turns - scrollAngle);
  };

  return (
    <section id="achievements" style={{ padding: '28px 0 36px' }}>
      <div className="pista-container">
        <div className="section-header-simple compact"><h2>Achievements</h2></div>

        <div className="holo" aria-live="polite">
          <div className="holo-panel" key={a.id}>
            <span className="holo-tag">{a.tag}</span>
            <strong>{a.short}</strong>
            <span className="holo-sub">{a.sub}</span>
          </div>
          <div className="holo-beam" aria-hidden="true" />
        </div>

        <div className="ring-stage" ref={stage}>
          <div className="ring" style={{ transform: `translateZ(${-RADIUS}px) rotateY(${angle}deg)` }}>
            {achievements.map((c, i) => (
              <button key={c.id} type="button" className={`ring-coin ${c.metal} ${i === sel ? 'on' : ''}`}
                style={{ transform: `rotateY(${i * STEP}deg) translateZ(${RADIUS}px)` }}
                onClick={() => spinTo(i)} aria-label={`${c.coin}: ${c.short}`}>
                <span className="coin-face front">{c.coin}</span>
                <span className="coin-face back" />
              </button>
            ))}
          </div>
        </div>
        <p className="xp-hint">scroll to roll the ring · click a coin to bring it forward</p>
      </div>
    </section>
  );
}