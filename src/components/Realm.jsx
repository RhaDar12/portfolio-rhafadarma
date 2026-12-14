import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'motion/react';
import BlurText from '../bits/BlurText.jsx';
import DecryptedText from '../bits/DecryptedText.jsx';
import TiltCard from '../bits/TiltCard.jsx';
import LogoLoop from '../bits/LogoLoop.jsx';
import CountUp from '../bits/CountUp.jsx';
import Magnet from '../bits/Magnet.jsx';
import ClickSpark from '../bits/ClickSpark.jsx';
import ShinyText from '../bits/ShinyText.jsx';
import ScrollStack from '../bits/ScrollStack.jsx';
import { PROYEK, TECH_INTI, TECH_ALAT, PENGALAMAN, PENDIDIKAN, KONTAK, EMAIL } from '../data.js';

const muncul = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

function LayerHead({ no, lapisan, kedalaman, judul, lede, besar }) {
  return (
    <header className="layer-head">
      <motion.p className="layer-meta" {...muncul}>
        <span className="layer-no">{no}</span>
        <span className="layer-rule"></span>
        <span>{lapisan}</span>
        <span className="layer-depth">&minus;{kedalaman} m</span>
      </motion.p>
      <BlurText parts={judul} className={'layer-title' + (besar ? ' layer-title--xl' : '')} />
      <motion.p className="layer-lede" {...muncul} transition={{ ...muncul.transition, delay: 0.25 }}>{lede}</motion.p>
    </header>
  );
}

