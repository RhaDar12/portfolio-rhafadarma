import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'motion/react';

export default function CountUp({ to, suffix = '', duration = 1.6 }) {
  const ref = useRef(null);
  const terlihat = useInView(ref, { once: true, amount: 0.6 });
  const [nilai, setNilai] = useState(0);

  useEffect(() => {
    if (!terlihat) return;
    const kontrol = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setNilai(Math.round(v))
    });
    return () => kontrol.stop();
  }, [terlihat, to, duration]);

  return <span ref={ref}>{nilai}{suffix}</span>;
}
