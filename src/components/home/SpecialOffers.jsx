import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check, ArrowRight } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import { offers } from '../../data/content';
import { useToast } from '../../context/ToastContext';

export default function SpecialOffers() {
  const { notify } = useToast();
  const [copied, setCopied] = useState('');

  const copy = (code) => {
    // Clipboard can be unavailable (insecure context / permissions); the toast still shows the code.
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(code);
    notify(`Offer code ${code} copied — enter it at checkout on an eligible stay.`, 'info');
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 md:py-28">
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="container-lux relative">
        <SectionHeading eyebrow="Special offers" title="Privileges for the discerning traveller" subtitle="Limited-time packages crafted with our partner hotels." light />
        <div className="grid gap-6 md:grid-cols-3">
          {offers.map((o, i) => (
            <Reveal key={o.id} delay={i * 100}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur transition hover:border-gold-500/40">
                <div className="relative">
                  <SmartImage photo={o.image} width={800} alt={o.title} className="h-56" imgClassName="transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-ink-950">{o.discount}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-3xl font-semibold text-white">{o.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-300">{o.description}</p>
                  <div className="mt-6 flex items-center justify-between gap-3">
                    <button
                      onClick={() => copy(o.code)}
                      className="flex items-center gap-2 rounded-full border border-dashed border-gold-500/60 px-4 py-2 text-xs font-bold tracking-widest text-gold-300 transition hover:bg-gold-500/10"
                      aria-label={`Copy offer code ${o.code}`}
                    >
                      {copied === o.code ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {o.code}
                    </button>
                    <Link to={o.link} className="flex items-center gap-1.5 text-sm font-semibold text-white hover:text-gold-300">
                      Explore <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
