import { useEffect, useRef, useState } from 'react';
import { CloudLoader, Navbar, Hero } from './components/Hero.jsx';
import Realm from './components/Realm.jsx';
import { initHero } from '../main.js';

function Toast() {
  const [pesan, setPesan] = useState('');
  const [tampil, setTampil] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    window.showToast = (teks) => {
      setPesan(teks);
      setTampil(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setTampil(false), 3000);
    };
    return () => { delete window.showToast; };
  }, []);

  return (
    <div className={'toast-popup' + (tampil ? ' is-visible' : '')} role="status" aria-live="polite">
      <span className="toast-symbol" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12l5 5L20 7" /></svg>
      </span>
      <span>{pesan}</span>
    </div>
  );
}

export default function App() {
  const sudah = useRef(false);

  useEffect(() => {
    if (sudah.current) return;
    sudah.current = true;
    initHero();
  }, []);

  return (
    <>
      <CloudLoader />
      <Navbar />
      <main className="page-container">
        <Hero />
        <Realm />
      </main>
      <Toast />
    </>
  );
}
