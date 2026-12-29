import { useEffect, useState } from 'react';

const jumble = () => `$${(1000 + Math.floor(Math.random() * 9000)).toLocaleString('en-US')}`;

/** "Computing..." with rolling numbers while the price is worked out. */
export default function ComputingNumbers() {
  const [figure, setFigure] = useState(jumble);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setFigure(jumble()), 80);
    return () => clearInterval(timer);
  }, []);
  return (
    <span role="status">
      Computing… <span aria-hidden="true" style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}>{figure}</span>
    </span>
  );
}
