import { Link } from 'react-router';

const mono = "'IBM Plex Mono', monospace";
const barlow = "'Barlow Condensed', sans-serif";

/** Det, Flowcheck™ viser. Kun det, motoren faktisk leverer (docs/viden/flow-3d-motoren.md). */
const SHOWS: { title: string; text: string }[] = [
  {
    title: 'Does it fill?',
    text: 'A clear verdict: the part fills completely, or how much of it fills and why the flow stops.',
  },
  {
    title: 'Required pressure',
    text: 'The injection pressure the part needs, compared with the maximum of your molding machine.',
  },
  {
    title: 'Fill time and pattern',
    text: 'How the melt moves through the part, step by step, in the 3D view.',
  },
  {
    title: 'Weld lines and air pockets',
    text: 'Where flow fronts meet, and where trapped air needs a vent.',
  },
  {
    title: 'Freezing in a printed mold',
    text: 'Where the melt cools against the printed mold wall before the part is full.',
  },
  {
    title: 'Gate and vent advice',
    text: 'Suggested gate positions and vents, ranked on the 3D fill.',
  },
];

/**
 * Sektion 07: Flowcheck™ (ejeren 06-12-2026, før «Resources» med designregler).
 * Prøven skal være et rigtigt Flowcheck™-resultat; indtil filen findes, er knappen en tydelig pladsholder.
 */
export function Resources() {
  return (
    <section id="flowcheck" style={{ padding: '0 clamp(20px, 5vw, 80px) 96px' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '48px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '16px',
            borderTop: '2px solid #0D1116',
            paddingTop: '12px',
            fontFamily: mono,
            fontSize: '13px',
            letterSpacing: '0.12em',
            color: '#5A6270',
          }}
        >
          <span>07 · FLOWCHECK™</span>
        </div>

        <div className="fc-intro">
          <h2
            style={{
              margin: 0,
              fontFamily: barlow,
              fontWeight: 700,
              fontSize: 'clamp(34px, 6vw, 80px)',
              lineHeight: 0.95,
            }}
          >
            See how your part <span style={{ color: '#94592A' }}>fills</span> before you print the mold.
          </h2>
          <p style={{ margin: 0, fontSize: 'clamp(17px, 1.5vw, 19px)', color: '#2A313C' }}>
            Flowcheck™ fills your part in 3D, on its real geometry, with your material and the wall temperature of a
            printed mold. You see whether it fills, the pressure it needs and where the problems are, before you spend
            resin on a mold.
          </p>
        </div>

        <div className="fc-grid">
          <ol className="fc-shows" aria-label="What Flowcheck™ shows">
            {SHOWS.map((s, i) => (
              <li key={s.title}>
                <span style={{ fontFamily: mono, fontSize: '13px', color: '#94592A' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <strong>{s.title}</strong>
                <span style={{ color: '#3A424F', fontSize: '15px' }}>{s.text}</span>
              </li>
            ))}
          </ol>

          <div className="fc-sample">
            <div className="fc-sample-img">[Image: Flowcheck™ fill result on the sample part]</div>
            <div style={{ padding: '14px 14px 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontFamily: mono, fontSize: '13px', letterSpacing: '0.1em', color: '#355F84' }}>
                SAMPLE OUTPUT · PDF
              </div>
              <h3 style={{ margin: 0, fontFamily: barlow, fontWeight: 600, fontSize: '32px', lineHeight: 1.05 }}>
                Download a Flowcheck™ sample
              </h3>
              <p style={{ margin: 0, color: '#3A424F' }}>
                A Flowcheck™ result for one of our test parts: the fill verdict, required pressure, fill time, weld
                lines and air pockets.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '4px' }}>
                {/* TODO: peg på den rigtige prøvefil (fx /downloads/flowcheck-sample.pdf), når den findes. */}
                <a
                  href="#flowcheck-sample"
                  style={{
                    background: '#355F84',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    fontWeight: 600,
                    padding: '14px 24px',
                    borderRadius: '8px',
                  }}
                >
                  Download sample (PDF)
                </a>
                <Link
                  to="/signup?plan=trial"
                  style={{
                    color: '#0D1116',
                    textDecoration: 'none',
                    fontWeight: 600,
                    padding: '13px 24px',
                    border: '1px solid #0D1116',
                    borderRadius: '8px',
                  }}
                >
                  Try it on your part
                </Link>
              </div>
              <span style={{ fontSize: '14px', color: '#5A6270' }}>The free trial includes one Flowcheck™.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
