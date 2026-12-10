/**
 * @component JourneyModal
 * @description Special Quran Memorization Journey details & quick enrollment modal:
 *   - Displays journey description and features inside the modal (keeping landing cards decluttered)
 *   - Collects Name, WhatsApp Phone, and Preferred Time of Day
 *   - Opens WhatsApp synchronously on submit, plus offers a direct quick-inquiry WhatsApp link
 */
import { useState, useEffect } from 'react';
import { C, WHATSAPP_NUMBER } from './tokens';
import { useLocale } from '../../lib/i18n';

const TIME_SLOTS = [
  { id: 'morning', ar: 'صباحاً', en: 'Morning', icon: '🌅' },
  { id: 'afternoon', ar: 'ظهراً / عصراً', en: 'Afternoon', icon: '☀️' },
  { id: 'evening', ar: 'مساءً', en: 'Evening', icon: '🌙' },
];

export default function JourneyModal({ journey, onClose }) {
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const isOpen = Boolean(journey);

  const [step, setStep] = useState('form'); // 'form' | 'success'
  const [errorMsg, setErrorMsg] = useState('');
  const [waUrl, setWaUrl] = useState('');
  const [info, setInfo] = useState({
    name: '',
    phone: '',
    timeSlot: 'evening',
  });

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (journey?.id) {
      setStep('form');
      setErrorMsg('');
      setWaUrl('');
    }
  }, [journey?.id]);

  if (!journey) return null;

  const title = locale === 'ar' ? journey.title : journey.titleEn;
  const duration = locale === 'ar' ? journey.duration : journey.durationEn;
  const scope = locale === 'ar' ? journey.scope : journey.scopeEn;
  const desc = locale === 'ar' ? journey.desc : journey.descEn;
  const features = locale === 'ar' ? journey.features : journey.featuresEn;
  const selectedTime = TIME_SLOTS.find((t) => t.id === info.timeSlot) || TIME_SLOTS[2];
  const directWaUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    locale === 'ar' ? journey.waMsgAr : journey.waMsgEn
  )}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!info.name.trim()) {
      setErrorMsg(locale === 'ar' ? 'يرجى إدخال الاسم الكامل' : 'Please enter your full name');
      return;
    }
    if (!info.phone.trim() || info.phone.replace(/\D/g, '').length < 8) {
      setErrorMsg(locale === 'ar' ? 'يرجى إدخال رقم واتساب صحيح' : 'Please enter a valid WhatsApp number');
      return;
    }

    setErrorMsg('');
    const msg =
      locale === 'ar'
        ? `السلام عليكم منصة مُكث 🌿
أرغب في الاشتراك في «${journey.title}» (${journey.duration} — ${journey.scope}):

👤 الاسم: ${info.name.trim()}
📱 رقم الهاتف: ${info.phone.trim()}
🕒 الفترة المفضلة: ${selectedTime.ar}

أرجو إرسال التفاصيل والمواعيد المناسبة للبدء، جزاكم الله خيراً.`
        : `Hello Mukth Platform 🌿
I would like to join "${journey.titleEn}" (${journey.durationEn} — ${journey.scopeEn}):

Name: ${info.name.trim()}
Phone: ${info.phone.trim()}
Preferred Time: ${selectedTime.en}

Please send me the details and available schedules to get started.`;

    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    setWaUrl(link);
    setStep('success');

    const opened = window.open(link, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = link;
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.72rem 0.95rem',
    borderRadius: '0.65rem',
    border: `1.5px solid ${C.border}`,
    background: '#f8faf9',
    color: C.dark,
    fontSize: '0.92rem',
    outline: 'none',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    textAlign: locale === 'ar' ? 'right' : 'left',
    direction: dir,
  };

  const labelStyle = {
    display: 'block',
    fontSize: '0.84rem',
    fontWeight: 700,
    color: C.g800,
    marginBottom: '0.35rem',
    textAlign: locale === 'ar' ? 'right' : 'left',
  };

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'rgba(1,26,18,0.86)',
        backdropFilter: 'blur(12px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        direction: dir,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        style={{
          background: '#fff',
          borderRadius: '1.5rem',
          padding: 'clamp(1.35rem, 4vw, 2.15rem)',
          width: '100%',
          maxWidth: '520px',
          maxHeight: '92vh',
          overflowY: 'auto',
          boxShadow: `0 28px 80px rgba(1,26,18,0.5), 0 0 0 1px ${C.gold}28`,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', gap: '0.75rem' }}>
          <div>
            <p style={{ fontSize: '0.75rem', color: C.goldD, fontWeight: 800, marginBottom: '0.25rem' }}>
              {journey.icon} {locale === 'ar' ? `رحلة حفظ مخصصة • ${duration}` : `SPECIAL JOURNEY • ${duration}`}
            </p>
            <h2
              style={{
                fontSize: '1.3rem',
                fontWeight: 800,
                color: C.g800,
                margin: '0 0 0.2rem',
                fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif",
              }}
            >
              {title}
            </h2>
            <p style={{ fontSize: '0.84rem', color: C.muted, fontWeight: 600, margin: 0 }}>
              {scope}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={locale === 'ar' ? 'إغلاق' : 'Close'}
            style={{
              background: 'rgba(0,0,0,0.06)',
              border: 'none',
              cursor: 'pointer',
              width: '34px',
              height: '34px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem',
              color: C.muted,
              flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* Error banner */}
        {errorMsg && (
          <div
            style={{
              background: '#fef2f2',
              border: '1px solid #fca5a5',
              color: '#dc2626',
              padding: '0.7rem 0.95rem',
              borderRadius: '0.65rem',
              marginBottom: '1rem',
              fontSize: '0.84rem',
              fontWeight: 600,
            }}
          >
            ⚠️ {errorMsg}
          </div>
        )}

        {step === 'success' ? (
          <div style={{ textAlign: 'center', padding: '0.75rem 0' }}>
            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${C.gold}, ${C.goldD})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                fontSize: '1.9rem',
              }}
            >
              ✅
            </div>
            <p style={{ color: C.dark, fontSize: '0.92rem', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              {locale === 'ar'
                ? `تم تجهيز طلب الاشتراك في «${title}» (${selectedTime.ar}). أرسل الرسالة على واتساب لتأكيد التفاصيل والمواعيد.`
                : `Your enrollment request for "${title}" (${selectedTime.en}) is ready. Send the WhatsApp message to confirm details and schedule.`}
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                width: '100%',
                padding: '0.9rem 1.5rem',
                borderRadius: '0.8rem',
                background: '#25D366',
                color: '#fff',
                fontWeight: 800,
                fontSize: '0.96rem',
                textDecoration: 'none',
                marginBottom: '0.75rem',
                boxSizing: 'border-box',
              }}
            >
              💬 {locale === 'ar' ? 'فتح واتساب وإرسال الطلب' : 'Open WhatsApp & Send Request'}
            </a>
            <button
              type="button"
              onClick={onClose}
              style={{
                background: 'transparent',
                border: 'none',
                color: C.muted,
                cursor: 'pointer',
                fontSize: '0.86rem',
                fontFamily: 'inherit',
                padding: '0.35rem 1rem',
              }}
            >
              {locale === 'ar' ? 'إغلاق' : 'Close'}
            </button>
          </div>
        ) : (
          <>
            {/* Details & Features Box */}
            <div
              style={{
                background: '#f4faf7',
                border: `1px solid ${C.border}`,
                borderRadius: '0.9rem',
                padding: '0.95rem 1.05rem',
                marginBottom: '1rem',
              }}
            >
              <p style={{ fontSize: '0.86rem', color: C.dark, lineHeight: 1.75, margin: '0 0 0.75rem' }}>
                {desc}
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '0.45rem 0.75rem',
                }}
              >
                {features.map((feat) => (
                  <div
                    key={feat}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: C.g800,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: '17px',
                        height: '17px',
                        borderRadius: '50%',
                        background: C.g100,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={C.g800}
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Enrollment Form */}
            <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div>
                <label style={labelStyle}>{locale === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}</label>
                <input
                  style={inputStyle}
                  type="text"
                  placeholder={locale === 'ar' ? 'مثال: محمد أحمد' : 'e.g. Mohamed Ahmed'}
                  value={info.name}
                  onChange={(e) => setInfo((f) => ({ ...f, name: e.target.value }))}
                />
              </div>

              <div>
                <label style={labelStyle}>{locale === 'ar' ? 'رقم الهاتف (واتساب) *' : 'WhatsApp Phone *'}</label>
                <input
                  style={{ ...inputStyle, direction: 'ltr', textAlign: locale === 'ar' ? 'right' : 'left' }}
                  type="tel"
                  placeholder="+20 1XX XXX XXXX"
                  value={info.phone}
                  onChange={(e) => setInfo((f) => ({ ...f, phone: e.target.value }))}
                />
              </div>

              <div>
                <label style={labelStyle}>{locale === 'ar' ? 'الفترة المفضلة' : 'Preferred Time'}</label>
                <div style={{ display: 'flex', gap: '0.45rem' }}>
                  {TIME_SLOTS.map((slot) => {
                    const active = info.timeSlot === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setInfo((f) => ({ ...f, timeSlot: slot.id }))}
                        style={{
                          flex: 1,
                          padding: '0.55rem 0.3rem',
                          borderRadius: '0.65rem',
                          border: `1.5px solid ${active ? C.g700 : C.border}`,
                          background: active ? `${C.g700}14` : '#f8faf9',
                          color: active ? C.g800 : C.muted,
                          fontWeight: 700,
                          fontSize: '0.78rem',
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                        }}
                      >
                        {slot.icon} {locale === 'ar' ? slot.ar : slot.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                style={{
                  padding: '0.9rem',
                  borderRadius: '0.85rem',
                  background: '#25D366',
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: '0.96rem',
                  border: 'none',
                  cursor: 'pointer',
                  width: '100%',
                  fontFamily: 'inherit',
                  marginTop: '0.15rem',
                  boxShadow: '0 6px 20px rgba(37,211,102,0.32)',
                }}
              >
                💬 {locale === 'ar' ? 'تأكيد الاشتراك عبر واتساب' : 'Confirm Enrollment via WhatsApp'}
              </button>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  textAlign: 'center',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: C.g700,
                  textDecoration: 'none',
                }}
              >
                {locale === 'ar'
                  ? 'أو تواصل مباشرة على واتساب للاستفسار السريع ↗'
                  : 'Or message directly on WhatsApp for quick inquiry ↗'}
              </a>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
