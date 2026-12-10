import { C, JOURNEYS } from './shared/tokens';
import IslamicPattern from './shared/IslamicPattern';
import { useLocale } from '../lib/i18n';

export default function JourneysSection({ onSelectJourney }) {
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <section
      id="journeys"
      className="section-pad"
      style={{
        position: 'relative',
        overflow: 'hidden',
        direction: dir,
        background: `linear-gradient(155deg, ${C.g900} 0%, ${C.g850} 45%, ${C.g800} 100%)`,
      }}
    >
      <IslamicPattern opacity={0.06} />

      {/* Radial gold glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `radial-gradient(ellipse 65% 50% at 50% 25%, ${C.gold}14 0%, transparent 70%)`,
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.35rem 1rem',
              background: `${C.gold}18`,
              border: `1px solid ${C.gold}44`,
              borderRadius: '99px',
              color: C.goldL,
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
              marginBottom: '1rem',
            }}
          >
            ✦ {locale === 'ar' ? 'رحلات الحفظ الخاصة' : 'Special Memorization Journeys'}
          </span>

          <h2 className="section-title" style={{ color: '#fff' }}>
            {locale === 'ar' ? (
              <>
                رحلات ومسارات <span style={{ color: C.gold }}>حفظ مركّزة</span>
              </>
            ) : (
              <>
                Focused Quran <span style={{ color: C.gold }}>Memorization Journeys</span>
              </>
            )}
          </h2>

          <p
            className="section-sub"
            style={{ margin: '0 auto', color: 'rgba(255,255,255,0.78)' }}
          >
            {locale === 'ar'
              ? 'اختر الرحلة المناسبة لك واضغط لعرض التفاصيل والاشتراك مباشرة.'
              : 'Pick your track and click to view details and enroll directly.'}
          </p>
        </div>

        <div className="ornament" style={{ marginBottom: '2.5rem' }}>✦</div>

        {/* 4 Clean Journey Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '1.25rem',
            alignItems: 'stretch',
          }}
        >
          {JOURNEYS.map((j, i) => (
            <div
              key={j.id}
              className={`journey-card anim-fade-up d-${(i + 1) * 100}${j.featured ? ' journey-card--featured' : ''}`}
            >
              {/* Icon + Duration Badge */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '13px',
                    background: j.featured ? `${C.gold}28` : 'rgba(255,255,255,0.1)',
                    border: j.featured ? `1px solid ${C.gold}55` : '1px solid rgba(255,255,255,0.14)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem',
                    flexShrink: 0,
                  }}
                >
                  {j.icon}
                </div>

                <span
                  style={
                    j.featured
                      ? {
                          padding: '0.26rem 0.72rem',
                          borderRadius: '99px',
                          background: `linear-gradient(135deg, ${C.gold}, ${C.goldD})`,
                          color: C.g900,
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          whiteSpace: 'nowrap',
                        }
                      : {
                          padding: '0.26rem 0.72rem',
                          borderRadius: '99px',
                          background: 'rgba(212,175,55,0.14)',
                          color: C.goldL,
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          border: '1px solid rgba(212,175,55,0.28)',
                          whiteSpace: 'nowrap',
                        }
                  }
                >
                  {locale === 'ar' ? j.badge : j.badgeEn}
                </span>
              </div>

              {/* Title + 1-line Scope */}
              <div style={{ flexGrow: 1 }}>
                <h3
                  style={{
                    fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif",
                    fontSize: '1.18rem',
                    fontWeight: 800,
                    color: '#fff',
                    marginBottom: '0.3rem',
                  }}
                >
                  {locale === 'ar' ? j.title : j.titleEn}
                </h3>
                <div style={{ color: C.goldL, fontSize: '0.84rem', fontWeight: 600, lineHeight: 1.5 }}>
                  {locale === 'ar' ? j.scope : j.scopeEn}
                </div>
              </div>

              {/* CTA Button */}
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                <button
                  type="button"
                  onClick={() => onSelectJourney?.(j)}
                  className={j.featured ? 'journey-cta-btn journey-cta-btn--featured' : 'journey-cta-btn'}
                >
                  <span>{locale === 'ar' ? j.cta : j.ctaEn}</span>
                  <span aria-hidden="true">{locale === 'ar' ? '←' : '→'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Reassurance note */}
        <p
          style={{
            textAlign: 'center',
            marginTop: '2rem',
            marginBottom: 0,
            fontSize: '0.86rem',
            color: 'rgba(255,255,255,0.72)',
          }}
        >
          {locale === 'ar'
            ? '🎙️ جميع الرحلات تُقدَّم في حلقات فردية خاصة (1-لـ-1) مع معلمين مجازين من الأزهر الشريف'
            : '🎙️ All journeys are taught in private 1-on-1 live sessions with Al-Azhar certified teachers'}
        </p>
      </div>
    </section>
  );
}
