import { useEffect } from 'react';

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | LUXORA Hotels` : 'LUXORA Hotels — Luxury Stays, Thoughtfully Curated';
  }, [title]);
}
