import { useState, useEffect } from 'react';
import { C, NAV_LINKS } from './shared/tokens';
import { useT, useLocale, useI18nStore } from '../lib/i18n';
import { NavLink } from 'react-router-dom';
import AzkarBar from './landing/AzkarBar';

export default function Navbar({ onOpenModal }) {
  const t = useT();
  const locale = useLocale();
  const toggleLang = useI18nStore((s) => s.toggle);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', h, { passive: true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  // Lock body scroll and listen for Escape when drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          width: '100%',
          maxWidth: '100vw',
          zIndex: 900,
          direction: dir,
          transition: 'background 0.35s ease, box-shadow 0.35s ease',
          background: scrolled ? 'rgba(2,44,34,0.96)' : 'rgba(2, 44, 34, 0.55)',
          backdropFilter: 'blur(20px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
          boxShadow: scrolled ? `0 1px 0 ${C.gold}1a, 0 4px 32px rgba(0,0,0,0.25)` : 'none',
        }}
      >
        {/* Top Dhikr Bar */}
        <AzkarBar />

        {/* Main bar */}
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            height: scrolled ? '62px' : '72px',
            transition: 'height 0.3s ease',
            minWidth: 0,
          }}
        >
          {/* Logo */}
          <a
            href="#home"
            style={{
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '0.55rem',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: `linear-gradient(135deg, ${C.gold} 0%, ${C.goldD} 100%)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 2px 14px ${C.gold}44`,
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontSize: '1.1rem',
                  color: C.g900,
                  fontWeight: 900,
                  fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif",
                }}
              >
                {locale === 'ar' ? 'م' : 'M'}
              </span>
            </div>
            <span
              style={{
                fontSize: '1.35rem',
                fontWeight: 800,
                color: '#fff',
                fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif",
                letterSpacing: '0.01em',
                whiteSpace: 'nowrap',
              }}
            >
              {t.appName}
            </span>
          </a>

          {/* Desktop links — hidden cleanly on mobile via CSS class */}
          <ul className="navbar-desktop-links">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  style={{
                    padding: '0.45rem 0.8rem',
                    display: 'block',
                    color: 'rgba(255,255,255,0.82)',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    textDecoration: 'none',
                    borderRadius: '0.5rem',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.15s, background 0.15s',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.09)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.82)';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  {locale === 'ar' ? l.label : l.labelEn}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
            <button
              onClick={toggleLang}
              aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
              style={{
                padding: '0.35rem 0.65rem',
                borderRadius: '0.5rem',
                background: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
                flexShrink: 0,
              }}
            >
              {locale === 'ar' ? 'EN' : 'عربي'}
            </button>

            <NavLink
              to="/login"
              className="navbar-desktop-only"
              style={{
                color: '#fff',
                textDecoration: 'none',
                fontSize: '0.88rem',
                fontWeight: 600,
                padding: '0.5rem 0.95rem',
                borderRadius: '0.55rem',
                background: 'rgba(255,255,255,0.07)',
                whiteSpace: 'nowrap',
                transition: 'background 0.15s',
              }}
              onMouseOver={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.14)')}
              onMouseOut={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.07)')}
            >
              {t.login}
            </NavLink>

            <button
              onClick={onOpenModal}
              className="btn-gold navbar-desktop-only"
              style={{
                padding: '0.52rem 1.35rem',
                fontSize: '0.88rem',
                borderRadius: '2rem',
                whiteSpace: 'nowrap',
              }}
            >
              {t.startNow}
            </button>

            {/* Hamburger Button (Mobile) */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={locale === 'ar' ? 'فتح القائمة' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="navbar-mobile-only"
              style={{
                background: 'rgba(255,255,255,0.12)',
                border: '1px solid rgba(255,255,255,0.24)',
                borderRadius: '0.6rem',
                color: '#fff',
                cursor: 'pointer',
                width: '40px',
                height: '40px',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                transition: 'background 0.15s',
                flexShrink: 0,
              }}
            >
              ☰
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile RTL Slide-Over Drawer */}
      {mobileOpen && (
        <div
          dir={dir}
          role="dialog"
          aria-modal="true"
          aria-label={locale === 'ar' ? 'قائمة التنقل' : 'Navigation menu'}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1100,
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          {/* Backdrop */}
          <div
            onClick={() => setMobileOpen(false)}
            className="anim-fade-in"
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(1, 20, 14, 0.72)',
              backdropFilter: 'blur(4px)',
              WebkitBackdropFilter: 'blur(4px)',
            }}
          />

          {/* Drawer Panel */}
          <div
            className="anim-fade-in"
            style={{
              position: 'relative',
              zIndex: 1,
              width: 'min(84vw, 320px)',
              height: '100%',
              background: `linear-gradient(180deg, ${C.g900} 0%, ${C.g850} 100%)`,
              borderInlineEnd: `1px solid ${C.gold}28`,
              boxShadow: '0 0 40px rgba(0,0,0,0.45)',
              display: 'flex',
              flexDirection: 'column',
              padding: '1.25rem 1.25rem 1.75rem',
              overflowY: 'auto',
            }}
          >
            {/* Drawer Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingBottom: '1rem',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                marginBottom: '0.75rem',
              }}
            >
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.55rem' }}
              >
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '9px',
                    background: `linear-gradient(135deg, ${C.gold} 0%, ${C.goldD} 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ fontSize: '1rem', color: C.g900, fontWeight: 900 }}>
                    {locale === 'ar' ? 'م' : 'M'}
                  </span>
                </div>
                <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>
                  {t.appName}
                </span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={locale === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '0.55rem',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.16)',
                  color: '#fff',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                ✕
              </button>
            </div>

            {/* Links */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', flex: 1 }}>
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 0.75rem',
                    color: 'rgba(255,255,255,0.88)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    borderRadius: '0.65rem',
                    transition: 'background 0.15s, color 0.15s',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.07)';
                    e.currentTarget.style.color = C.gold;
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'rgba(255,255,255,0.88)';
                  }}
                >
                  <span>{locale === 'ar' ? l.label : l.labelEn}</span>
                  <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.85rem' }}>
                    {locale === 'ar' ? '←' : '→'}
                  </span>
                </a>
              ))}

              <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)', margin: '0.5rem 0' }} />

              <NavLink
                to="/login"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 0.75rem',
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: '1rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  borderRadius: '0.65rem',
                }}
              >
                <span>{t.login}</span>
                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem' }}>
                  {locale === 'ar' ? '←' : '→'}
                </span>
              </NavLink>

              <button
                type="button"
                onClick={() => {
                  toggleLang();
                  setMobileOpen(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.85rem 0.75rem',
                  color: C.gold,
                  width: '100%',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  borderRadius: '0.65rem',
                }}
              >
                <span>{locale === 'ar' ? 'English (EN)' : 'العربية (AR)'}</span>
                <span style={{ fontSize: '0.9rem' }}>🌐</span>
              </button>
            </div>

            {/* Bottom CTA */}
            <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <button
                type="button"
                className="btn-gold"
                onClick={() => {
                  onOpenModal();
                  setMobileOpen(false);
                }}
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  fontSize: '1rem',
                  borderRadius: '0.85rem',
                  boxShadow: `0 4px 20px ${C.gold}38`,
                }}
              >
                {t.startNow}
              </button>
              <div style={{ textAlign: 'center', marginTop: '1rem', opacity: 0.45, fontSize: '0.75rem', color: '#fff' }}>
                {t.allRightsReserved} © {new Date().getFullYear()}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