function KartuProyek({ proyek, index, onBuka }) {
  const [aktif, setAktif] = useState(false);
  return (
    <motion.li
      className={'bento-item bento-' + (index + 1)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      <TiltCard
        className="proj-card"
        accent={proyek.accent}
        onMouseEnter={() => setAktif(true)}
        onMouseLeave={() => setAktif(false)}
      >
        <div className="pc-top">
          <span className="pc-no">{proyek.no}</span>
          <span className="pc-cat">{proyek.kategori}</span>
        </div>
        <div className="pc-icon"><img src={proyek.ikon} alt="" /></div>
        <h3 className="pc-title"><DecryptedText text={proyek.judul} active={aktif} /></h3>
        <p className="pc-sub">{proyek.sub}</p>
        <p className="pc-desc">{proyek.ringkas}</p>
        <ul className="pc-tags">{proyek.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        <div className="pc-actions">
          <button type="button" className="proj-btn" onClick={(e) => onBuka(proyek, e.currentTarget)}>Detail</button>
          <a className="proj-link" href={proyek.url} target="_blank" rel="noopener noreferrer" aria-label={proyek.judul + ' di GitHub'}>GitHub</a>
        </div>
      </TiltCard>
    </motion.li>
  );
}

function ModalProyek({ proyek, onTutup }) {
  const tombolTutup = useRef(null);

  useEffect(() => {
    if (!proyek) return;
    document.documentElement.style.overflow = 'hidden';
    const t = setTimeout(() => tombolTutup.current && tombolTutup.current.focus(), 60);
    const esc = (e) => { if (e.key === 'Escape') onTutup(); };
    document.addEventListener('keydown', esc);
    return () => {
      clearTimeout(t);
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', esc);
    };
  }, [proyek, onTutup]);

  return (
    <AnimatePresence>
      {proyek && (
        <motion.div
          className="rx-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rxModalJudul"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => { if (e.target === e.currentTarget) onTutup(); }}
        >
          <motion.div
            className="rx-modal-card"
            style={{ '--accent': proyek.accent }}
            initial={{ opacity: 0, y: 30, scale: 0.94, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 20, scale: 0.96, filter: 'blur(6px)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <button ref={tombolTutup} type="button" className="rx-modal-close" onClick={onTutup} aria-label="Tutup detail proyek">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <div className="rx-modal-icon"><img src={proyek.ikon} alt="" /></div>
            <p className="rx-modal-kicker">Detail proyek {proyek.no}</p>
            <h3 id="rxModalJudul">{proyek.judul} <span>{proyek.sub}</span></h3>
            <p className="rx-modal-stack">{proyek.tags.join(' / ')}</p>
            <p>{proyek.pembuka}</p>
            <ul>{proyek.detail.map((d) => <li key={d}>{d}</li>)}</ul>
            <a className="modal-gh" href={proyek.url} target="_blank" rel="noopener noreferrer">Buka di GitHub</a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function LapisanProyek() {
  const [dibuka, setDibuka] = useState(null);
  const pemicu = useRef(null);

  const buka = (proyek, tombol) => {
    pemicu.current = tombol;
    setDibuka(proyek);
  };

  const tutup = () => {
    setDibuka(null);
    if (pemicu.current) pemicu.current.focus();
  };

  return (
    <section className="layer" id="portofolio" data-layer="Tanah Atas" data-depth="12">
      <LayerHead
        no="01" lapisan="Tanah Atas" kedalaman={12}
        judul={[{ text: 'Proyek' }, { text: 'pilihan', em: true }]}
        lede="Hal-hal yang gw bangun dan publikasikan di GitHub: dari aplikasi mobile sampai server buat agen AI."
      />
      <ol className="bento">
        {PROYEK.map((p, i) => <KartuProyek key={p.id} proyek={p} index={i} onBuka={buka} />)}
      </ol>
      <Magnet className="layer-cta-wrap" strength={0.25}>
        <a className="layer-cta" href="https://github.com/RhaDar12" target="_blank" rel="noopener noreferrer">Lihat semua repositori</a>
      </Magnet>
      <ModalProyek proyek={dibuka} onTutup={tutup} />
    </section>
  );
}

function LapisanTech() {
  const angka = [
    { nilai: 16, label: 'Teknologi dan alat', akhir: '' },
    { nilai: 4, label: 'Proyek publik', akhir: '' },
    { nilai: 4, label: 'Bidang pengalaman', akhir: '' },
    { nilai: 2, label: 'Jenjang pendidikan', akhir: '' }
  ];
  return (
    <section className="layer" id="tech" data-layer="Lapisan Akar" data-depth="40">
      <LayerHead
        no="02" lapisan="Lapisan Akar" kedalaman={40}
        judul={[{ text: 'Akar' }, { text: 'teknologi', em: true }]}
        lede="Bahasa, framework, dan perangkat yang menopang alur kerja gw sehari-hari."
      />
      <div className="tech-stats">
        {angka.map((a, i) => (
          <motion.div key={a.label} className="tech-stat" {...muncul} transition={{ ...muncul.transition, delay: i * 0.08 }}>
            <strong><CountUp to={a.nilai} suffix={a.akhir} /></strong>
            <span>{a.label}</span>
          </motion.div>
        ))}
      </div>
      <motion.div className="tech-loops" {...muncul}>
        <p className="loop-label">Bahasa dan framework</p>
        <LogoLoop items={TECH_INTI} duration={34} />
        <p className="loop-label">Perangkat dan layanan</p>
        <LogoLoop items={TECH_ALAT} duration={40} reverse />
      </motion.div>
    </section>
  );
}

function LapisanPengalaman() {
  return (
    <section className="layer" id="experience" data-layer="Batuan Induk" data-depth="85">
      <LayerHead
        no="03" lapisan="Batuan Induk" kedalaman={85}
        judul={[{ text: 'Peng' }, { text: 'alaman', em: true, nempel: true }]}
        lede="Pengalaman praktis di industri, pengembangan game, dan wirausaha digital."
      />
      <ScrollStack
        items={PENGALAMAN}
        render={(p, i) => (
          <article className="exp-card">
            <div className="exp-head">
              <span className="exp-no">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="stratum-kind">{p.jenis}</p>
                <p className="stratum-place">{p.tempat}</p>
              </div>
            </div>
            <div className="exp-body">
              <h3 className="stratum-title">{p.judul}</h3>
              <p>{p.isi.map((bagian, k) => (typeof bagian === 'string' ? bagian : <strong key={k}>{bagian.b}</strong>))}</p>
            </div>
            <ul className="stratum-tags">{p.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          </article>
        )}
      />
    </section>
  );
}

function LapisanPendidikan() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const garis = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section className="layer" id="pendidikan" data-layer="Fondasi" data-depth="140">
      <LayerHead
        no="04" lapisan="Fondasi" kedalaman={140}
        judul={[{ text: 'Pen' }, { text: 'didikan', em: true, nempel: true }]}
        lede="Dari vokasi ke sarjana sistem informasi."
      />
      <ol className="edu-line" ref={ref}>
        <span className="edu-track" aria-hidden="true">
          <motion.span className="edu-fill" style={{ scaleY: reduce ? 1 : garis }} />
        </span>
        {PENDIDIKAN.map((e, i) => (
          <motion.li
            key={e.nama}
            className={'edu-item' + (e.sekarang ? ' is-current' : '')}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="edu-node" aria-hidden="true"></span>
            <div className="edu-card glare">
              <p className="core-kind">{e.jenis} {e.sekarang && <span className="core-now">Sekarang</span>}</p>
              <h3 className="core-title">{e.nama}</h3>
              <p className="core-desc">{e.jurusan}</p>
              <ul className="stratum-tags">{e.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

function LapisanKontak() {
  const [aktif, setAktif] = useState(false);

  const salin = () => {
    const selesai = () => window.showToast && window.showToast('Email ' + EMAIL + ' berhasil disalin');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(selesai).catch(() => { window.location.href = 'mailto:' + EMAIL; });
    } else {
      window.location.href = 'mailto:' + EMAIL;
    }
  };

  return (
    <section className="layer layer--spring" id="contact" data-layer="Mata Air" data-depth="200">
      <div className="spring-glow" aria-hidden="true"></div>
      <LayerHead
        no="05" lapisan="Mata Air" kedalaman={200} besar
        judul={[{ text: 'Ada ide?' }, { text: 'Ayo ngobrol.', em: true }]}
        lede="Terbuka buat kolaborasi, proyek freelance, atau sekadar diskusi soal mobile, bot, dan AI."
      />
      <motion.p className="spring-status" {...muncul}>
        <span className="status-dot" aria-hidden="true"></span>
        <ShinyText>Terbuka untuk kolaborasi</ShinyText>
      </motion.p>
      <ClickSpark>
        <motion.button
          {...muncul}
          className="spring-mail"
          type="button"
          onClick={salin}
          onMouseEnter={() => setAktif(true)}
          onMouseLeave={() => setAktif(false)}
          onFocus={() => setAktif(true)}
          onBlur={() => setAktif(false)}
        >
          <span className="sm-label">Email, klik untuk salin</span>
          <span className="sm-address"><DecryptedText text={EMAIL} active={aktif} speed={26} /></span>
          <span className="sm-icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
          </span>
        </motion.button>
      </ClickSpark>
      <ul className="spring-links">
        {KONTAK.map((k, i) => (
          <motion.li key={k.nama} {...muncul} transition={{ ...muncul.transition, delay: i * 0.08 }}>
            <Magnet strength={0.18}>
              <a href={k.url} target="_blank" rel="noopener noreferrer">
                <span className="sl-name">{k.nama}</span>
                <span className="sl-handle">{k.handle}</span>
                <span className="sl-arrow" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M8 7h9v9" /></svg>
                </span>
              </a>
            </Magnet>
          </motion.li>
        ))}
      </ul>
      <footer className="realm-footer">
        <span>&copy; 2026 Rhafadarma Nakaula</span>
        <span>241091700657, 05SISP009</span>
        <a href="#home" className="back-to-surface">Kembali ke permukaan</a>
      </footer>
    </section>
  );
}

function PenunjukKedalaman() {
  const [tampil, setTampil] = useState(false);
  const [nilai, setNilai] = useState(0);
  const [label, setLabel] = useState('Permukaan');
  const [isi, setIsi] = useState(0);

  useEffect(() => {
    const realm = document.getElementById('undergroundRealm');
    const lapisan = Array.from(document.querySelectorAll('.layer[data-depth]'));
    const terdalam = Math.max(...lapisan.map((l) => +l.dataset.depth));
    let antri = false;

    const hitung = () => {
      antri = false;
      const r = realm.getBoundingClientRect();
      const vh = window.innerHeight;
      const terlihat = r.top < vh * 0.6 && r.bottom > vh * 0.4;
      setTampil(terlihat);
      if (!terlihat) return;
      const garis = vh * 0.45;
      let sekarang = null;
      let berikut = null;
      for (let i = 0; i < lapisan.length; i++) {
        if (lapisan[i].getBoundingClientRect().top <= garis) {
          sekarang = lapisan[i];
          berikut = lapisan[i + 1] || null;
        }
      }
      let dalam = 0;
      let nama = 'Permukaan';
      if (sekarang) {
        const d0 = +sekarang.dataset.depth;
        nama = sekarang.dataset.layer;
        if (berikut) {
          const a = sekarang.getBoundingClientRect().top;
          const b = berikut.getBoundingClientRect().top;
          const t = Math.min(1, Math.max(0, (garis - a) / (b - a)));
          dalam = d0 + (+berikut.dataset.depth - d0) * t;
        } else {
          dalam = d0;
        }
      } else {
        const t = Math.min(1, Math.max(0, (vh - r.top) / vh));
        dalam = (+lapisan[0].dataset.depth) * t;
      }
      setNilai(Math.round(dalam));
      setLabel(nama);
      setIsi(dalam / terdalam);
    };

    const saatScroll = () => {
      if (!antri) {
        antri = true;
        requestAnimationFrame(hitung);
      }
    };
    window.addEventListener('scroll', saatScroll, { passive: true });
    window.addEventListener('resize', hitung);
    hitung();
    return () => {
      window.removeEventListener('scroll', saatScroll);
      window.removeEventListener('resize', hitung);
    };
  }, []);

  return (
    <aside className={'depth-gauge' + (tampil ? ' is-visible' : '')} aria-hidden="true">
      <span className="dg-value">&minus;{nilai} m</span>
      <span className="dg-track"><span className="dg-fill" style={{ transform: 'scaleY(' + isi.toFixed(3) + ')' }}></span></span>
      <span className="dg-label">{label}</span>
    </aside>
  );
}

export default function Realm() {
  return (
    <div className="subterranean-realm" id="undergroundRealm">
      <div className="subterranean-texture" aria-hidden="true"></div>
      <PenunjukKedalaman />
      <LapisanProyek />
      <LapisanTech />
      <LapisanPengalaman />
      <LapisanPendidikan />
      <LapisanKontak />
    </div>
  );
}
