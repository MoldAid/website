import { Link } from 'react-router';
import './factory.css';

/*
 * MoldAid Factory: til brugere uden egen printer og sprøjtestøbemaskine (langt de fleste i starten).
 * Sektionen viser, at man kan vælge en Manufacturing Partner direkte fra MoldAid Studio, og den gør
 * det tydeligt, at sag, NDA og filer bliver i MoldAid. Partnerne i eksemplet er opdigtede.
 */

type Fit = { ok: boolean; text: string };
type Partner = { name: string; place: string; fits: Fit[]; lead: string; best?: boolean };

const PARTNERS: Partner[] = [
  {
    name: 'Tool shop A',
    place: 'Denmark',
    best: true,
    fits: [
      { ok: true, text: 'Mold base 200 × 160 mm' },
      { ok: true, text: 'Side nozzle' },
      { ok: true, text: 'PP in stock' },
    ],
    lead: 'Parts in 6 days',
  },
  {
    name: 'Tool shop B',
    place: 'Germany',
    fits: [
      { ok: true, text: 'Mold base 250 × 200 mm' },
      { ok: true, text: 'Side nozzle' },
      { ok: true, text: 'PP on order' },
    ],
    lead: 'Parts in 10 days',
  },
  {
    name: 'Tool shop C',
    place: 'Sweden',
    fits: [
      { ok: false, text: 'Mold base too small' },
      { ok: true, text: 'Top nozzle' },
    ],
    lead: 'Not a fit for this part',
  },
];

const STEPS = [
  {
    title: 'Design the mold',
    text: 'Upload your part and design the mold in MoldAid Studio, as you would for your own shop.',
  },
  {
    title: 'Pick a partner that fits',
    text: 'Every partner lists mold base sizes, nozzle positions, printers and materials. Studio checks your mold against them and shows who can take the job.',
  },
  {
    title: 'Share safely',
    text: 'Send the part straight away, or sign our standard NDA first. The partner has already signed it; you sign and download your copy before anything is shared.',
  },
  {
    title: 'Get molded parts',
    text: 'The partner prints the mold, fills it in your material and ships the parts to the address on the job.',
  },
];

const TRUST = [
  {
    title: 'Qualified partners',
    text: 'Every partner is checked by MoldAid before they can take jobs, and rated by users after each one.',
  },
  {
    title: 'Your files stay in MoldAid',
    text: 'A partner gets your mold files only when they accept the job, and only through MoldAid.',
  },
  {
    title: 'One place for the whole job',
    text: 'Quote, NDA, files, delivery address and status in one job, in MoldAid Studio.',
  },
];

function Check({ ok }: { ok: boolean }) {
  return ok ? (
    <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M2.5 7.3l2.8 2.8 6-6.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg width="12" height="12" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3.5 3.5l7 7M10.5 3.5l-7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Et eksempel på, hvordan partnervalget kunne se ud i MoldAid Studio. */
function PartnerMatch() {
  return (
    <figure className="fx-match" aria-label="Example: choosing a Manufacturing Partner in MoldAid Studio">
      <div className="fx-match-bar">
        <span>MoldAid Studio · Factory</span>
        <span className="fx-match-tag">Example</span>
      </div>
      <div className="fx-match-part">
        <div>
          <div className="fx-k">Your mold</div>
          <strong>housing_cover_v3</strong>
        </div>
        <div>
          <div className="fx-k">Mold size</div>
          <span>180 × 140 × 96 mm</span>
        </div>
        <div>
          <div className="fx-k">Material</div>
          <span>PP</span>
        </div>
        <div>
          <div className="fx-k">Quantity</div>
          <span>50 parts</span>
        </div>
      </div>
      <ul className="fx-partners">
        {PARTNERS.map((p) => {
          const fit = p.fits.every((f) => f.ok);
          return (
            <li key={p.name} className={fit ? (p.best ? 'best' : undefined) : 'nofit'}>
              <div className="fx-p-head">
                <strong>{p.name}</strong>
                <span className="fx-p-place">{p.place}</span>
                {p.best && <span className="fx-p-best">Best fit</span>}
              </div>
              <ul className="fx-fits">
                {p.fits.map((f) => (
                  <li key={f.text} className={f.ok ? 'ok' : 'no'}>
                    <Check ok={f.ok} />
                    {f.text}
                  </li>
                ))}
              </ul>
              <div className="fx-p-lead">{p.lead}</div>
            </li>
          );
        })}
      </ul>
      <div className="fx-match-actions" aria-hidden="true">
        <span className="fx-btn">Share part with Tool shop A</span>
        <span className="fx-btn line">Sign NDA first</span>
      </div>
    </figure>
  );
}

export function Factory() {
  return (
    <section id="factory" className="fx">
      <div className="fx-wrap">
        <div className="fx-eyebrow">
          <span>05 · MOLDAID FACTORY</span>
          <span className="fx-soon">Coming 2027</span>
        </div>

        <div className="fx-intro">
          <div className="fx-copy">
            <h2>
              No printer or molding machine? <em>Let a partner make it.</em>
            </h2>
            <p className="fx-lead">
              MoldAid Factory connects you with Manufacturing Partners who run 3D printed tool shops. Design the mold in
              MoldAid Studio, pick a partner that can make it, and get molded parts back. No equipment of your own needed.
            </p>
            <div className="fx-ctas">
              <Link to="/waitlist" className="fx-cta">
                Get early access to Factory
              </Link>
              <a href="#factory-partners" className="fx-cta-line">
                Run a tool shop?
              </a>
            </div>
          </div>
          <PartnerMatch />
        </div>

        <ol className="fx-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="fx-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>

        <ul className="fx-trust">
          {TRUST.map((t) => (
            <li key={t.title}>
              <strong>{t.title}</strong>
              <span>{t.text}</span>
            </li>
          ))}
        </ul>

        <div id="factory-partners" className="fx-partner-cta">
          <div>
            <div className="fx-k">For contract manufacturers</div>
            <h3>Run a 3D printed tool shop? Become a Manufacturing Partner.</h3>
            <p>
              Set up a profile with your mold base sizes, nozzle positions, printers and materials. MoldAid users who
              fit your shop find you, and jobs arrive with the mold ready to print.
            </p>
          </div>
          <Link to="/contact?topic=partner" className="fx-cta light">
            Talk to us about partnering
          </Link>
        </div>
      </div>
    </section>
  );
}
