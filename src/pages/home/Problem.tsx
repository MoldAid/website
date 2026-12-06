export function Problem() {
  return (
    <>
      <section id="problem" style={{ padding: '104px clamp(20px, 5vw, 80px) 96px' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '48px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '16px',
              borderTop: '2px solid #0D1116',
              paddingTop: '12px',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: '13px',
              letterSpacing: '0.12em',
              color: '#5A6270',
            }}
          >
            <span>01 · THE PROBLEM</span>
          </div>
          <h2
            style={{
              margin: '0',
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: '700',
              fontSize: 'clamp(34px, 6vw, 80px)',
              lineHeight: '0.95',
              maxWidth: '900px',
            }}
          >
            Molded prototype parts are slow and costly to source.
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              borderTop: '1px solid #0D1116',
              borderLeft: '1px solid #0D1116',
            }}
          >
            <div
              style={{
                borderRight: '1px solid #0D1116',
                borderBottom: '1px solid #0D1116',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '13px', color: '#94592A' }}>01</div>
              <h3
                style={{
                  margin: '0',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: '600',
                  fontSize: '30px',
                  lineHeight: '1.1',
                }}
              >
                Specialist knowledge
              </h3>
              <p style={{ margin: '0', color: '#3A424F' }}>
                Designing a mold takes skills most product teams don't have in-house.
              </p>
            </div>
            <div
              style={{
                borderRight: '1px solid #0D1116',
                borderBottom: '1px solid #0D1116',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '13px', color: '#94592A' }}>02</div>
              <h3
                style={{
                  margin: '0',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: '600',
                  fontSize: '30px',
                  lineHeight: '1.1',
                }}
              >
                External subcontractors
              </h3>
              <p style={{ margin: '0', color: '#3A424F' }}>
                Mold design and tooling go out of house, and every iteration adds cost.
              </p>
            </div>
            <div
              style={{
                borderRight: '1px solid #0D1116',
                borderBottom: '1px solid #0D1116',
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '13px', color: '#94592A' }}>03</div>
              <h3
                style={{
                  margin: '0',
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontWeight: '600',
                  fontSize: '30px',
                  lineHeight: '1.1',
                }}
              >
                Slower time to market
              </h3>
              <p style={{ margin: '0', color: '#3A424F' }}>
                Waiting for molds delays testing the part in its real production material.
              </p>
            </div>
          </div>
          <div className="risk" aria-labelledby="risk-h">
            <div className="risk-head">
              <span className="risk-tag">THE RISK IN TRADITIONAL PROTOTYPE MOLDS</span>
              <h3 id="risk-h">You pay for the tool before you know the part works.</h3>
              <p>
                With MoldAid Studio you check the part with Flowcheck™ and print the mold in-house, so a failed
                iteration costs a print, not a tool.
              </p>
            </div>
            <ul className="risk-list">
              <li>
                <span className="risk-mark" aria-hidden="true">
                  !
                </span>
                <strong>Locked in before you know</strong>
                <span>
                  The metal tool is cut before the part has been tested in its real material. A late design change means
                  reworking or recutting the tool.
                </span>
              </li>
              <li>
                <span className="risk-mark" aria-hidden="true">
                  !
                </span>
                <strong>Problems show up at first shots</strong>
                <span>
                  Short shots, sink marks and weld lines often appear only when the first parts come out, after the
                  money and the weeks are spent.
                </span>
              </li>
              <li>
                <span className="risk-mark" aria-hidden="true">
                  !
                </span>
                <strong>Fewer versions tested</strong>
                <span>
                  When every iteration is slow and expensive, teams try fewer designs and go into production with more
                  uncertainty.
                </span>
              </li>
              <li>
                <span className="risk-mark" aria-hidden="true">
                  !
                </span>
                <strong>Your CAD leaves the building</strong>
                <span>
                  Mold design and tooling at a subcontractor means sharing your part files outside the company.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
