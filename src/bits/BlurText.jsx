import { motion, useReducedMotion } from 'motion/react';

export default function BlurText({ as = 'h2', parts, className = '', delay = 0.06 }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const words = [];
  parts.forEach((part, p) => {
    const potongan = part.text.split(' ').filter(Boolean);
    potongan.forEach((word, w) => {
      const terakhir = w === potongan.length - 1;
      const berikut = parts[p + 1];
      const spasi = !terakhir || (berikut && !berikut.nempel);
      words.push({ word, em: part.em, key: p + '-' + w, spasi });
    });
  });

  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
      {words.map((item, i) => {
        const isi = item.em ? <em>{item.word}</em> : item.word;
        return (
          <motion.span
            key={item.key}
            className="bt-word"
            variants={{
              hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 26, filter: 'blur(12px)' },
              show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, delay: i * delay, ease: [0.16, 1, 0.3, 1] } }
            }}
          >
            {isi}{item.spasi ? '\u00a0' : ''}
          </motion.span>
        );
      })}
    </Tag>
  );
}
