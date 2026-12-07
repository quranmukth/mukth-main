// ── Register Page ────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';
import { useNotificationStore } from '../stores/notificationStore';
import { useT, useLocale, useI18nStore } from '../lib/i18n';
import { useThemeStore } from '../lib/theme';
import { registerSchema, validate } from '../lib/validators';
import { C } from '../components/shared/tokens';
import IslamicPattern from '../components/shared/IslamicPattern';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const ROLES = [
  { value: 'student', icon: '📖' },
  { value: 'teacher', icon: '🎓' },
];

export default function RegisterPage() {
  const t = useT();
  const locale = useLocale();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const navigate = useNavigate();

  const notify = useNotificationStore();
  const user = useAuthStore((s) => s.user);
  const role = useAuthStore((s) => s.role);
  const register = useAuthStore((s) => s.register);
  const toggleTheme = useThemeStore((s) => s.toggle);
  const themeMode = useThemeStore((s) => s.mode);
  const toggleLang = useI18nStore((s) => s.toggle);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'student',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  useEffect(() => {
    if (user && role) {
      const timer = setTimeout(() => {
        const path = role === 'admin' ? '/admin' : role === 'teacher' ? '/teacher' : '/student';
        navigate(path);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [user, role, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const v = validate(registerSchema, form);
    if (!v.success) {
      setErrors(v.errors);
      return;
    }

    setLoading(true);
    try {
      await register(form.email, form.password, {
        name: form.name,
        phone: form.phone,
        role: form.role,
      });

      notify.success(
        locale === 'ar' ? 'تم بنجاح!' : 'Success!',
        locale === 'ar' ? 'تم إنشاء الحساب بنجاح' : 'Account created successfully'
      );
    } catch (err) {
      let msg = err.message || '';
      if (msg.includes('already exists')) {
        msg = locale === 'ar' ? 'هذا البريد مسجل بالفعل' : 'Email already exists.';
      } else if (msg.includes('Network Error') || msg.includes('Failed to fetch')) {
        msg = locale === 'ar' ? 'تعذّر الاتصال بالخادم. يرجى المحاولة لاحقاً.' : 'Cannot reach the server. Please try again later.';
      }
      notify.error(locale === 'ar' ? 'خطأ في التسجيل' : 'Registration Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      dir={dir}
      style={{
        minHeight: '100vh',
        display: 'flex',
        background: `linear-gradient(155deg, ${C.g900} 0%, ${C.g850} 40%, ${C.g800} 100%)`,
        position: 'relative',
        overflow: 'hidden',
        padding: '3.5rem 1rem 2rem',
      }}
    >
      <IslamicPattern opacity={0.05} />

      {/* Language / Theme toggles */}
      <div
        style={{
          position: 'absolute',
          top: '1rem',
          [locale === 'ar' ? 'left' : 'right']: '1rem',
          display: 'flex',
          gap: '0.4rem',
          zIndex: 100,
        }}
      >
        <button
          type="button"
          onClick={toggleLang}
          style={{
            padding: '0.4rem 0.8rem',
            borderRadius: '2rem',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#fff',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          {locale === 'ar' ? 'EN' : 'عربي'}
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          style={{
            padding: '0.4rem 0.8rem',
            borderRadius: '2rem',
            background: 'rgba(255,255,255,0.1)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#fff',
            fontSize: '0.85rem',
            cursor: 'pointer',
          }}
        >
          {themeMode === 'light' ? '🌙' : '☀️'}
        </button>
      </div>

      <div style={{ margin: 'auto', width: '100%', maxWidth: '480px', position: 'relative', zIndex: 10 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
            <div
              style={{
                width: '46px',
                height: '46px',
                borderRadius: '13px',
                background: `linear-gradient(135deg, ${C.gold}, ${C.goldD})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 4px 20px ${C.gold}40`,
              }}
            >
              <span
                style={{
                  fontSize: '1.35rem',
                  color: C.g900,
                  fontWeight: 900,
                  fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic'" : "'Inter', sans-serif",
                }}
              >
                {locale === 'ar' ? 'م' : 'M'}
              </span>
            </div>
            <span
              style={{
                fontSize: '1.85rem',
                fontWeight: 800,
                color: '#fff',
                fontFamily: locale === 'ar' ? "'IBM Plex Sans Arabic'" : "'Inter', sans-serif",
              }}
            >
              {t.appName}
            </span>
          </Link>
        </div>

        <div
          style={{
            background: 'var(--bg-card)',
            borderRadius: '1.5rem',
            padding: '2rem 1.75rem',
            boxShadow: '0 32px 80px rgba(0,0,0,0.4)',
            border: `1px solid ${C.gold}18`,
            textAlign: locale === 'ar' ? 'right' : 'left',
          }}
        >
          <h1
            style={{
              fontSize: '1.35rem',
              fontWeight: 800,
              color: 'var(--text-primary)',
              textAlign: 'center',
              margin: '0 0 0.3rem',
            }}
          >
            {t.registerTitle}
          </h1>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', textAlign: 'center', marginBottom: '1.5rem' }}>
            {t.registerSub}
          </p>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {/* Role Selection — proper contrast on both light and dark themes */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.25rem' }}>
              {ROLES.map((r) => {
                const selected = form.role === r.value;
                return (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, role: r.value }))}
                    style={{
                      flex: 1,
                      padding: '0.72rem',
                      borderRadius: '0.75rem',
                      border: `2px solid ${selected ? C.gold : 'var(--border-primary)'}`,
                      background: selected ? `${C.gold}18` : 'var(--bg-tertiary)',
                      color: selected ? C.g800 : 'var(--text-secondary)',
                      cursor: 'pointer',
                      fontWeight: 700,
                      fontSize: '0.92rem',
                      fontFamily: 'inherit',
                      transition: 'all 0.2s',
                    }}
                  >
                    {r.icon} {t[r.value]}
                  </button>
                );
              })}
            </div>

            <Input label={t.fullName} name="name" value={form.name} onChange={handleChange} error={errors.name} required icon="👤" dir={dir} />
            <Input label={t.email} name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} required icon="📧" dir={dir} />
            <Input label={t.phone} name="phone" type="tel" value={form.phone} onChange={handleChange} error={errors.phone} required icon="📱" dir="ltr" />
            <Input label={t.password} name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} required icon="🔒" dir={dir} />
            <Input label={t.confirmPassword} name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} error={errors.confirmPassword} required icon="🔒" dir={dir} />

            <Button type="submit" variant="gold" fullWidth loading={loading} size="lg">
              {t.register}
            </Button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1.25rem', marginBottom: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            {t.hasAccount}{' '}
            <Link to="/login" style={{ color: C.gold, fontWeight: 700, textDecoration: 'none' }}>
              {t.login}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
