import { useState } from 'react';
import { C, TEACHERS, WHATSAPP_NUMBER } from './shared/tokens';
import { useLocale } from '../lib/i18n';
import { useBookingStore } from '../stores/bookingStore';
import { useNotificationStore } from '../stores/notificationStore';

const PRESET_SESSIONS = [4, 6, 8, 10];

const buildFullWhatsAppMessage = ({ name, phone, sessions, mins, teacherName, curriculum }) => {
  const ref = `#MKT-${Math.floor(1000 + Math.random() * 9000)}`;
  return (
`السلام عليكم منصة مُكث 🌿
أود التسجيل وتأكيد خطة الحفظ:

👤 الاسم: ${name}
📱 الهاتف: ${phone}
📖 المنهج: ${curriculum}
🔢 عدد الحصص شهرياً: ${sessions} حصة
⏱️ مدة الحصة: ${mins} دقيقة
🎓 المعلم: ${teacherName}
🔖 رقم المرجع: ${ref}

أرجو التواصل معي لتنسيق المواعيد ومعرفة السعر المناسب.`
  );
};

const CURRICULA_OPTIONS = [
  { id: 'hifz', label: 'حفظ القرآن الكريم', labelEn: 'Quran Memorization', icon: '📖' },
  { id: 'tajweed', label: 'تجويد وتلاوة', labelEn: 'Tajweed & Recitation', icon: '🎵' },
  { id: 'ijazah', label: 'إجازة القرآن', labelEn: 'Quran Ijazah', icon: '🎓' },
  { id: 'kids', label: 'حفظ للأطفال', labelEn: 'Kids Memorization', icon: '🌱' },
];

