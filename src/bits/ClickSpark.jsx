import { useEffect, useRef } from 'react';

export default function ClickSpark({ children, color = '#a8c97a', count = 10, className = '' }) {
  const wadah = useRef(null);
  const kanvas = useRef(null);
  const percikan = useRef([]);
  const frame = useRef(null);

  useEffect(() => {
    const ukur = () => {
      const c = kanvas.current;
      const r = wadah.current.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    ukur();
    window.addEventListener('resize', ukur);
    return () => {
      window.removeEventListener('resize', ukur);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const gambar = (waktu) => {
    const c = kanvas.current;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    percikan.current = percikan.current.filter((s) => {
      const umur = (waktu - s.mulai) / 520;
      if (umur >= 1) return false;
      const jarak = 8 + umur * 46;
      const panjang = 14 * (1 - umur);
      const x1 = s.x + Math.cos(s.sudut) * jarak;
      const y1 = s.y + Math.sin(s.sudut) * jarak;
      ctx.strokeStyle = color;
      ctx.globalAlpha = 1 - umur;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 + Math.cos(s.sudut) * panjang, y1 + Math.sin(s.sudut) * panjang);
      ctx.stroke();
      return true;
    });
    ctx.globalAlpha = 1;
    frame.current = percikan.current.length ? requestAnimationFrame(gambar) : null;
  };

  const klik = (e) => {
    const r = wadah.current.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const mulai = performance.now();
    for (let i = 0; i < count; i++) {
      percikan.current.push({ x, y, sudut: (Math.PI * 2 * i) / count, mulai });
    }
    if (!frame.current) frame.current = requestAnimationFrame(gambar);
  };

  return (
    <div ref={wadah} className={'click-spark ' + className} onClickCapture={klik}>
      {children}
      <canvas ref={kanvas} className="click-spark-canvas" aria-hidden="true"></canvas>
    </div>
  );
}
