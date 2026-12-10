import { useState, useEffect, useRef } from 'react';
import { C, JOURNEYS, WHATSAPP_NUMBER } from './shared/tokens';
import IslamicPattern from './shared/IslamicPattern';
import { useT, useLocale } from '../lib/i18n';

export default function HeroSection({ onOpenModal, onSelectJourney }) {
  const t = useT();
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  const zahrawaynJourney = JOURNEYS.find((j) => j.id === 'zahrawayn');

  const buildWaLink = (msg) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

  const QUICK_ACTIONS = locale === 'ar'
    ? [
        {
          id: 'zahrawayn',
          icon: '🌟',
          title: 'رحلة الزهراوين',
          subtitle: 'حفظ البقرة وآل عمران • ٣ شهور',
          badge: 'جديد',
          featured: true,
          onClick: () => zahrawaynJourney && onSelectJourney?.(zahrawaynJourney),
        },
        {
          id: 'one-on-one',
          icon: '🎙️',
          title: 'حجز حلقات فردية (1-لـ-1)',
          subtitle: 'حصص فردية خاصة وليست جماعية',
          featured: false,
          isExternal: true,
          href: buildWaLink(
            'السلام عليكم منصة مُكث 🌿\nأرغب في حجز حلقات فردية خاصة (1-لـ-1) مع معلم — وليست حصصاً جماعية.\nأرجو التواصل معي لتحديد المواعيد المناسبة ومعرفة التفاصيل.'
          ),
        },
        {
          id: 'pricing',
          icon: '💎',
          title: 'الباقات والأسعار',
          subtitle: 'استعرض الباقات المناسبة لوقتك',
          featured: false,
          isExternal: false,
          href: '#pricing',
        },
        {
          id: 'kids-noor',
          icon: '🌱',
          title: 'برامج الأطفال ونور البيان',
          subtitle: 'تأسيس قراءة وتحفيظ خاص بالأطفال',
          featured: false,
          isExternal: true,
          href: buildWaLink(
            'السلام عليكم منصة مُكث 🌿\nأرغب في الاستفسار عن برامج الأطفال وتأسيس نور البيان وحفظ القرآن للأطفال.\nأرجو إرسال التفاصيل والمواعيد المتاحة.'
          ),
        },
      ]
    : [
        {
          id: 'zahrawayn',
          icon: '🌟',
          title: 'Al-Zahrawayn Journey',
          subtitle: 'Al-Baqarah & Aal-Imran • 3 Months',
          badge: 'New',
          featured: true,
          onClick: () => zahrawaynJourney && onSelectJourney?.(zahrawaynJourney),
        },
        {
          id: 'one-on-one',
          icon: '🎙️',
          title: 'Private 1-on-1 Sessions',
          subtitle: 'Private individual classes, not groups',
          featured: false,
          isExternal: true,
          href: buildWaLink(
            'Hello Mukth Platform 🌿\nI would like to book private 1-on-1 individual sessions (not group classes).\nPlease contact me with details and available schedules.'
          ),
        },
        {
          id: 'pricing',
          icon: '💎',
          title: 'Plans & Pricing',
          subtitle: 'Explore plans that fit your schedule',
          featured: false,
          isExternal: false,
          href: '#pricing',
        },
        {
          id: 'kids-noor',
          icon: '🌱',
          title: 'Kids & Nour Al-Bayan',
          subtitle: 'Kids reading foundation & Hifz',
          featured: false,
          isExternal: true,
          href: buildWaLink(
            'Hello Mukth Platform 🌿\nI would like to inquire about Kids Quran & Nour Al-Bayan foundation programs.\nPlease send me the details and available schedules.'
          ),
        },
      ];

  const [isPlayingVerse, setIsPlayingVerse] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const a = new Audio('/مكث.mpeg');
    a.onerror = () => {
      if (a.src.indexOf('everydayayah.com') === -1) {
        a.src = 'https://everydayayah.com/data/Alafasy_128kbps/017106.mp3';
      }
    };
    a.onended = () => setIsPlayingVerse(false);
    audioRef.current = a;

    return () => {
      a.pause();
      a.onended = null;
      a.onerror = null;
    };
  }, []);

  const toggleVerseAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlayingVerse) {
      audio.pause();
      setIsPlayingVerse(false);
    } else {
      audio
        .play()
        .then(() => setIsPlayingVerse(true))
        .catch(() => setIsPlayingVerse(false));
    }
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        direction: dir,
        background: `linear-gradient(155deg, ${C.g900} 0%, ${C.g850} 30%, ${C.g800} 65%, ${C.g700} 100%)`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <IslamicPattern opacity={0.075} />

      {/* Radial glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `radial-gradient(ellipse 70% 55% at 50% 38%, ${C.g600}28 0%, transparent 70%)`,
        }}
      />
      {/* Corner gold glow */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: locale === 'ar' ? 0 : 'auto',
          right: locale === 'ar' ? 'auto' : 0,
          width: '420px',
          height: '420px',
          background: `radial-gradient(circle, ${C.gold}12 0%, transparent 65%)`,
          borderRadius: '50%',
          transform: locale === 'ar' ? 'translate(-38%, -38%)' : 'translate(38%, -38%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content grid */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 10,
          padding: 'clamp(7.5rem, 16vh, 9.5rem) 1.25rem 4.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: 'clamp(2rem, 5vw, 4rem)',
          alignItems: 'center',
        }}
      >
        {/* ── Text column ── */}
        <div className="anim-fade-up">
          {/* Verse badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.4rem 1.05rem',
              background: `${C.gold}14`,
              border: `1px solid ${C.gold}38`,
              borderRadius: '2rem',
              marginBottom: '1.25rem',
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: C.gold, flexShrink: 0 }} />
            <span style={{ color: C.gold, fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.05em' }}>
              {t.inspiringVerse}
            </span>
          </div>

          {/* Quranic verse with Audio Button */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.9rem',
              marginBottom: '1.5rem',
              paddingBottom: '1.25rem',
              borderBottom: `1px solid ${C.gold}1e`,
            }}
          >
            <button
              type="button"
              onClick={toggleVerseAudio}
              aria-label={isPlayingVerse ? (locale === 'ar' ? 'إيقاف التلاوة' : 'Pause Recitation') : (locale === 'ar' ? 'استمع للتلاوة' : 'Listen to Recitation')}
              title={isPlayingVerse ? (locale === 'ar' ? 'إيقاف التلاوة' : 'Pause Recitation') : (locale === 'ar' ? 'استمع للتلاوة' : 'Listen to Recitation')}
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '50%',
                background: isPlayingVerse
                  ? `linear-gradient(135deg, ${C.gold}, #997415)`
                  : `linear-gradient(135deg, rgba(212, 175, 55, 0.25), rgba(6, 44, 34, 0.6))`,
                border: `1.5px solid ${C.gold}`,
                color: isPlayingVerse ? C.g900 : C.gold,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem',
                cursor: 'pointer',
                flexShrink: 0,
                boxShadow: isPlayingVerse
                  ? `0 0 22px ${C.gold}77`
                  : '0 4px 12px rgba(0,0,0,0.3)',
                transition: 'all 0.25s ease',
              }}
            >
              {isPlayingVerse ? '⏸' : '🔊'}
            </button>

            <p
              style={{
                fontFamily: "'Amiri', serif",
                fontSize: 'clamp(1.1rem, 2.5vw, 1.38rem)',
                fontWeight: 700,
                color: C.goldL,
                lineHeight: 1.95,
                letterSpacing: '0.03em',
                margin: 0,
              }}
            >
              ﴿ وَقُرْآنًا فَرَّقْنَاهُ لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ ﴾
            </p>
          </div>

          {/* H1 */}
          <h1
            style={{
              fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', 'Tajawal', sans-serif" : "'Inter', sans-serif",
              fontSize: 'clamp(1.9rem, 4.5vw, 3.25rem)',
              fontWeight: 800,
              color: '#fff',
              lineHeight: 1.3,
              margin: '0 0 1.15rem',
              letterSpacing: '-0.01em',
            }}
          >
            {t.heroTitle}
            <br />
            <span style={{ color: C.gold }}>{t.heroSubtitle}</span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)',
              color: 'rgba(255,255,255,0.78)',
              lineHeight: 1.9,
              marginBottom: '2rem',
              maxWidth: '520px',
            }}
          >
            {t.heroDesc}
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.35rem' }}>
            <button
              type="button"
              className="btn-gold"
              onClick={onOpenModal}
              style={{ padding: '0.88rem 2rem', fontSize: '0.98rem', borderRadius: '0.85rem' }}
            >
              {t.heroCTA}
            </button>
            <a
              href="#curricula"
              style={{
                padding: '0.88rem 1.75rem',
                border: '1.5px solid rgba(255,255,255,0.26)',
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(4px)',
                color: 'rgba(255,255,255,0.9)',
                fontWeight: 600,
                fontSize: '0.96rem',
                borderRadius: '0.85rem',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                transition: 'all 0.2s ease',
                fontFamily: 'inherit',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.13)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
              }}
            >
              {t.seeCurricula} ↓
            </a>
          </div>

          {/* 4 Quick-Action Buttons */}
          <div className="hero-quick-grid">
            {QUICK_ACTIONS.map((item) => {
              const inner = (
                <>
                  <span className="hero-quick-icon" aria-hidden="true">{item.icon}</span>
                  <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>
                        {item.title}
                      </span>
                      {item.badge && <span className="hero-quick-badge">{item.badge}</span>}
                    </div>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.4 }}>
                      {item.subtitle}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={item.isExternal ? 'hero-quick-arrow hero-quick-arrow--wa' : 'hero-quick-arrow'}
                  >
                    {item.onClick ? (locale === 'ar' ? '←' : '→') : item.isExternal ? '💬' : '↓'}
                  </span>
                </>
              );

              if (item.onClick) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.onClick}
                    className={item.featured ? 'hero-quick-btn hero-quick-btn--featured' : 'hero-quick-btn'}
                  >
                    {inner}
                  </button>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.isExternal ? '_blank' : undefined}
                  rel={item.isExternal ? 'noopener noreferrer' : undefined}
                  className={item.featured ? 'hero-quick-btn hero-quick-btn--featured' : 'hero-quick-btn'}
                >
                  {inner}
                </a>
              );
            })}
          </div>
        </div>

        {/* ── Photo Showcase Column ── */}
        <div className="anim-fade-up d-200" style={{ position: 'relative' }}>
          {/* Photo Showcase Container */}
          <div
            style={{
              borderRadius: '1.5rem',
              overflow: 'hidden',
              border: `1px solid ${C.gold}38`,
              boxShadow: `0 28px 70px rgba(0,0,0,0.45), inset 0 0 0 1px ${C.gold}22`,
              background: '#021c15',
              aspectRatio: '16 / 10',
              position: 'relative',
              transition: 'transform 0.35s ease',
            }}
          >
            <img
              src="/video-thumbnail.png"
              alt={locale === 'ar' ? 'حلقة تعليمية مباشرة في منصة مُكث' : 'Mukth Interactive Live Session'}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />

            {/* Soft Overlay Gradient */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(2,44,34,0.82) 0%, rgba(0,0,0,0.08) 60%)',
                pointerEvents: 'none',
              }}
            />

            {/* Live Interactive Session Pill */}
            <div
              style={{
                position: 'absolute',
                bottom: '1rem',
                insetInlineStart: '1rem',
                background: 'rgba(6, 44, 34, 0.9)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                borderRadius: '0.75rem',
                padding: '0.45rem 0.85rem',
                color: '#fff',
                fontSize: '0.82rem',
                fontWeight: 700,
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 15px rgba(0,0,0,0.35)',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#10b981',
                  boxShadow: '0 0 10px #10b981',
                  display: 'inline-block',
                  flexShrink: 0,
                }}
              />
              <span>{locale === 'ar' ? 'حلقات مباشرة أونلاين' : 'Live Online Quran Sessions'}</span>
            </div>
          </div>

          {/* Azhar badge — safely positioned inside bounds */}
          <div
            style={{
              marginTop: '0.85rem',
              background: C.offW,
              border: `1px solid ${C.border}`,
              borderRadius: '1rem',
              padding: '0.7rem 1rem',
              boxShadow: '0 8px 28px rgba(0,0,0,0.14)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              direction: dir,
            }}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${C.g800}, ${C.g700})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.05rem',
                flexShrink: 0,
              }}
            >
              🎓
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: C.g800 }}>{t.azharCertified}</div>
              <div style={{ fontSize: '0.72rem', color: C.muted }}>{t.azharDesc}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Fade to off-white */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '96px',
          pointerEvents: 'none',
          background: `linear-gradient(to bottom, transparent 0%, ${C.offW} 100%)`,
        }}
      />
    </section>
  );
}