export default function PlanAdjuster() {
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  const [sessions, setSessions] = useState(8);
  const [mins, setMins] = useState(30);
  const [teacher, setTeacher] = useState('any');
  const [curriculum, setCurriculum] = useState(CURRICULA_OPTIONS[0].id);
  const [contact, setContact] = useState({ name: '', phone: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | success
  const [lastWaUrl, setLastWaUrl] = useState('');

  const createBooking = useBookingStore((s) => s.createBooking);
  const notify = useNotificationStore();

  const selectedTeacher = TEACHERS.find((tea) => String(tea.id) === String(teacher));
  const selectedCurriculum = CURRICULA_OPTIONS.find((c) => c.id === curriculum);
  const teacherDisplayName = selectedTeacher
    ? (locale === 'ar' ? selectedTeacher.name : selectedTeacher.nameEn)
    : (locale === 'ar' ? 'أي معلم متاح (توصية المنصة)' : 'Any Available Teacher');

  const updateSessions = (val) => {
    const num = Math.max(1, Math.min(20, Number(val) || 1));
    setSessions(num);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!contact.name.trim()) {
      errs.name = locale === 'ar' ? 'يرجى إدخال الاسم' : 'Please enter your name';
    }
    if (!contact.phone.trim() || contact.phone.replace(/\D/g, '').length < 8) {
      errs.phone = locale === 'ar' ? 'يرجى إدخال رقم واتساب صحيح' : 'Please enter a valid WhatsApp number';
    }
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }
    setFieldErrors({});

    const studentName = contact.name.trim();
    const phone = contact.phone.trim();
    const curriculumLabel = locale === 'ar' ? selectedCurriculum?.label : selectedCurriculum?.labelEn;
    const waMsg = buildFullWhatsAppMessage({
      name: studentName,
      phone,
      sessions,
      mins,
      teacherName: teacherDisplayName,
      curriculum: curriculumLabel || curriculum,
    });
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`;
    setLastWaUrl(waUrl);

    // Open WhatsApp synchronously inside the user click gesture (prevents popup blocking on mobile & desktop)
    const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = waUrl;
    }

    // Save booking in background without blocking or hanging the UI
    createBooking({
      studentName,
      phone,
      curriculum: curriculumLabel || curriculum,
      teacherName: selectedTeacher?.name || 'توصية المنصة',
      plan: {
        sessions,
        durationMins: mins,
        label: `${sessions} حصص شهرياً (${mins} دقيقة)`,
      },
    }).catch(() => {});

    notify.success(
      locale === 'ar' ? 'جاري فتح واتساب' : 'Opening WhatsApp',
      locale === 'ar' ? 'تم تجهيز رسالة خطتك بنجاح' : 'Your plan message is ready'
    );

    setStatus('success');
    setContact({ name: '', phone: '' });
  };

  return (
    <section
      id="plan-adjuster"
      className="section-pad"
      style={{
        background: `linear-gradient(135deg, ${C.g900} 0%, ${C.g850} 100%)`,
        direction: dir,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative glow */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          insetInlineStart: '-5%',
          width: '360px',
          height: '360px',
          background: `radial-gradient(circle, ${C.gold}14 0%, transparent 70%)`,
          borderRadius: '50%',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
          <span className="section-label" style={{ color: C.gold, background: `${C.gold}14`, borderColor: `${C.gold}30` }}>
            ✦ {locale === 'ar' ? 'صمّم خطتك' : 'Customize Your Plan'}
          </span>
          <h2 className="section-title" style={{ color: '#fff' }}>
            {locale === 'ar' ? 'اختر عدد الحصص المناسب لك' : 'Choose Your Ideal Session Count'}
          </h2>
          <p className="section-sub" style={{ color: 'rgba(255,255,255,0.72)', margin: '0 auto' }}>
            {locale === 'ar'
              ? 'اختر من الباقات الجاهزة (٤، ٦، ٨، ١٠) أو حدّد أي عدد حصص يناسبك شهرياً وأرسلها مباشرة عبر واتساب.'
              : 'Pick from 4, 6, 8, or 10 monthly sessions — or set any custom count — and send directly via WhatsApp.'}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          style={{
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '1.75rem',
            padding: 'clamp(1.25rem, 4vw, 2.5rem)',
            maxWidth: '940px',
            margin: '0 auto',
            boxShadow: '0 20px 50px rgba(0,0,0,0.28)',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '2rem',
            }}
          >
            {/* ── Column 1: Plan settings ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Curriculum selector */}
              <div>
                <label style={{ color: '#fff', fontWeight: 700, fontSize: '0.92rem', display: 'block', marginBottom: '0.65rem' }}>
                  {locale === 'ar' ? '1. اختر المنهج' : '1. Choose Curriculum'}
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  {CURRICULA_OPTIONS.map((c) => {
                    const active = curriculum === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setCurriculum(c.id)}
                        style={{
                          padding: '0.7rem 0.5rem',
                          borderRadius: '0.75rem',
                          background: active ? C.gold : 'rgba(255,255,255,0.06)',
                          color: active ? C.g900 : 'rgba(255,255,255,0.85)',
                          border: `1px solid ${active ? C.gold : 'rgba(255,255,255,0.12)'}`,
                          fontWeight: 700,
                          fontSize: '0.82rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          justifyContent: 'center',
                          fontFamily: 'inherit',
                        }}
                      >
                        <span>{c.icon}</span>
                        <span>{locale === 'ar' ? c.label : c.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Monthly sessions: 4, 6, 8, 10 + custom stepper/input */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem', gap: '0.5rem' }}>
                  <label style={{ color: '#fff', fontWeight: 700, fontSize: '0.92rem' }}>
                    {locale === 'ar' ? '2. عدد الحصص شهرياً' : '2. Sessions per month'}
                  </label>
                  <span
                    style={{
                      background: C.gold,
                      color: C.g900,
                      padding: '0.15rem 0.7rem',
                      borderRadius: '2rem',
                      fontSize: '0.8rem',
                      fontWeight: 800,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {sessions} {locale === 'ar' ? 'حصة/شهر' : 'sessions/mo'}
                  </span>
                </div>

                {/* Preset quick buttons: 4, 6, 8, 10 */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.45rem', marginBottom: '0.65rem' }}>
                  {PRESET_SESSIONS.map((count) => {
                    const active = sessions === count;
                    return (
                      <button
                        key={count}
                        type="button"
                        onClick={() => setSessions(count)}
                        style={{
                          padding: '0.7rem 0.25rem',
                          borderRadius: '0.7rem',
                          background: active ? C.gold : 'rgba(255,255,255,0.06)',
                          color: active ? C.g900 : '#fff',
                          border: `1px solid ${active ? C.gold : 'rgba(255,255,255,0.12)'}`,
                          fontWeight: 800,
                          fontSize: '0.98rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          fontFamily: 'inherit',
                        }}
                      >
                        {count}
                      </button>
                    );
                  })}
                </div>

                {/* Custom session count control (e.g. 5, 7, 9...) */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.65rem',
                    padding: '0.55rem 0.75rem',
                    borderRadius: '0.75rem',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.12)',
                  }}
                >
                  <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.75)', fontWeight: 600 }}>
                    {locale === 'ar' ? 'أو اختر عدداً مخصصاً:' : 'Or custom count:'}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <button
                      type="button"
                      onClick={() => updateSessions(sessions - 1)}
                      aria-label={locale === 'ar' ? 'إنقاص حصة' : 'Decrease sessions'}
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '0.5rem',
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(255,255,255,0.18)',
                        color: '#fff',
                        fontSize: '1.1rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={sessions}
                      onChange={(e) => updateSessions(e.target.value)}
                      aria-label={locale === 'ar' ? 'عدد الحصص الشهري' : 'Monthly sessions'}
                      style={{
                        width: '54px',
                        padding: '0.3rem',
                        borderRadius: '0.5rem',
                        background: 'rgba(255,255,255,0.08)',
                        border: `1px solid ${C.gold}55`,
                        color: '#fff',
                        fontSize: '0.95rem',
                        fontWeight: 800,
                        textAlign: 'center',
                        fontFamily: 'inherit',
                        outline: 'none',
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => updateSessions(sessions + 1)}
                      aria-label={locale === 'ar' ? 'زيادة حصة' : 'Increase sessions'}
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '0.5rem',
                        background: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(255,255,255,0.18)',
                        color: '#fff',
                        fontSize: '1.1rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Session duration */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                  <label style={{ color: '#fff', fontWeight: 700, fontSize: '0.92rem' }}>
                    {locale === 'ar' ? '3. مدة الحصة' : '3. Session duration'}
                  </label>
                  <span style={{ color: C.gold, fontWeight: 800, fontSize: '0.9rem' }}>
                    {mins} {locale === 'ar' ? 'دقيقة' : 'min'}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {[30, 45, 60].map((m) => {
                    const active = mins === m;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMins(m)}
                        style={{
                          flex: 1,
                          padding: '0.65rem',
                          borderRadius: '0.7rem',
                          background: active ? C.gold : 'rgba(255,255,255,0.06)',
                          color: active ? C.g900 : '#fff',
                          border: `1px solid ${active ? C.gold : 'rgba(255,255,255,0.12)'}`,
                          fontWeight: 700,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          fontFamily: 'inherit',
                        }}
                      >
                        {m} {locale === 'ar' ? 'دقيقة' : 'min'}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred teacher — Recommended + 4 teachers only */}
              <div>
                <label
                  htmlFor="plan-teacher-select"
                  style={{ color: '#fff', fontWeight: 700, fontSize: '0.92rem', display: 'block', marginBottom: '0.65rem' }}
                >
                  {locale === 'ar' ? '4. المعلم المفضل (اختياري)' : '4. Preferred Teacher (Optional)'}
                </label>
                <select
                  id="plan-teacher-select"
                  value={teacher}
                  onChange={(e) => setTeacher(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.8rem 1rem',
                    borderRadius: '0.75rem',
                    background: '#052b21',
                    border: '1px solid rgba(255,255,255,0.18)',
                    color: '#fff',
                    fontSize: '0.9rem',
                    fontFamily: 'inherit',
                    outline: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <option value="any">
                    {locale === 'ar' ? 'أي معلم متاح (توصية المنصة)' : 'Any available teacher (Recommended)'}
                  </option>
                  {TEACHERS.map((tea) => (
                    <option key={tea.id} value={tea.id}>
                      {locale === 'ar' ? tea.name : tea.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* ── Column 2: Summary + Contact + CTA ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', justifyContent: 'space-between' }}>
              {/* Summary box */}
              <div
                style={{
                  background: 'rgba(212, 175, 55, 0.08)',
                  border: `1px solid ${C.gold}35`,
                  borderRadius: '1rem',
                  padding: '1.2rem',
                }}
              >
                <div style={{ color: C.gold, fontSize: '0.78rem', fontWeight: 800, marginBottom: '0.6rem' }}>
                  📋 {locale === 'ar' ? 'ملخص خطتك المختارة' : 'Your Selected Plan'}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.88rem', lineHeight: 1.9 }}>
                  <div>📖 {locale === 'ar' ? selectedCurriculum?.label : selectedCurriculum?.labelEn}</div>
                  <div>
                    🔢 {sessions} {locale === 'ar' ? 'حصة شهرياً' : 'sessions/month'}
                  </div>
                  <div>
                    ⏱️ {mins} {locale === 'ar' ? 'دقيقة للحصة' : 'min/session'}
                  </div>
                  <div>🎓 {teacherDisplayName}</div>
                </div>
              </div>

              {/* Contact inputs */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.85)', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    {locale === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                  </label>
                  <input
                    placeholder={locale === 'ar' ? 'مثال: محمد أحمد' : 'e.g. Mohamed Ahmed'}
                    value={contact.name}
                    onChange={(e) => {
                      setContact((c) => ({ ...c, name: e.target.value }));
                      if (fieldErrors.name) setFieldErrors((fe) => ({ ...fe, name: '' }));
                    }}
                    style={{
                      width: '100%',
                      padding: '0.82rem 1rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(255,255,255,0.07)',
                      border: `1px solid ${fieldErrors.name ? '#f87171' : 'rgba(255,255,255,0.18)'}`,
                      color: '#fff',
                      outline: 'none',
                      fontFamily: 'inherit',
                      fontSize: '0.92rem',
                      boxSizing: 'border-box',
                    }}
                  />
                  {fieldErrors.name && (
                    <span style={{ display: 'block', color: '#fca5a5', fontSize: '0.78rem', marginTop: '0.3rem' }}>
                      {fieldErrors.name}
                    </span>
                  )}
                </div>

                <div>
                  <label style={{ display: 'block', color: 'rgba(255,255,255,0.85)', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                    {locale === 'ar' ? 'رقم الهاتف (واتساب) *' : 'Phone (WhatsApp) *'}
                  </label>
                  <input
                    placeholder="+20 1XX XXX XXXX"
                    value={contact.phone}
                    onChange={(e) => {
                      setContact((c) => ({ ...c, phone: e.target.value }));
                      if (fieldErrors.phone) setFieldErrors((fe) => ({ ...fe, phone: '' }));
                    }}
                    type="tel"
                    dir="ltr"
                    style={{
                      width: '100%',
                      padding: '0.82rem 1rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(255,255,255,0.07)',
                      border: `1px solid ${fieldErrors.phone ? '#f87171' : 'rgba(255,255,255,0.18)'}`,
                      color: '#fff',
                      outline: 'none',
                      fontFamily: 'inherit',
                      fontSize: '0.92rem',
                      textAlign: locale === 'ar' ? 'right' : 'left',
                      boxSizing: 'border-box',
                    }}
                  />
                  {fieldErrors.phone && (
                    <span style={{ display: 'block', color: '#fca5a5', fontSize: '0.78rem', marginTop: '0.3rem' }}>
                      {fieldErrors.phone}
                    </span>
                  )}
                </div>
              </div>

              {/* Submit CTA */}
              <div>
                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '0.95rem 1.5rem',
                    background:
                      status === 'success'
                        ? 'linear-gradient(135deg, #25D366, #1da851)'
                        : `linear-gradient(135deg, ${C.gold}, ${C.goldD})`,
                    color: status === 'success' ? '#fff' : C.g900,
                    border: 'none',
                    borderRadius: '0.85rem',
                    cursor: 'pointer',
                    fontWeight: 800,
                    fontSize: '0.98rem',
                    fontFamily: 'inherit',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    boxShadow: `0 6px 24px ${C.gold}3a`,
                    transition: 'all 0.2s ease',
                  }}
                >
                  {status === 'success' ? (
                    <>{locale === 'ar' ? '✅ تم تجهيز الرسالة وفتح واتساب' : '✅ Message ready & WhatsApp opened'}</>
                  ) : (
                    <>
                      <span>💬</span>
                      <span>{locale === 'ar' ? 'أرسل خطتك عبر واتساب' : 'Send Plan via WhatsApp'}</span>
                    </>
                  )}
                </button>
                {status === 'success' && lastWaUrl && (
                  <a
                    href={lastWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.45rem',
                      marginTop: '0.7rem',
                      padding: '0.75rem 1rem',
                      borderRadius: '0.75rem',
                      background: 'rgba(37, 211, 102, 0.16)',
                      border: '1px solid rgba(37, 211, 102, 0.45)',
                      color: '#86efac',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}
                  >
                    <span>💬</span>
                    <span>{locale === 'ar' ? 'لم يفتح واتساب؟ اضغط هنا للفتح مباشرة' : "Didn't open? Tap here to open WhatsApp"}</span>
                  </a>
                )}
                <p style={{ textAlign: 'center', fontSize: '0.76rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.65rem', marginBottom: 0 }}>
                  {locale === 'ar'
                    ? 'سيتواصل معك فريقنا قريباً لتأكيد المواعيد والتفاصيل بدون أي التزام مسبق.'
                    : 'Our team will reach out soon to confirm your schedule with no upfront commitment.'}
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
