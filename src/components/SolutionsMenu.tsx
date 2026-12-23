import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import './SolutionsMenu.css';

/*
 * «Solutions» i topmenuen (ejeren 23-12-2026): én knap med to retninger, Studio og Factory.
 * Panelet hjælper brugeren med at vælge: hvem hver løsning er til, hvad den gør, og hvor langt den er.
 */

export type Solution = {
  href: string;
  name: string;
  tagline: string;
  fit: string;
  points: string[];
  status: string;
  soon?: boolean;
  more: string;
  icon: 'studio' | 'factory';
};

export const SOLUTIONS: Solution[] = [
  {
    href: '#how',
    name: 'Studio',
    tagline: 'Our online mold designer',
    fit: 'For you who print and mold in-house.',
    points: ['STEP file in, printable mold out', 'Flowcheck™ and cost estimate'],
    status: 'Private beta',
    more: 'See how Studio works',
    icon: 'studio',
  },
  {
    href: '#factory',
    name: 'Factory',
    tagline: 'Our end-to-end production facility',
    fit: 'For you without a printer or molding machine.',
    points: ['A partner prints and fills the mold', 'Molded parts shipped to you'],
    status: 'Coming 2027',
    soon: true,
    more: 'See how Factory works',
    icon: 'factory',
  },
];

export const SOLUTION_HREFS = SOLUTIONS.map((s) => s.href);

export function SolutionIcon({ kind, size = 44 }: { kind: Solution['icon']; size?: number }) {
  // Studio: de to formhalvdele fra logoet. Factory: formen på vej gennem en produktion, med en kasse dele.
  return kind === 'studio' ? (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true">
      <rect width="44" height="44" rx="8" fill="#355F84" />
      <path d="M10 13a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v8H10z" fill="#9DBFDD" />
      <path d="M10 23h24v8a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#D99A5E" />
      <rect x="17" y="17" width="10" height="10" rx="3" fill="#0D1116" stroke="#F4F1EA" strokeWidth="1.2" />
      <path d="M21 7h2l-.4 10h-1.2z" fill="#F4F1EA" />
    </svg>
  ) : (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true">
      <rect width="44" height="44" rx="8" fill="#94592A" />
      <path d="M8 33V20l7 4v-4l7 4v-4l7 4V11h5v22z" fill="#F2EADC" />
      <rect x="12" y="27" width="4" height="3" fill="#94592A" />
      <rect x="19" y="27" width="4" height="3" fill="#94592A" />
      <rect x="26" y="27" width="4" height="3" fill="#94592A" />
      <path d="M6 36h32" stroke="#F2EADC" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

const Arrow = () => (
  <svg className="sol-arrow" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M3 8h9M8.5 4.5L12 8l-3.5 3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Knappen og panelet i skrivebordsmenuen. */
export function SolutionsMenu({ active, onChoose }: { active: string | null; onChoose: (href: string) => void }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const here = active && SOLUTION_HREFS.includes(active) ? active : null;

  // Luk ved klik udenfor og ved Escape (fokus tilbage på knappen).
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div
      className="sol"
      ref={wrap}
      onBlur={(e) => {
        // Tabber man ud af panelet, lukker det.
        if (open && !wrap.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        className={`sol-btn${here || open ? ' active' : ''}`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        Solutions
        <svg className="sol-caret" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
          <path
            d="M2.5 4.5L6 8l3.5-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div id={panelId} className="sol-panel" hidden={!open}>
        <p className="sol-q">Two ways to get molded parts. Which one fits you?</p>
        <ul className="sol-cards">
          {SOLUTIONS.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                className={`sol-card${here === s.href ? ' here' : ''}`}
                aria-current={here === s.href ? 'location' : undefined}
                onClick={() => {
                  onChoose(s.href);
                  setOpen(false);
                }}
              >
                <span className="sol-top">
                  <SolutionIcon kind={s.icon} />
                  <span className={`sol-status${s.soon ? ' soon' : ''}`}>{s.status}</span>
                </span>
                <span className="sol-name">
                  MoldAid <strong>{s.name}</strong>
                </span>
                <span className="sol-tagline">{s.tagline}</span>
                <span className="sol-fit">{s.fit}</span>
                <ul className="sol-points">
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <span className="sol-more">
                  {s.more}
                  <Arrow />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="sol-foot">
          <span>
            <strong>Not sure?</strong> Every Factory job starts in Studio, so a free trial of Studio is the first step
            either way.
          </span>
          <Link to="/plans" className="sol-foot-link" onClick={() => setOpen(false)}>
            Start free trial
            <Arrow />
          </Link>
        </div>
      </div>
    </div>
  );
}

/** Samme valg i telefonmenuen: en lille overskrift og to rækker med ikon, navn og én linje. */
export function SolutionsMobile({ active, onChoose }: { active: string | null; onChoose: (href: string) => void }) {
  return (
    <div className="sol-m">
      <div className="sol-m-h">Solutions</div>
      {SOLUTIONS.map((s) => (
        <a
          key={s.href}
          href={s.href}
          className={`sol-m-row${active === s.href ? ' here' : ''}`}
          aria-current={active === s.href ? 'location' : undefined}
          onClick={() => onChoose(s.href)}
        >
          <SolutionIcon kind={s.icon} size={36} />
          <span className="sol-m-text">
            <span className="sol-m-name">
              {s.name}
              <span className={`sol-status${s.soon ? ' soon' : ''}`}>{s.status}</span>
            </span>
            <span className="sol-m-tag">{s.tagline}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
