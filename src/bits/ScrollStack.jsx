import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';

function KartuTumpuk({ index, total, progress, children }) {
  const reduce = useReducedMotion();
  const mulai = index / total;
  const skala = useTransform(progress, [mulai, 1], [1, reduce ? 1 : 1 - (total - index - 1) * 0.045]);
  const redup = useTransform(progress, [mulai, 1], [1, reduce ? 1 : 1 - (total - index - 1) * 0.12]);
  return (
    <div className="stack-slot" style={{ '--i': index }}>
      <motion.div className="stack-card" style={{ scale: skala, filter: useTransform(redup, (v) => 'brightness(' + v + ')') }}>
        {children}
      </motion.div>
    </div>
  );
}

export default function ScrollStack({ items, render }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return (
    <div className="scroll-stack" ref={ref}>
      {items.map((item, i) => (
        <KartuTumpuk key={i} index={i} total={items.length} progress={scrollYProgress}>
          {render(item, i)}
        </KartuTumpuk>
      ))}
    </div>
  );
}
