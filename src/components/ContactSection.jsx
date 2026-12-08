import { useState } from 'react';
import { C, WHATSAPP_NUMBER } from './shared/tokens';
import { useT, useLocale } from '../lib/i18n';

export default function ContactSection() {
  const t = useT();
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';

  const [form, setForm] = useState({ name: '', phone: '', msg: '' });
  const [errors, setErrors] = useState({});
  const [step, setStep] = useState('idle');
  const [lastWaUrl, setLastWaUrl] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) {
      errs.name = locale === 'ar' ? 'يرجى إدخال الاسم' : 'Please enter your name';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 8) {
      errs.phone = locale === 'ar' ? 'يرجى إدخال رقم هاتف صحيح' : 'Please enter a valid phone number';
    }
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const waText = locale === 'ar'
      ? `السلام عليكم منصة مُكث 🌿\nاستفسار جديد من الموقع:\n👤 الاسم: ${form.name.trim()}\n📱 الهاتف: ${form.phone.trim()}${form.msg.trim() ? `\n💬 الرسالة: ${form.msg.trim()}` : ''}`
      : `Hello Mukth 🌿\nNew website inquiry:\nName: ${form.name.trim()}\nPhone: ${form.phone.trim()}${form.msg.trim() ? `\nMessage: ${form.msg.trim()}` : ''}`;
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
    setLastWaUrl(waUrl);

    // Open synchronously inside click gesture so mobile & desktop browsers never block it
    const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.href = waUrl;
    }

    setStep('success');
    setForm({ name: '', phone: '', msg: '' });
  };

  const SOCIAL = [
    { name: locale === 'ar' ? 'واتساب' : 'WhatsApp', icon: '💬', color: '#25D366', href: `https://wa.me/${WHATSAPP_NUMBER}` },
    { name: locale === 'ar' ? 'فيسبوك' : 'Facebook', icon: '📘', color: '#1877F2', href: 'https://www.facebook.com/share/19eKpFLYy5/' },
    { name: locale === 'ar' ? 'إنستغرام' : 'Instagram', icon: '📸', color: '#E1306C', href: 'https://www.instagram.com/quranmukth114?stkn=MTkzNXU0N3lyMmlkYQ==' },
  ];

  const INFO_ITEMS = [
    { icon: '📍', title: t.addressLabel, val: t.addressVal, ltr: false },
    { icon: '📧', title: t.emailLabel, val: 'info@mukth.com', ltr: true },
    { icon: '📞', title: t.phoneLabel, val: '+20 122 061 0310', ltr: true },
    { icon: '⏰', title: locale === 'ar' ? 'ساعات التواصل' : 'Working Hours', val: locale === 'ar' ? 'السبت – الخميس: ٨ ص – ١٢ م' : 'Sat – Thu: 8 AM – 12 PM', ltr: false },
  ];

  return (
    <section id="contact" className="section-pad" style={{ background: C.offW, direction: dir }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '3.25rem' }}>
          <span className="section-label">✦ {t.contactLabel}</span>
          <h2 className="section-title">{t.contactTitle}</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            {t.contactSubtitle}
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '2.5rem', alignItems: 'start' }}>
          {/* Contact info */}
          <div>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '1.35rem',
                borderRadius: '1.25rem',
                background: 'linear-gradient(135deg, #25D366, #1ead55)',
                textDecoration: 'none',
                marginBottom: '1.25rem',
                boxShadow: '0 8px 28px rgba(37,211,102,0.28)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 12px 36px rgba(37,211,102,0.38)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = '';
                e.currentTarget.style.boxShadow = '0 8px 28px rgba(37,211,102,0.28)';
              }}
            >
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', flexShrink: 0 }}>
                💬
              </div>
              <div style={{ flexGrow: 1, minWidth: 0 }}>
                <div style={{ color: '#fff', fontWeight: 800, fontSize: '1.02rem', fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif" }}>
                  {t.waChat}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.84rem', marginTop: '0.15rem' }}>
                  {locale === 'ar' ? 'تواصل مباشر مع فريق مُكث عبر واتساب' : 'Direct WhatsApp chat with Mukth team'}
                </div>
              </div>
              <span style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.2rem', flexShrink: 0 }}>
                {locale === 'ar' ? '←' : '→'}
              </span>
            </a>

            {INFO_ITEMS.map((info, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.9rem',
                  padding: '0.95rem 1.15rem',
                  marginBottom: '0.7rem',
                  background: '#fff',
                  border: `1.5px solid ${C.borderL}`,
                  borderRadius: '1rem',
                  transition: 'border-color 0.2s',
                }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: C.g50, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem', flexShrink: 0 }}>
                  {info.icon}
                </div>
                <div style={{ textAlign: locale === 'ar' ? 'right' : 'left', minWidth: 0 }}>
                  <div style={{ fontSize: '0.76rem', color: C.muted, fontWeight: 600, marginBottom: '0.12rem' }}>{info.title}</div>
                  <div
                    dir={info.ltr ? 'ltr' : undefined}
                    style={{
                      fontSize: '0.9rem',
                      color: C.dark,
                      fontWeight: 600,
                      textAlign: locale === 'ar' ? 'right' : 'left',
                    }}
                  >
                    {info.val}
                  </div>
                </div>
              </div>
            ))}

            <div style={{ marginTop: '1.35rem' }}>
              <p style={{ fontSize: '0.82rem', fontWeight: 700, color: C.g800, marginBottom: '0.7rem' }}>
                {locale === 'ar' ? 'تابعنا على' : 'Follow us on'}
              </p>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                {SOCIAL.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.45rem 0.9rem',
                      background: `${s.color}12`,
                      border: `1px solid ${s.color}28`,
                      borderRadius: '0.6rem',
                      textDecoration: 'none',
                      color: s.color,
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      transition: 'background 0.15s, transform 0.15s',
                    }}
                  >
                    <span style={{ fontSize: '0.9rem' }}>{s.icon}</span>
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div style={{ background: '#fff', border: `1.5px solid ${C.borderL}`, borderRadius: '1.5rem', padding: 'clamp(1.5rem, 4vw, 2.25rem)', boxShadow: `0 4px 24px rgba(6,78,59,0.06)` }}>
            {step === 'success' ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: `linear-gradient(135deg, ${C.gold}, ${C.goldD})`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', fontSize: '1.75rem' }}>
                  ✅
                </div>
                <h3 style={{ color: C.g800, fontWeight: 800, fontSize: '1.2rem', marginBottom: '1rem', fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif" }}>
                  {t.successMsg}
                </h3>
                {lastWaUrl && (
                  <a
                    href={lastWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.8rem 1.5rem',
                      borderRadius: '0.8rem',
                      background: '#25D366',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      textDecoration: 'none',
                      marginBottom: '0.85rem',
                    }}
                  >
                    💬 {locale === 'ar' ? 'فتح واتساب مباشرة' : 'Open WhatsApp directly'}
                  </a>
                )}
                <div>
                  <button
                    type="button"
                    onClick={() => setStep('idle')}
                    style={{ background: 'transparent', border: 'none', color: C.muted, cursor: 'pointer', fontSize: '0.85rem', fontFamily: 'inherit' }}
                  >
                    {locale === 'ar' ? 'إرسال رسالة أخرى' : 'Send another message'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 style={{ fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic', sans-serif" : "'Inter', sans-serif", fontSize: '1.22rem', fontWeight: 800, color: C.g800, marginBottom: '1.5rem' }}>
                  {locale === 'ar' ? 'أرسل لنا رسالة' : 'Send us a message'}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: C.g800, marginBottom: '0.3rem', textAlign: locale === 'ar' ? 'right' : 'left' }}>
                      {t.namePlaceholder} *
                    </label>
                    <input
                      className="input-ar"
                      name="name"
                      type="text"
                      placeholder={locale === 'ar' ? 'محمد أحمد' : 'Mohamed Ahmed'}
                      value={form.name}
                      onChange={handleChange}
                      style={{
                        borderColor: errors.name ? '#dc2626' : undefined,
                        textAlign: locale === 'ar' ? 'right' : 'left',
                        direction: dir,
                      }}
                    />
                    {errors.name && <span style={{ display: 'block', color: '#dc2626', fontSize: '0.78rem', marginTop: '0.25rem' }}>{errors.name}</span>}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: C.g800, marginBottom: '0.3rem', textAlign: locale === 'ar' ? 'right' : 'left' }}>
                      {t.phoneLabel} *
                    </label>
                    <input
                      className="input-ar"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      placeholder="+20 1XX XXX XXXX"
                      value={form.phone}
                      onChange={handleChange}
                      style={{
                        borderColor: errors.phone ? '#dc2626' : undefined,
                        textAlign: locale === 'ar' ? 'right' : 'left',
                      }}
                    />
                    {errors.phone && <span style={{ display: 'block', color: '#dc2626', fontSize: '0.78rem', marginTop: '0.25rem' }}>{errors.phone}</span>}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: C.g800, marginBottom: '0.3rem', textAlign: locale === 'ar' ? 'right' : 'left' }}>
                      {t.messagePlaceholder}
                    </label>
                    <textarea
                      className="input-ar"
                      name="msg"
                      rows={4}
                      placeholder={locale === 'ar' ? 'اكتب استفسارك أو طلبك هنا...' : 'Write your inquiry or request here...'}
                      value={form.msg}
                      onChange={handleChange}
                      style={{
                        resize: 'vertical',
                        minHeight: '100px',
                        textAlign: locale === 'ar' ? 'right' : 'left',
                        direction: dir,
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-gold"
                    disabled={step === 'loading'}
                    style={{
                      width: '100%',
                      padding: '0.9rem',
                      fontSize: '0.98rem',
                      borderRadius: '0.85rem',
                      ...(step === 'loading' ? { background: C.muted, boxShadow: 'none', cursor: 'wait' } : {}),
                    }}
                  >
                    {step === 'loading' ? t.sendingButton : `${t.sendButton} ${locale === 'ar' ? '←' : '→'}`}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
