// ---------- Formatting ----------
export const formatPrice = (value, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(value);

export const formatMoney = (value, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: 2 }).format(value);

export const formatDate = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) => {
  if (!iso) return '—';
  const d = parseISODate(iso);
  return Number.isNaN(d.getTime()) ? '—' : d.toLocaleDateString('en-US', opts);
};

export const ratingLabel = (rating) => {
  if (rating >= 4.8) return 'Exceptional';
  if (rating >= 4.6) return 'Superb';
  if (rating >= 4.3) return 'Excellent';
  if (rating >= 4) return 'Very good';
  return 'Good';
};

export const initials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

// ---------- Dates (local time, YYYY-MM-DD) ----------
export const parseISODate = (iso) => {
  const [y, m, d] = String(iso).split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
};

export const toISODate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

export const addDays = (iso, days) => {
  const d = parseISODate(iso);
  d.setDate(d.getDate() + days);
  return toISODate(d);
};

export const today = () => toISODate(new Date());

export const nightsBetween = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const diff = parseISODate(checkOut) - parseISODate(checkIn);
  return Math.max(0, Math.round(diff / 86400000));
};

export const defaultStay = () => {
  const checkIn = addDays(today(), 14);
  return { checkIn, checkOut: addDays(checkIn, 3) };
};

// ---------- Pricing ----------
export const TAX_RATE = 0.12;
export const SERVICE_FEE_RATE = 0.04;

export const calculatePrice = ({ nightly, nights, rooms = 1, discountPct = 0, credit = 0 }) => {
  const base = nightly * nights * rooms;
  const discount = Math.round(base * (discountPct / 100) * 100) / 100;
  const subtotal = Math.max(0, base - discount - credit);
  const taxes = Math.round(subtotal * TAX_RATE * 100) / 100;
  const serviceFee = Math.round(subtotal * SERVICE_FEE_RATE * 100) / 100;
  return { base, discount, credit, subtotal, taxes, serviceFee, total: Math.round((subtotal + taxes + serviceFee) * 100) / 100 };
};

// ---------- Storage ----------
export const storage = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable (private mode / quota) — app keeps working in memory */
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  },
};

export const uid = (prefix = 'LX') =>
  `${prefix}-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

// ---------- Validation ----------
export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());
export const isPhone = (v) => /^[+]?[\d\s()-]{7,20}$/.test(String(v).trim());

export const hashPassword = async (password) => {
  // Demo-only client-side hashing so plain passwords are never written to localStorage.
  if (window.crypto?.subtle) {
    const data = new TextEncoder().encode(`luxora::${password}`);
    const buf = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return btoa(unescape(encodeURIComponent(`luxora::${password}`)));
};

export const cn = (...classes) => classes.filter(Boolean).join(' ');
