import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';

const heroImages = [
  { src: '/assets/img/pvc-1.jpg', position: '72% 50%', alt: 'White 3D printed mold and clear molded part' },
  {
    src: '/assets/img/molds-and-parts.jpg',
    position: '75% 55%',
    alt: 'Blue 3D printed resin mold halves with clear and white parts',
  },
];

/** Kobberet når kilens spids efter 4,05 s (se .mh-pour i home.css). */
const POUR_DONE_MS = 4050;

/** Panelets fyldning (samme tal som .mh-panel i home.css): start efter .mh-go og varighed. */
const FILL_DELAY_S = 0.25;
const FILL_DUR_S = 1.6;

/**
 * Måler, hvor kilens spids rammer panelet (--gx), hvor langt fronten skal nå (--R),
 * og hvornår fronten når hver celles tekst (--d). Easingen er easeOutCubic, som i CSS'en.
 */
function measureFill(stage: HTMLElement) {
  const panel = stage.querySelector<HTMLElement>('.mh-panel');
  if (!panel) return;
  const p = panel.getBoundingClientRect();
  const plug = stage.querySelector<HTMLElement>('.mh-plug')?.getBoundingClientRect();
  // Uden kilen (mobil) fylder panelet fra midten af overkanten.
  const gx = plug && plug.width > 0 ? plug.left + plug.width / 2 - p.left : p.width / 2;
  const R = Math.hypot(Math.max(gx, p.width - gx), p.height) + 100;
  panel.style.setProperty('--gx', `${gx}px`);
  panel.style.setProperty('--R', `${R}px`);
  for (const cell of Array.from(panel.children) as HTMLElement[]) {
    const c = cell.getBoundingClientRect();
    const d = Math.hypot(c.left - p.left + 24 - gx, 24);
    // Teksten skifter, når det mørke kobber (90 px bag fronten) er nået hen over den.
    const q = Math.min(1, (d + 110) / R);
    const t = 1 - Math.cbrt(1 - q);
    cell.style.setProperty('--d', `${(FILL_DELAY_S + FILL_DUR_S * t).toFixed(3)}s`);
  }
}

/** Et ord i hovedlinjen; ordene hældes ind et ad gangen. */
function Word({ i, children }: { i: number; children: ReactNode }) {
  return (
    <span className="mh-word" style={{ animationDelay: `${0.2 + i * 0.14}s` }}>
      {children}
    </span>
  );
}

