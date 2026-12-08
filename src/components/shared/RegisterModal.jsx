/**
 * @component RegisterModal
 * @description Direct Free Trial Session booking modal:
 *   - Collects Name, Phone, Curriculum, Preferred Trial Date (today + 2 to + 7 days), and Time of Day
 *   - Sends directly to WhatsApp synchronously (no monthly plan or forced account creation)
 */
import { useState, useEffect, useMemo } from 'react';
import { C, WHATSAPP_NUMBER } from './tokens';
import { useLocale } from '../../lib/i18n';

const CURRICULA_AR = ['حفظ القرآن للأطفال', 'حفظ القرآن للكبار', 'إجازة القرآن الكريم', 'تجويد وتلاوة'];
const CURRICULA_EN = ['Quran for Kids', 'Quran for Adults', 'Quran Ijazah', 'Tajweed & Recitation'];

const TIME_SLOTS = [
  { id: 'morning', ar: 'صباحاً', en: 'Morning', icon: '🌅' },
  { id: 'afternoon', ar: 'ظهراً / عصراً', en: 'Afternoon', icon: '☀️' },
  { id: 'evening', ar: 'مساءً', en: 'Evening', icon: '🌙' },
];

function getUpcomingTrialDates(locale) {
  const dates = [];
  const today = new Date();
  const localeCode = locale === 'ar' ? 'ar-EG' : 'en-US';

  // Start from today + 2 days up to today + 7 days (e.g., if today is 8 -> 10 to 15)
  for (let offset = 2; offset <= 7; offset++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
    const weekday = d.toLocaleDateString(localeCode, { weekday: 'short' });
    const dayNum = d.getDate();
    const monthName = d.toLocaleDateString(localeCode, { month: 'short' });
    const fullLabel = d.toLocaleDateString(localeCode, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    const key = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    dates.push({ key, weekday, dayNum, monthName, fullLabel });
  }
  return dates;
}

export default function RegisterModal({ isOpen, onClose }) {
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  const trialDates = useMemo(() => getUpcomingTrialDates(locale), [locale, isOpen]);
  const CURRICULA = locale === 'ar' ? CURRICULA_AR : CURRICULA_EN;

  const [step, setStep] = useState('form'); // 'form' | 'success'
  const [errorMsg, setErrorMsg] = useState('');
  const [waUrl, setWaUrl] = useState('');

  const [info, setInfo] = useState({
    name: '',
    phone: '',
    curriculum: CURRICULA[0],
    dateKey: trialDates[0]?.key || '',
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
    if (isOpen) {
      setStep('form');
      setErrorMsg('');
      setWaUrl('');
      setInfo((prev) => ({
        ...prev,
        curriculum: locale === 'ar' ? CURRICULA_AR[0] : CURRICULA_EN[0],
        dateKey: trialDates[0]?.key || '',
      }));
    }
  }, [isOpen, locale, trialDates]);

  if (!isOpen) return null;

  const selectedDate = trialDates.find((d) => d.key === info.dateKey) || trialDates[0];
  const selectedTime = TIME_SLOTS.find((t) => t.id === info.timeSlot) || TIME_SLOTS[2];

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
أرغب في حجز الحصة التجريبية المجانية:

👤 الاسم: ${info.name.trim()}
📱 رقم الهاتف: ${info.phone.trim()}
📖 المنهج: ${info.curriculum}
📅 اليوم المناسب: ${selectedDate?.fullLabel || ''}
🕒 الفترة المفضلة: ${selectedTime.ar}

أرجو تأكيد موعد الحصة التجريبية، جزاكم الله خيراً.`
        : `Hello Mukth 🌿
I would like to book a Free Trial Session:

Name: ${info.name.trim()}
Phone: ${info.phone.trim()}
Curriculum: ${info.curriculum}
Preferred Day: ${selectedDate?.fullLabel || ''}
Preferred Time: ${selectedTime.en}

Please confirm the trial session appointment.`;

    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    setWaUrl(link);
    setStep('success');

    // Open synchronously inside click gesture so mobile & desktop browsers never block it
    const opened = window.open(link, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = link;
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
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
        style={{
          background: '#fff',
          borderRadius: '1.5rem',
          padding: 'clamp(1.35rem, 4vw, 2.25rem)',
          width: '100%',
          maxWidth: '500px',
          maxHeight: '92vh',
          overflowY: 'auto',
          boxShadow: `0 28px 80px rgba(1,26,18,0.5), 0 0 0 1px ${C.gold}28`,
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', gap: '0.75rem' }}>
          <div>
            <p style={{ fontSize: '0.74rem', color: C.goldD, fontWeight: 800, marginBottom: '0.25rem' }}>
              🌿 {locale === 'ar' ? 'حصة تجريبية مجانية — منصة مُكث' : 'FREE TRIAL SESSION — MUKTH'}
            </p>
            <h2
              style={{
                fontSize: '1.3rem',
                fontWeight: 800,
                color: C.g800,
                margin: 0,
                fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif",
              }}
            >
              {step === 'success'
                ? locale === 'ar'
                  ? 'تم تجهيز حجز حصتك التجريبية!'
                  : 'Your Free Trial Request is Ready!'
                : locale === 'ar'
                  ? 'احجز حصتك التجريبية المجانية'
                  : 'Book Your Free Trial Session'}
            </h2>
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
                ? `تم تجهيز بيانات حصتك التجريبية ليوم ${selectedDate?.fullLabel} (${selectedTime.ar}). أرسل الرسالة على واتساب لتأكيد الموعد.`
                : `Your free trial details for ${selectedDate?.fullLabel} (${selectedTime.en}) are ready. Send the WhatsApp message to confirm.`}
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
              💬 {locale === 'ar' ? 'فتح واتساب وإرسال الموعد' : 'Open WhatsApp & Send Request'}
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
          <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
            {/* Name */}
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

            {/* Phone */}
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

            {/* Curriculum */}
            <div>
              <label style={labelStyle}>{locale === 'ar' ? 'المنهج المطلوب' : 'Curriculum'}</label>
              <select
                style={{ ...inputStyle, cursor: 'pointer' }}
                value={info.curriculum}
                onChange={(e) => setInfo((f) => ({ ...f, curriculum: e.target.value }))}
              >
                {CURRICULA.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Dynamic Trial Date Picker (today + 2 to today + 7) */}
            <div>
              <label style={labelStyle}>
                {locale === 'ar' ? 'اختر اليوم المناسب للحصة التجريبية' : 'Choose Your Preferred Trial Day'}
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.45rem' }}>
                {trialDates.map((d) => {
                  const active = info.dateKey === d.key;
                  return (
                    <button
                      key={d.key}
                      type="button"
                      onClick={() => setInfo((f) => ({ ...f, dateKey: d.key }))}
                      style={{
                        padding: '0.55rem 0.35rem',
                        borderRadius: '0.7rem',
                        border: `1.5px solid ${active ? C.g700 : C.border}`,
                        background: active ? `${C.g700}14` : '#f8faf9',
                        color: active ? C.g800 : C.dark,
                        cursor: 'pointer',
                        fontFamily: 'inherit',
                        textAlign: 'center',
                        transition: 'all 0.15s',
                      }}
                    >
                      <div style={{ fontSize: '0.72rem', color: active ? C.g700 : C.muted, fontWeight: 600 }}>
                        {d.weekday}
                      </div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 800, lineHeight: 1.3 }}>
                        {d.dayNum} {d.monthName}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time of day */}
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

            {/* Submit */}
            <button
              type="submit"
              style={{
                padding: '0.92rem',
                borderRadius: '0.85rem',
                background: '#25D366',
                color: '#fff',
                fontWeight: 800,
                fontSize: '0.98rem',
                border: 'none',
                cursor: 'pointer',
                width: '100%',
                fontFamily: 'inherit',
                marginTop: '0.25rem',
                boxShadow: '0 6px 20px rgba(37,211,102,0.32)',
              }}
            >
              💬 {locale === 'ar' ? 'إرسال موعد الحصة التجريبية عبر واتساب' : 'Book Free Trial via WhatsApp'}
            </button>

            <p style={{ textAlign: 'center', fontSize: '0.75rem', color: C.muted, margin: 0 }}>
              {locale === 'ar'
                ? 'الحصة التجريبية مجانية بالكامل وبدون أي التزام مسبق.'
                : 'The trial session is completely free with no upfront commitment.'}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
