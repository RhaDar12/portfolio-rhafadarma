import { useEffect, useRef, useState } from 'react';

const ACAK = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&@';

export default function DecryptedText({ text, active, speed = 34, className = '' }) {
  const [tampil, setTampil] = useState(text);
  const timer = useRef(null);

  useEffect(() => {
    clearInterval(timer.current);
    if (!active) {
      setTampil(text);
      return;
    }
    let putaran = 0;
    const total = text.length;
    timer.current = setInterval(() => {
      putaran += 1;
      const terbuka = Math.floor(putaran / 2);
      let hasil = '';
      for (let i = 0; i < total; i++) {
        const huruf = text[i];
        if (i < terbuka || huruf === ' ' || huruf === '@' || huruf === '.') {
          hasil += huruf;
        } else {
          hasil += ACAK[Math.floor(Math.random() * ACAK.length)];
        }
      }
      setTampil(hasil);
      if (terbuka >= total) clearInterval(timer.current);
    }, speed);
    return () => clearInterval(timer.current);
  }, [active, text, speed]);

  return (
    <span className={'decrypted ' + className} aria-label={text}>
      <span aria-hidden="true">{tampil}</span>
    </span>
  );
}