export function Hero() {
  const [hero] = useState(() => heroImages[Math.floor(Math.random() * heroImages.length)]);
  const stage = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);

  // Mål før første tegning og igen, når bredden ændres.
  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    measureFill(el);
    const ro = new ResizeObserver(() => measureFill(el));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Dråben og panelet starter først, når panelet er i syne, og aldrig før kobberet har nået spidsen.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const start = performance.now();
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        timer = window.setTimeout(() => setGo(true), Math.max(0, POUR_DONE_MS - (performance.now() - start)));
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <section id="top" style={{ position: 'relative' }}>
        <div
          style={{
            position: 'relative',
            minHeight: '780px',
            background: '#0B0F18',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            padding: '96px clamp(20px, 5vw, 80px) 152px',
            boxSizing: 'border-box',
          }}
        >
          <img
            src={hero.src}
            alt={hero.alt}
            style={{
              position: 'absolute',
              inset: '0',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: hero.position,
            }}
          />
          <div
            className="mh-scrim"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '0',
              background:
                'linear-gradient(90deg, rgba(11, 15, 24, 0.94) 0%, rgba(11, 15, 24, 0.82) 34%, rgba(11, 15, 24, 0.28) 62%, rgba(11, 15, 24, 0) 82%)',
            }}
          ></div>
          <div className="mh-gate mh-edge" aria-hidden="true">
            <div className="mh-edge-fill"></div>
          </div>
          <div
            className="mh-gate"
            aria-hidden="true"
            style={{
              position: 'absolute',
              zIndex: '2',
              top: '0',
              left: '66%',
              width: '84px',
              height: 'calc(100% - 71px)',
              filter: 'drop-shadow(1px 0 0 #0D1116) drop-shadow(-1px 0 0 #0D1116)',
            }}
          >
            <div
              className="mh-pour"
              style={{ position: 'absolute', inset: '0', clipPath: 'polygon(0 0, 100% 0, 64% 100%, 36% 100%)' }}
            ></div>
          </div>
          <div className="mh-gate mh-heat" aria-hidden="true">
            <div className="mh-front"></div>
          </div>
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '1240px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '28px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '13px',
                letterSpacing: '0.14em',
                color: '#C5CCD8',
                textTransform: 'uppercase',
              }}
            >
              <span style={{ width: '40px', height: '2px', background: '#C98548' }} aria-hidden="true"></span>Mold
              design for 3D printed injection molds
            </div>
            <h1
              style={{
                margin: '0',
                maxWidth: '1000px',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: '700',
                fontSize: 'clamp(46px, 9vw, 136px)',
                lineHeight: '0.84',
                letterSpacing: '-0.015em',
                color: '#F4F1EA',
              }}
            >
              <Word i={0}>Prototype</Word> <Word i={1}>molds</Word>
              <br />
              <Word i={2}>in</Word>{' '}
              <Word i={3}>
                <span style={{ color: '#C98548' }}>minutes</span>,
              </Word>
              <br />
              <Word i={4}>not</Word> <Word i={5}>months.</Word>
            </h1>
            <p
              style={{
                margin: '8px 0 0',
                maxWidth: '520px',
                fontSize: 'clamp(18px, 1.6vw, 20px)',
                lineHeight: '1.5',
                color: '#D5DAE2',
              }}
            >
              Upload your part as a STEP file. MoldAid Studio turns it into a printable injection mold with split line,
              gate and vents, ready for your own printer and molding machine.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
              <Link
                to="/plans"
                style={{
                  background: '#B97335',
                  color: '#0B0F18',
                  textDecoration: 'none',
                  fontWeight: '600',
                  padding: '17px 30px',
                  borderRadius: '8px',
                }}
              >
                Try our studio
              </Link>
              <a
                href="#how"
                style={{
                  color: '#F4F1EA',
                  textDecoration: 'none',
                  fontWeight: '600',
                  padding: '16px 26px',
                  border: '1px solid rgba(244, 241, 234, 0.7)',
                  borderRadius: '8px',
                }}
              >
                See how it works
              </a>
            </div>
          </div>
        </div>
        {/* Title block, overlapping the photo */}
        <div
          ref={stage}
          className={go ? 'mh-stage mh-go' : 'mh-stage'}
          style={{ position: 'relative', marginTop: '-72px', padding: '0 clamp(20px, 5vw, 80px)' }}
        >
          <div className="mh-gate mh-plug" aria-hidden="true"></div>
          <div className="mh-gate mh-inflow" aria-hidden="true"></div>
          <div
            className="mh-panel"
            style={{
              maxWidth: '1240px',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
              border: '1px solid #0D1116',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 18px 40px rgba(11, 15, 24, 0.18)',
            }}
          >
            <div style={{ padding: '20px 24px', borderRight: '1px solid #0D1116' }}>
              <div
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '13px',
                  letterSpacing: '0.1em',
                  color: '#5A6270',
                }}
              >
                INPUT
              </div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: '600', fontSize: '28px' }}>
                STEP file
              </div>
            </div>
            <div style={{ padding: '20px 24px', borderRight: '1px solid #0D1116' }}>
              <div
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '13px',
                  letterSpacing: '0.1em',
                  color: '#5A6270',
                }}
              >
                OUTPUT
              </div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: '600', fontSize: '28px' }}>
                STEP and STL mold
              </div>
            </div>
            <div style={{ padding: '20px 24px', borderRight: '1px solid #0D1116' }}>
              <div
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '13px',
                  letterSpacing: '0.1em',
                  color: '#5A6270',
                }}
              >
                PRICE
              </div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: '600', fontSize: '28px' }}>
                From €<span className="mh-count">149</span> per download
              </div>
            </div>
            <div style={{ padding: '20px 24px' }}>
              <div
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: '13px',
                  letterSpacing: '0.1em',
                  color: '#5A6270',
                }}
              >
                STATUS
              </div>
              <div
                style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: '600',
                  fontSize: '28px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span style={{ width: '10px', height: '10px', background: '#2F7A45', borderRadius: '50%' }}></span>
                Private beta
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
