import { useState } from 'react';
import { C, WHATSAPP_NUMBER } from './shared/tokens';
import IslamicPattern from './shared/IslamicPattern';
import { useT, useLocale } from '../lib/i18n';

export default function Footer() {
  const t = useT();
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const year = new Date().getFullYear();

  const [email, setEmail] = useState('');
  const [subState, setSubState] = useState('idle'); // idle | error | done

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubState('error');
      return;
    }
    setSubState('done');
    setEmail('');
  };

  const FOOTER_LINKS = [
    {
      title: t.platformLinks,
      links: [
        { label: locale === 'ar' ? 'الرئيسية' : 'Home', href: '#home' },
        { label: t.aboutUs, href: '#about' },
        { label: t.curricula, href: '#curricula' },
        { label: t.pricing, href: '#pricing' },
        { label: locale === 'ar' ? 'صمّم خطتك' : 'Custom Plan', href: '#plan-adjuster' },
      ],
    },
    {
      title: t.curriculaLinks,
      links: [
        { label: locale === 'ar' ? 'حفظ للأطفال' : 'Kids Memorization', href: '#curricula' },
        { label: locale === 'ar' ? 'حفظ للكبار' : 'Adult Memorization', href: '#curricula' },
        { label: locale === 'ar' ? 'إجازة القرآن' : 'Quran Ijazah', href: '#curricula' },
        { label: locale === 'ar' ? 'تجويد وتلاوة' : 'Tajweed & Recitation', href: '#curricula' },
      ],
    },
    {
      title: t.supportLinks,
      links: [
        { label: locale === 'ar' ? 'سجّل خطتك' : 'Customize Plan', href: '#plan-adjuster' },
        { label: t.contactUs, href: '#contact' },
        { label: t.joinAsTeacher, href: '#contact' },
      ],
    },
  ];

  const SOCIAL = [
    { name: 'WhatsApp', icon: '💬', color: '#25D366', href: `https://wa.me/${WHATSAPP_NUMBER}` },
    { name: 'Facebook', icon: 'f', color: '#1877F2', href: 'https://www.facebook.com/share/19eKpFLYy5/' },
    { name: 'Instagram', icon: '◉', color: '#E4405F', href: 'https://www.instagram.com/quranmukth114?stkn=MTkzNXU0N3lyMmlkYQ==' },
  ];

  return (
    <footer
      style={{
        background: `linear-gradient(160deg, ${C.g900} 0%, ${C.g850} 60%, #010e09 100%)`,
        color: 'rgba(255,255,255,0.75)',
        direction: dir,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <IslamicPattern opacity={0.04} color="#d4af37" />

      {/* ── Main footer grid ── */}
      <div className="container" style={{ position: 'relative', zIndex: 1, padding: '3.75rem 1.25rem 2.25rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '2fr repeat(3, 1fr)',
            gap: '2.5rem',
            marginBottom: '2.75rem',
          }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div style={{ textAlign: locale === 'ar' ? 'right' : 'left' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1.15rem' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: `linear-gradient(135deg, ${C.gold}, ${C.goldD})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 900,
                    color: C.g900,
                    fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif",
                  }}
                >
                  {locale === 'ar' ? 'م' : 'M'}
                </span>
              </div>
              <span
                style={{
                  fontSize: '1.5rem',
                  fontWeight: 800,
                  color: '#fff',
                  fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif",
                }}
              >
                {t.appName}
              </span>
            </div>

            {locale === 'ar' && (
              <p
                style={{
                  fontFamily: "'Amiri', serif",
                  fontSize: '0.92rem',
                  color: `${C.gold}99`,
                  lineHeight: 2,
                  letterSpacing: '0.02em',
                  marginBottom: '1.1rem',
                }}
              >
                ﴿ وَقُرْآنًا فَرَّقْنَاهُ لِتَقْرَأَهُ
                <br />
                عَلَى النَّاسِ عَلَىٰ مُكْثٍ ﴾
              </p>
            )}

            <p style={{ fontSize: '0.85rem', lineHeight: 1.85, marginBottom: '1.35rem', maxWidth: '300px' }}>
              {t.footerAbout}
            </p>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.55rem', fontSize: '0.83rem' }}>
              <span style={{ color: C.gold, marginTop: '2px' }}>📍</span>
              <span>{t.locationVal}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.55rem', fontSize: '0.83rem' }}>
              <span style={{ color: C.gold }}>📞</span>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                style={{ color: 'inherit', textDecoration: 'none' }}
              >
                +{WHATSAPP_NUMBER}
              </a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.83rem' }}>
              <span style={{ color: C.gold }}>✉️</span>
              <a href="mailto:info@mukth.com" dir="ltr" style={{ color: 'inherit', textDecoration: 'none' }}>
                info@mukth.com
              </a>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.title} style={{ textAlign: locale === 'ar' ? 'right' : 'left' }}>
              <h4
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#fff',
                  marginBottom: '1.1rem',
                  paddingBottom: '0.55rem',
                  borderBottom: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                {col.title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      style={{
                        fontSize: '0.85rem',
                        color: 'rgba(255,255,255,0.68)',
                        textDecoration: 'none',
                        transition: 'color 0.15s',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                      }}
                      onMouseOver={(e) => (e.currentTarget.style.color = C.gold)}
                      onMouseOut={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.68)')}
                    >
                      <span style={{ fontSize: '0.55rem', color: `${C.gold}66` }}>◆</span>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Newsletter strip ── */}
        <form
          onSubmit={handleSubscribe}
          noValidate
          style={{
            background: 'rgba(255,255,255,0.055)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '1.25rem',
            padding: '1.5rem clamp(1.1rem, 3vw, 2rem)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
            marginBottom: '2.25rem',
            backdropFilter: 'blur(6px)',
            direction: dir,
          }}
        >
          <div>
            <h4
              style={{
                fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif",
                fontSize: '1.02rem',
                fontWeight: 800,
                color: '#fff',
                marginBottom: '0.25rem',
              }}
            >
              {t.newsletterTitle}
            </h4>
            <p style={{ fontSize: '0.83rem', color: 'rgba(255,255,255,0.6)', margin: 0 }}>
              {t.newsletterSub}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', flex: '1 1 260px', maxWidth: '420px' }}>
            {subState === 'done' ? (
              <div style={{ color: '#6ee7b7', fontSize: '0.88rem', fontWeight: 700 }}>
                ✅ {locale === 'ar' ? 'تم تسجيل بريدك بنجاح!' : 'Subscribed successfully!'}
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subState === 'error') setSubState('idle');
                    }}
                    placeholder={locale === 'ar' ? 'بريدك الإلكتروني' : 'Your email'}
                    style={{
                      flex: '1 1 180px',
                      minWidth: 0,
                      padding: '0.65rem 0.95rem',
                      borderRadius: '0.7rem',
                      border: `1.5px solid ${subState === 'error' ? '#f87171' : 'rgba(255,255,255,0.2)'}`,
                      background: 'rgba(255,255,255,0.08)',
                      color: '#fff',
                      fontSize: '0.9rem',
                      fontFamily: 'inherit',
                      outline: 'none',
                      direction: dir,
                      textAlign: locale === 'ar' ? 'right' : 'left',
                    }}
                  />
                  <button type="submit" className="btn-gold" style={{ padding: '0.65rem 1.35rem', fontSize: '0.88rem', flexShrink: 0 }}>
                    {t.subscribe}
                  </button>
                </div>
                {subState === 'error' && (
                  <span style={{ color: '#fca5a5', fontSize: '0.76rem' }}>
                    {locale === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Please enter a valid email address'}
                  </span>
                )}
              </>
            )}
          </div>
        </form>

        {/* ── Bottom bar ── */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '1.35rem',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            gap: '1rem',
          }}
        >
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.48)', margin: 0 }}>
            © {year} {t.appName} — {t.copyright} · {t.locationVal}
          </p>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            {SOCIAL.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                title={s.name}
                aria-label={s.name}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.85rem',
                  color: 'rgba(255,255,255,0.75)',
                  fontWeight: 800,
                  textDecoration: 'none',
                  transition: 'all 0.18s ease',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = s.color;
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.borderColor = s.color;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                  e.currentTarget.style.color = 'rgba(255,255,255,0.75)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer responsive grid fix */}
      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 560px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
