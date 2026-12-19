import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, Sparkles, Check, ArrowLeft } from 'lucide-react';
import Logo from '../components/layout/Logo';
import Button from '../components/ui/Button';
import SmartImage from '../components/ui/SmartImage';
import { useAuth } from '../context/AuthContext';
import { useBookings } from '../context/BookingContext';
import { useToast } from '../context/ToastContext';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { buildDemoBookings } from '../data/demoBookings';
import { IMG } from '../data/images';
import { cn, isEmail } from '../utils/helpers';

const passwordChecks = (pw) => [
  { label: 'At least 8 characters', ok: pw.length >= 8 },
  { label: 'One letter', ok: /[a-zA-Z]/.test(pw) },
  { label: 'One number', ok: /\d/.test(pw) },
];

const safeRedirect = (value) => (value && value.startsWith('/') && !value.startsWith('//') ? value : '/dashboard');

export default function Auth() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { login, register, loginDemo, isAuthenticated } = useAuth();
  const { seedDemoBookings } = useBookings();
  const { notify } = useToast();
  const mode = params.get('mode') === 'register' ? 'register' : 'login';
  const redirect = safeRedirect(params.get('redirect'));
  useDocumentTitle(mode === 'register' ? 'Create account' : 'Sign in');

  const [form, setForm] = useState({ name: '', email: params.get('email') || '', password: '', confirm: '', remember: true, terms: false });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [justSignedIn, setJustSignedIn] = useState(false);

  useEffect(() => {
    setErrors({});
  }, [mode]);

  const checks = useMemo(() => passwordChecks(form.password), [form.password]);
  const strength = checks.filter((c) => c.ok).length + (form.password.length >= 12 ? 1 : 0);

  if (isAuthenticated && !justSignedIn) return <Navigate to={redirect} replace />;

  const switchMode = (next) => {
    const p = new URLSearchParams(params);
    if (next === 'register') p.set('mode', 'register');
    else p.delete('mode');
    setParams(p, { replace: true });
  };

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((er) => ({ ...er, [field]: undefined, form: undefined }));
  };

  const validate = () => {
    const e = {};
    if (mode === 'register' && form.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!form.email.trim()) e.email = 'Email is required.';
    else if (!isEmail(form.email)) e.email = 'Please enter a valid email address.';
    if (!form.password) e.password = 'Password is required.';
    else if (mode === 'register' && !checks.every((c) => c.ok)) e.password = 'Password must be 8+ characters with a letter and a number.';
    if (mode === 'register' && form.confirm !== form.password) e.confirm = 'Passwords do not match.';
    if (mode === 'register' && !form.terms) e.terms = 'Please accept the terms to create an account.';
    return e;
  };

  const finish = (message) => {
    setJustSignedIn(true);
    notify(message);
    navigate(redirect, { replace: true });
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      if (mode === 'register') {
        const u = await register(form);
        finish(`Welcome to LUXORA, ${u.name.split(' ')[0]}!`);
      } else {
        const u = await login(form);
        finish(`Welcome back, ${u.name.split(' ')[0]}.`);
      }
    } catch (err) {
      setErrors({ form: err.message });
      setLoading(false);
    }
  };

  const handleDemo = async () => {
    setLoading(true);
    const u = await loginDemo();
    seedDemoBookings(u, buildDemoBookings(u));
    finish('Signed in to the demo account.');
  };

  const inputCls = (field) => cn('input-lux pl-11', errors[field] && 'input-error');

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink-950 lg:block">
        <SmartImage photo={IMG.roomSuite} width={1400} alt="" eager className="absolute inset-0 h-full w-full opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/30" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Logo light />
          <div>
            <p className="eyebrow text-gold-300">Members enjoy more</p>
            <h2 className="mt-4 max-w-md text-5xl font-semibold leading-tight text-white">Your next extraordinary stay starts here</h2>
            <ul className="mt-8 space-y-3 text-ink-200">
              {['Manage and cancel reservations anytime', 'Save favourite hotels and destinations', 'Faster checkout with saved details'].map((t) => (
                <li key={t} className="flex items-center gap-3"><Check className="h-4 w-4 text-gold-400" /> {t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-center px-4 pb-16 pt-24 sm:px-8 lg:pt-16">
        <Link to="/" className="absolute right-4 top-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-600 hover:text-ink-900 sm:right-8">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
        <div className="w-full max-w-md animate-fade-up">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <h1 className="text-4xl font-semibold text-ink-900">{mode === 'register' ? 'Create your account' : 'Welcome back'}</h1>
          <p className="mt-2 text-sm text-ink-500">
            {mode === 'register' ? 'Join LUXORA to manage reservations and save favourites.' : 'Sign in to view and manage your reservations.'}
          </p>

          <div className="mt-8 grid grid-cols-2 rounded-full bg-ink-100 p-1" role="tablist">
            {['login', 'register'].map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => switchMode(m)}
                className={cn('rounded-full py-2.5 text-sm font-semibold transition', mode === m ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-900')}
              >
                {m === 'login' ? 'Sign in' : 'Register'}
              </button>
            ))}
          </div>

          <form onSubmit={submit} noValidate className="mt-8 space-y-5">
            {errors.form && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{errors.form}</p>}

            {mode === 'register' && (
              <label className="block">
                <span className="label-lux">Full name</span>
                <span className="relative block">
                  <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                  <input value={form.name} onChange={set('name')} autoComplete="name" placeholder="Alex Morgan" className={inputCls('name')} aria-invalid={Boolean(errors.name)} />
                </span>
                {errors.name && <span role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{errors.name}</span>}
              </label>
            )}

            <label className="block">
              <span className="label-lux">Email address</span>
              <span className="relative block">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input type="email" value={form.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" className={inputCls('email')} aria-invalid={Boolean(errors.email)} />
              </span>
              {errors.email && <span role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{errors.email}</span>}
            </label>

            <label className="block">
              <span className="label-lux">Password</span>
              <span className="relative block">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={form.password}
                  onChange={set('password')}
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  placeholder="••••••••"
                  className={cn(inputCls('password'), 'pr-12')}
                  aria-invalid={Boolean(errors.password)}
                />
                <button type="button" onClick={() => setShowPw((s) => !s)} aria-label={showPw ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink-400 hover:text-ink-900">
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
              {errors.password && <span role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{errors.password}</span>}
            </label>

            {mode === 'register' && form.password && (
              <div className="-mt-2">
                <div className="flex gap-1.5">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className={cn('h-1 flex-1 rounded-full transition', i < strength ? (strength >= 4 ? 'bg-emerald-500' : strength >= 3 ? 'bg-gold-500' : 'bg-red-400') : 'bg-ink-100')} />
                  ))}
                </div>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                  {checks.map((c) => (
                    <li key={c.label} className={cn('flex items-center gap-1', c.ok ? 'text-emerald-700' : 'text-ink-400')}>
                      <Check className="h-3 w-3" /> {c.label}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {mode === 'register' && (
              <label className="block">
                <span className="label-lux">Confirm password</span>
                <span className="relative block">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                  <input type={showPw ? 'text' : 'password'} value={form.confirm} onChange={set('confirm')} autoComplete="new-password" placeholder="••••••••" className={inputCls('confirm')} aria-invalid={Boolean(errors.confirm)} />
                </span>
                {errors.confirm && <span role="alert" className="mt-1.5 block text-xs font-medium text-red-600">{errors.confirm}</span>}
              </label>
            )}

            {mode === 'login' ? (
              <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-600">
                <input type="checkbox" checked={form.remember} onChange={set('remember')} className="h-4 w-4 accent-ink-900" /> Keep me signed in
              </label>
            ) : (
              <div>
                <label className="flex cursor-pointer items-start gap-2 text-sm text-ink-600">
                  <input type="checkbox" checked={form.terms} onChange={set('terms')} className="mt-0.5 h-4 w-4 accent-ink-900" aria-invalid={Boolean(errors.terms)} />
                  I agree to the demo terms. My account is stored only in this browser.
                </label>
                {errors.terms && <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">{errors.terms}</p>}
              </div>
            )}

            <Button type="submit" size="lg" loading={loading} className="w-full">
              {mode === 'register' ? 'Create account' : 'Sign in'}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-4 text-xs uppercase tracking-widest text-ink-400">
            <span className="h-px flex-1 bg-ink-200" /> or <span className="h-px flex-1 bg-ink-200" />
          </div>

          <Button variant="outline" size="lg" className="w-full" onClick={handleDemo} disabled={loading}>
            <Sparkles className="h-4 w-4 text-gold-600" /> Explore with a demo account
          </Button>

          <p className="mt-6 text-center text-xs leading-relaxed text-ink-400">
            Demo authentication: accounts live in your browser’s localStorage (passwords are hashed with SHA-256). Connect a backend for production use.
          </p>
        </div>
      </div>
    </div>
  );
}
