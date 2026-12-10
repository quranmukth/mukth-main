import { C } from './shared/tokens';
import IslamicPattern from './shared/IslamicPattern';
import { useT, useLocale } from '../lib/i18n';

export default function AboutSection() {
  const t = useT();
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  const VALUES = [
    { icon:'🕌', title: t.value1Title, desc: t.value1Desc },
    { icon:'🌍', title: t.value2Title, desc: t.value2Desc },
    { icon:'⏰', title: t.value3Title, desc: t.value3Desc },
    { icon:'📊', title: t.value4Title, desc: t.value4Desc },
  ];

  const HIGHLIGHTS = locale === 'ar'
    ? [
        { icon: '🎙️', text: 'حلقات مباشرة فردية' },
        { icon: '🎓', text: 'معلمون مجازون من الأزهر' },
        { icon: '🗓️', text: 'مواعيد مرنة تناسب وقتك' },
      ]
    : [
        { icon: '🎙️', text: 'Live 1-on-1 Sessions' },
        { icon: '🎓', text: 'Al-Azhar Certified Teachers' },
        { icon: '🗓️', text: 'Flexible Scheduling' },
      ];

  return (
    <section id="about" className="section-pad" style={{ background: C.offW, direction: dir, overflowX: 'clip' }}>
      <div className="container">
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '3.25rem' }}>
          <span className="section-label">✦ {t.aboutLabel}</span>
          <h2 className="section-title">{t.aboutTitle}</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            {t.aboutDesc}
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
          gap: 'clamp(2rem, 5vw, 4rem)',
          alignItems: 'center',
        }}>
          {/* Visual card */}
          <div style={{ position: 'relative', direction: dir }}>
            <div style={{
              borderRadius: '1.5rem', overflow: 'hidden', position: 'relative',
              background: `linear-gradient(135deg, ${C.g850}, ${C.g800})`,
              padding: 'clamp(2rem, 5vw, 3rem) clamp(1.25rem, 4vw, 2.5rem)',
              boxShadow: `0 20px 56px rgba(6,78,59,0.22)`,
            }}>
              <IslamicPattern opacity={0.08} />
              <div style={{ position: 'relative', zIndex: 1, direction: dir }}>
                <p style={{
                  fontFamily: "'Amiri', serif",
                  fontSize: locale === 'ar' ? 'clamp(1.15rem, 2.5vw, 1.45rem)' : 'clamp(1rem, 2vw, 1.2rem)',
                  color: C.gold, lineHeight: 2.2, letterSpacing: '0.03em',
                  marginBottom: '1.25rem', textAlign: 'center',
                }}>
                  ﴿ وَقُرْآنًا فَرَّقْنَاهُ لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ وَنَزَّلْنَاهُ تَنزِيلًا ﴾
                </p>
                <p style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.84rem', textAlign: 'center', marginBottom: '1.75rem' }}>
                  {t.surahIsra}
                </p>

                {/* Clean in-card badges — never protrude outside viewport */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                  gap: '0.75rem',
                }}>
                  <div style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: `1px solid ${C.gold}30`,
                    borderRadius: '0.9rem',
                    padding: '0.75rem 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                  }}>
                    <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>🎓</span>
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#fff' }}>{t.badgeSened}</div>
                      <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.68)' }}>{t.badgeSenedDesc}</div>
                    </div>
                  </div>

                  <div style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: `1px solid ${C.gold}30`,
                    borderRadius: '0.9rem',
                    padding: '0.75rem 1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                  }}>
                    <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>🌱</span>
                    <div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#fff' }}>{t.badgeGradual}</div>
                      <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.68)' }}>{t.badgeGradualDesc}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — text + values grid */}
          <div style={{ direction: dir }}>
            <span className="section-label">{t.whyMukth}</span>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '1.25rem' }}>
              {HIGHLIGHTS.map((item, i) => (
                <div
                  key={i}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.48rem 0.9rem',
                    background: '#fff',
                    border: `1px solid ${C.border}`,
                    borderRadius: '0.75rem',
                    fontSize: '0.83rem',
                    fontWeight: 700,
                    color: C.g800,
                    boxShadow: '0 2px 8px rgba(6,78,59,0.05)',
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <h3 style={{
              fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif",
              fontSize:'clamp(1.5rem, 2.8vw, 2rem)',
              fontWeight:800, color:C.g800, lineHeight:1.35, marginBottom:'1.25rem',
            }}>
              {locale === 'ar' ? (
                <>نحفظك القرآن بأساليب<br /><span style={{ color:C.gold }}>علمية وتربوية راسخة</span></>
              ) : (
                <>We teach you Quran with<br /><span style={{ color:C.gold }}>solid scientific & educational methods</span></>
              )}
            </h3>
            <p style={{ fontSize:'0.98rem', color:C.muted, lineHeight:1.9, marginBottom:'2.25rem' }}>
              {t.aboutLongDesc}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1rem' }}>
              {VALUES.map((v, i) => (
                <div key={i} className={`anim-fade-up d-${(i+1)*100}`} style={{
                  padding:'1.25rem',
                  background:'#fff',
                  border:`1.5px solid ${C.borderL}`,
                  borderRadius:'1rem',
                  transition:'border-color 0.2s, box-shadow 0.2s',
                }}
                onMouseOver={e => { e.currentTarget.style.borderColor=C.border; e.currentTarget.style.boxShadow=`0 8px 24px rgba(6,78,59,0.08)`; }}
                onMouseOut={e  => { e.currentTarget.style.borderColor=C.borderL; e.currentTarget.style.boxShadow='none'; }}>
                  <div style={{ fontSize:'1.5rem', marginBottom:'0.5rem' }}>{v.icon}</div>
                  <h4 style={{ fontSize:'0.9rem', fontWeight:700, color:C.g800, marginBottom:'0.3rem' }}>{v.title}</h4>
                  <p style={{ fontSize:'0.8rem', color:C.muted, lineHeight:1.7 }}>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
