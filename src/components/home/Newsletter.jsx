import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import { IMG } from '../../data/images';
import { isEmail, storage } from '../../utils/helpers';

const KEY = 'luxora.newsletter';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const list = storage.get(KEY, []);
      if (!list.includes(email.toLowerCase())) storage.set(KEY, [...list, email.toLowerCase()]);
      setLoading(false);
      setDone(true);
    }, 700);
  };

  return (
    <section className="container-lux py-20 md:py-28">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink-900">
        <SmartImage photo={IMG.palmPool} width={1600} alt="" className="absolute inset-0 h-full w-full opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/30" />
        <div className="relative grid gap-10 px-6 py-14 sm:px-12 md:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow mb-3 text-gold-300">The LUXORA Journal</p>
            <h2 className="text-4xl font-semibold leading-tight text-white md:text-5xl text-balance">Members-only rates, delivered monthly</h2>
            <p className="mt-4 max-w-md text-ink-300">Be first to hear about new hotel openings, seasonal privileges and travel inspiration. Unsubscribe anytime.</p>
          </div>
          {done ? (
            <div className="flex animate-fade-up items-center gap-4 rounded-2xl border border-gold-500/30 bg-white/5 p-6 text-white backdrop-blur">
              <CheckCircle2 className="h-10 w-10 shrink-0 text-gold-400" />
              <div>
                <p className="text-lg font-semibold">You’re on the list</p>
                <p className="text-sm text-ink-300">We’ll send the next edition to {email}. (Demo — saved locally, no emails are sent.)</p>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="w-full">
              <div className="flex flex-col gap-3 rounded-2xl bg-white p-2 sm:flex-row sm:rounded-full">
                <label className="flex flex-1 items-center gap-3 px-4">
                  <Mail className="h-5 w-5 text-gold-600" />
                  <span className="sr-only">Email address</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError('');
                    }}
                    placeholder="Your email address"
                    className="w-full bg-transparent py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none"
                    aria-invalid={Boolean(error)}
                  />
                </label>
                <button type="submit" disabled={loading} className="rounded-full bg-gold-500 px-7 py-3.5 text-sm font-bold text-ink-950 transition hover:bg-gold-400 disabled:opacity-60">
                  {loading ? 'Subscribing…' : 'Subscribe'}
                </button>
              </div>
              {error && <p role="alert" className="mt-3 pl-4 text-sm text-red-300">{error}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
