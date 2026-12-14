import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

export default function TiltCard({ children, className = '', accent = '#a8c97a', max = 7, ...rest }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });

  const gerak = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--sx', x + 'px');
    el.style.setProperty('--sy', y + 'px');
    if (reduce) return;
    ry.set(((x / r.width) - 0.5) * max * 2);
    rx.set(-((y / r.height) - 0.5) * max * 2);
  };

  const keluar = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={'tilt-card ' + className}
      style={{ rotateX: rx, rotateY: ry, '--accent': accent }}
      onMouseMove={gerak}
      onMouseLeave={keluar}
      {...rest}
    >
      <span className="tilt-spot" aria-hidden="true"></span>
      {children}
    </motion.div>
  );
}
