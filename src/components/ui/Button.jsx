import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/helpers';

const VARIANTS = {
  primary: 'bg-ink-900 text-white hover:bg-ink-800 shadow-card',
  gold: 'bg-gold-500 text-ink-950 hover:bg-gold-400 shadow-card',
  outline: 'border border-ink-300 bg-white text-ink-900 hover:border-ink-900',
  ghost: 'text-ink-700 hover:bg-ink-100',
  light: 'border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20',
  danger: 'bg-red-600 text-white hover:bg-red-700',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-3 text-sm',
  lg: 'px-7 py-4 text-sm',
};

export default function Button({
  as,
  to,
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  disabled,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition-all duration-300',
    'active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  if (to || as === 'link') {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={disabled || loading} {...props}>
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
