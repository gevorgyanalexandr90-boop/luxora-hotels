import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import useClickOutside from '../../hooks/useClickOutside';

export default function Modal({ open, onClose, title, children, footer }) {
  const ref = useRef(null);
  useClickOutside(ref, onClose, open);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-ink-950/60 p-0 backdrop-blur-sm animate-fade-in sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div ref={ref} className="w-full max-w-lg animate-fade-up rounded-t-3xl bg-white p-6 shadow-luxe sm:rounded-3xl sm:p-8">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 className="text-2xl font-semibold text-ink-900">{title}</h3>
          <button onClick={onClose} aria-label="Close dialog" className="rounded-full p-1.5 text-ink-500 hover:bg-ink-100 hover:text-ink-900">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="text-sm text-ink-600">{children}</div>
        {footer && <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">{footer}</div>}
      </div>
    </div>
  );
}
