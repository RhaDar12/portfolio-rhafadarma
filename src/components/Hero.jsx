const NAV = [
  ['home', 'Home'],
  ['portofolio', 'Portofolio'],
  ['tech', 'Tech'],
  ['experience', 'Experience'],
  ['pendidikan', 'Pendidikan'],
  ['contact', 'Contact']
];

const GITHUB_PATH = 'M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z';

export function CloudLoader() {
  return (
    <div className="cloud-loader-overlay" id="cloudLoader">
      <div className="cloud-mist-bg"></div>
      <div className="cloud-vignette"></div>
      <div className="cloud-curtain-container" id="cloudCurtain">
        <img src="assets/clouds/cloud_1.png" className="real-cloud-layer cloud-top" id="cLayerTop" alt="" />
        <img src="assets/clouds/cloud_2.png" className="real-cloud-layer cloud-left-wing" id="cLayerLeft" alt="" />
        <img src="assets/clouds/cloud_3.png" className="real-cloud-layer cloud-right-wing" id="cLayerRight" alt="" />
        <img src="assets/clouds/cloud_4.png" className="real-cloud-layer cloud-center-deep" id="cLayerCenter" alt="" />
        <img src="assets/clouds/cloud_1.png" className="real-cloud-layer cloud-bottom-rising" id="cLayerBottom" alt="" />
      </div>
      <div className="cloud-loader-center" id="cloudLoaderCenter">
        <div className="loader-minimal-wrap">
          <div className="loader-progress-bar">
            <div className="loader-progress-fill" id="loaderFill"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  return (
    <header className="nav-outer" id="mainHeader">
      <nav className="pill-nav-haven light-glass" id="pillNav">
        <div className="nav-center" id="navCenter">
          <div className="nav-indicator-glide" id="navIndicator"></div>
          {NAV.map(([id, label], i) => (
            <a key={id} href={'#' + id} className={'nav-link' + (i === 0 ? ' is-active' : '')}>{label}</a>
          ))}
        </div>
        <div className="nav-right">
          <button className="nav-menu-toggle" id="navMenuToggle" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="mobileMenu">
            <span></span><span></span><span></span>
          </button>
          <a href="https://github.com/RhaDar12" target="_blank" rel="noopener noreferrer" className="btn-nav-glass" title="Kunjungi GitHub">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={GITHUB_PATH} /></svg>
            <span>GitHub</span>
          </a>
        </div>
      </nav>
      <div className="mobile-menu-panel" id="mobileMenu" hidden>
        {NAV.map(([id, label]) => (
          <a key={id} href={'#' + id} className="mobile-menu-link">{label}</a>
        ))}
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <>
      <section className="dive-container" id="dive">
        <canvas id="diveCanvas" className="dive-canvas"></canvas>
        <div className="hero-sky-clouds" id="heroSkyClouds"></div>
        <div className="hero-light-particles" id="heroLightParticles"></div>
        <div className="dive-particles" id="diveParticles"></div>
        <div className="dive-vignette-overlay" id="diveVignette"></div>
        <div className="dive-earth-overlay" id="diveEarthOverlay"></div>

        <div className="hero-section" id="home">
          <div className="hero-triptych-grid">
            <div className="hero-col-left" id="heroColLeft">
              <p className="hero-greeting-text">Halo, let me introduce myself,</p>
              <h1 className="hero-name-heading">
                <span>RHAFA DARMA</span>
                <span className="name-gradient">NAKAULA</span>
              </h1>
              <p className="hero-role-tag">
                <span className="role-point"></span>
                Mobile &amp; Software Developer
              </p>
              <div className="hero-btn-row">
                <a href="#portofolio" className="btn-glass-primary">
                  <span>Mulai Jelajah</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </a>
                <a href="#contact" className="btn-glass-secondary">Hubungi Saya</a>
              </div>
            </div>

            <div className="hero-col-center" id="heroColCenter">
              <div className="armor-reveal-wrapper" id="armorRevealWrapper">
                <div className="armor-reveal-card" id="armorRevealCard" title="Arahkan kursor dan klik untuk tukar layer">
                  <img src="assets/Armor.png?v=2.1" alt="Rhafa Darma dengan armor" className="armor-img armor-img--1" id="armorImg1" width="368" height="373" draggable="false" />
                  <img src="assets/ArmorMuka.png?v=2.1" alt="Rhafa Darma" className="armor-img armor-img--2" id="armorImg2" width="368" height="373" draggable="false" />
                  <div className="armor-spotlight-ring" id="armorSpotlightRing"></div>
                </div>
              </div>
            </div>

            <div className="hero-col-right" id="heroColRight">
              <div className="about-clean-content">
                <div className="about-card-top">
                  <span className="about-badge-label">About Me</span>
                </div>
                <h3 className="about-card-title">Pengembang Perangkat Lunak</h3>
                <p className="about-card-body">
                  Pengembang perangkat lunak yang antusias merancang antarmuka bersih, membangun aplikasi mobile berbasis <strong>Flutter</strong>, automasi bot <strong>Node.js</strong>, dan arsitektur protokol <strong>Model Context Protocol (MCP)</strong>.
                </p>
                <div className="about-mini-stats">
                  <div className="mini-stat-cell">
                    <span className="m-stat-val">16+</span>
                    <span className="m-stat-lbl">Tech Tools</span>
                  </div>
                  <div className="mini-stat-cell">
                    <span className="m-stat-val">4</span>
                    <span className="m-stat-lbl">Proyek Publik</span>
                  </div>
                </div>
                <div className="about-tags-row">
                  <span className="leaf-chip">Clean Code</span>
                  <span className="leaf-chip">Mobile UI</span>
                  <span className="leaf-chip">Bot Scripting</span>
                  <span className="leaf-chip">AI Protocol</span>
                </div>
              </div>
            </div>
          </div>

          <div className="scroll-dive-prompt" id="scrollDivePrompt">
            <div className="dive-mouse-icon"><span className="dive-wheel"></span></div>
            <span className="dive-prompt-text">Scroll untuk menyelam ke dalam bumi</span>
          </div>
        </div>
      </section>

      <div className="grass-paralax-transition" id="grassTransition">
        <div className="grass-layer grass-back"></div>
        <div className="grass-layer grass-mid"></div>
        <div className="grass-layer grass-front"></div>
      </div>
    </>
  );
}
