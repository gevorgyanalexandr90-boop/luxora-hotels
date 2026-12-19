import useReveal from '../../hooks/useReveal';
import { cn } from '../../utils/helpers';

export default function Reveal({ as: Tag = 'div', className, delay = 0, children }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={cn('reveal', className)} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}
