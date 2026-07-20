import { useState, useEffect, useRef, useCallback } from 'react';

/* =====================================================
   DATA
   ===================================================== */
const TIPS = [
  {
    id: 1,
    icon: '🧊',
    title: 'Keep a Cool Head',
    body: 'Misleading posts are designed to make you react fast — under emotion.\n\nBefore liking or sharing, pause. Step back.\n\nIt can wait. For sure.',
  },
  {
    id: 2,
    icon: '🔍',
    title: 'Read Between the Lines',
    body: 'A URL with a typo? Broken links? A post from 2015 that resurfaced? A company with no email, no phone, no address?\n\nHm. That\'s suspicious.\n\nPay attention to details — they\'re clues.',
  },
  {
    id: 3,
    icon: '🕵️',
    title: 'Go to the Source',
    body: 'How much do you trust Goldbar_32? Or that media outlet that came out of nowhere?\n\nAlways check who is sharing and where the facts come from.\n\nA "specialist" you can\'t find online? Big red flag.',
  },
  {
    id: 4,
    icon: '🖼️',
    title: 'Be Wary of Images',
    body: 'Fake images have become (nearly) undetectable.\n\nDon\'t bother counting fingers. Do a reverse image search to find the source.\n\nBut note: a real image can still be cropped or taken out of context.',
  },
  {
    id: 5,
    icon: '📡',
    title: 'Cross-Check Info',
    body: 'If a story is real, multiple outlets will likely cover it.\n\nDo you doubt some content? Check if credible sources have picked it up — or debunked it.\n\nFind nothing? Red flag.',
  },
  {
    id: 6,
    icon: '🌐',
    title: 'Look Beyond Your Feed',
    body: 'Yes, your algorithm knows you well. But you have the right to take things into your own hands.\n\nExplore content beyond what\'s suggested to you. Visit new, varied, and reliable sources.\n\nIn short, let some fresh air in.',
  },
];

const SECTION_COLORS = [
  '#001429', '#001f40', '#00264d', '#001a33',
  '#100820', '#001429', '#00243d', '#001020',
];

/* =====================================================
   MAIN APP
   ===================================================== */
export default function MindSafeApp() {
  const [loaded, setLoaded] = useState(false);
  const [loadPercent, setLoadPercent] = useState(0);
  const [motionPaused, setMotionPaused] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [bgColor, setBgColor] = useState(SECTION_COLORS[0]);
  const [scrollProgress, setScrollProgress] = useState(0);

  const snapRef = useRef(null);
  const carouselRef = useRef(null);
  const ctaBtnRef = useRef(null);

  // ── Page Loader ─────────────────────────────────────
  useEffect(() => {
    let pct = 0;
    const interval = setInterval(() => {
      pct += Math.random() * 18 + 5;
      if (pct >= 100) {
        pct = 100;
        clearInterval(interval);
        setTimeout(() => {
          setLoaded(true);
          setTimeout(() => setHeroRevealed(true), 400);
        }, 400);
      }
      setLoadPercent(Math.min(Math.round(pct), 100));
    }, 80);
    return () => clearInterval(interval);
  }, []);

  // ── Scroll tracking ──────────────────────────────────
  useEffect(() => {
    const el = snapRef.current;
    if (!el) return;
    const handleScroll = () => {
      const totalScroll = el.scrollHeight - el.clientHeight;
      const progress = (el.scrollTop / totalScroll) * 100;
      setScrollProgress(progress);

      const sectionH = el.clientHeight;
      const idx = Math.round(el.scrollTop / sectionH);
      const clamped = Math.max(0, Math.min(idx, SECTION_COLORS.length - 1));
      setActiveSection(clamped);
      setBgColor(SECTION_COLORS[clamped]);
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Parallax clouds on mouse move ────────────────────
  useEffect(() => {
    const handleMouse = (e) => {
      if (motionPaused) return;
      const cx = (e.clientX / window.innerWidth - 0.5) * 2;
      const cy = (e.clientY / window.innerHeight - 0.5) * 2;
      document.querySelectorAll('.cloud[data-depth]').forEach((c) => {
        const d = parseFloat(c.dataset.depth) || 0.01;
        c.style.transform = `translate(${cx * d * 60}px, ${cy * d * 40}px)`;
      });
    };
    window.addEventListener('mousemove', handleMouse, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [motionPaused]);

  // ── Magnetic CTA ─────────────────────────────────────
  useEffect(() => {
    const btn = ctaBtnRef.current;
    if (!btn) return;
    const handleMove = (e) => {
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${dx * 0.35}px, ${dy * 0.35}px)`;
    };
    const handleLeave = () => {
      btn.style.transform = '';
    };
    btn.addEventListener('mousemove', handleMove);
    btn.addEventListener('mouseleave', handleLeave);
    return () => {
      btn.removeEventListener('mousemove', handleMove);
      btn.removeEventListener('mouseleave', handleLeave);
    };
  }, [loaded]);

  // ── Carousel drag ────────────────────────────────────
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    let startX = 0, scrollLeft = 0, isDragging = false;
    const onDown = (e) => {
      isDragging = true;
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
      el.classList.add('grabbing');
    };
    const onMove = (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      el.scrollLeft = scrollLeft - (x - startX);
    };
    const onUp = () => {
      isDragging = false;
      el.classList.remove('grabbing');
    };
    el.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      el.removeEventListener('mousedown', onDown);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [loaded]);

  // ── Navigation helpers ────────────────────────────────
  const scrollToSection = useCallback((idx) => {
    const el = snapRef.current;
    if (!el) return;
    el.scrollTo({ top: idx * el.clientHeight, behavior: 'smooth' });
  }, []);

  const scrollCarousel = useCallback((dir) => {
    const el = carouselRef.current;
    if (!el) return;
    const cardW = el.querySelector('.carousel-card')?.offsetWidth + 24 || 400;
    el.scrollBy({ left: dir * cardW, behavior: 'smooth' });
    setCarouselIndex((p) => Math.max(0, Math.min(TIPS.length - 1, p + dir)));
  }, []);

  const goToTip = useCallback((idx) => {
    const el = carouselRef.current;
    if (!el) return;
    const cardW = el.querySelector('.carousel-card')?.offsetWidth + 24 || 400;
    el.scrollTo({ left: idx * cardW, behavior: 'smooth' });
    setCarouselIndex(idx);
  }, []);

  const handleCTA = useCallback(() => {
    setCartCount((c) => c + 1);
    scrollToSection(7);
  }, [scrollToSection]);

  // ── Render ────────────────────────────────────────────
  return (
    <>
      {/* PAGE LOADER */}
      <div className={`page-loader${loaded ? ' hidden' : ''}`} role="progressbar"
           aria-valuenow={loadPercent} aria-valuemin={0} aria-valuemax={100}>
        <div className="loader-inner">
          <div className="loader-count">
            <span id="loader-percent">{loadPercent}</span>
            <span className="loader-sign">%</span>
          </div>
          <div className="loader-bar">
            <span className="loader-bar__fill" style={{ width: `${loadPercent}%` }} />
          </div>
        </div>
      </div>

      {/* DYNAMIC BACKGROUND */}
      <div className="gradient-bg" style={{ background: bgColor, transition: 'background 0.9s ease' }} />

      {/* NOISE OVERLAY */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* SCROLL PROGRESS */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      {/* MARQUEE BAR */}
      <div className="marquee-bar" aria-hidden="true">
        <div className={`marquee-track${motionPaused ? ' motion-paused' : ''}`}>
          {Array(8).fill(null).map((_, i) => (
            <span key={i}>Free shipping on orders over $35 &nbsp;•&nbsp; </span>
          ))}
        </div>
      </div>

      {/* HEADER */}
      <header className="site-header" role="banner">
        <a href="#" className="logo" aria-label="MindSafe — Back to top"
           onClick={(e) => { e.preventDefault(); scrollToSection(0); }}>
          Mind<span style={{ color: 'var(--color-accent)' }}>Safe</span>
        </a>
        <div className="header-right">
          <button
            className={`motion-toggle${motionPaused ? ' paused' : ''}`}
            onClick={() => setMotionPaused(p => !p)}
            aria-pressed={motionPaused}
            aria-label={motionPaused ? 'Resume animations' : 'Pause animations'}
            title={motionPaused ? 'Resume animations' : 'Pause animations'}
          >
            <svg className="icon-pause" width="29" height="27" viewBox="0 0 29 27" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="14.5" cy="12.75" r="11.75" stroke="#8DF4F8" strokeWidth="2" fill="none"/>
              <rect x="10.5" y="6.75" width="2.4" height="12" rx="0.9" fill="#8DF4F8"/>
              <rect x="16.1" y="6.75" width="2.4" height="12" rx="0.9" fill="#8DF4F8"/>
            </svg>
            <svg className="icon-play" width="29" height="27" viewBox="0 0 29 27" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="14.5" cy="12.75" r="11.75" stroke="#8DF4F8" strokeWidth="2" fill="none"/>
              <path d="M11 6.25 L21 12.75 L11 19.25 Z" fill="#8DF4F8"/>
            </svg>
          </button>
          <button className="cart-icon-btn" aria-label={`Cart — ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
                  onClick={handleCTA}>
            <svg width="29" height="27" viewBox="0 0 29 27" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1h4.5l2.8 14.5h14.4l3.3-10H8.3" stroke="#8DF4F8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="11" cy="23" r="2.5" fill="#8DF4F8"/>
              <circle cx="20" cy="23" r="2.5" fill="#8DF4F8"/>
            </svg>
            <span className={`cart-badge${cartCount > 0 ? ' has-items' : ''}`}>{cartCount}</span>
          </button>
        </div>
      </header>

      {/* FLOATING CLOUDS */}
      {['0.015','0.01','0.018','0.013'].map((depth, i) => (
        <div key={i}
          className={`cloud ${i % 2 === 0 ? 'cloud-left' : 'cloud-right'}`}
          data-depth={depth}
          aria-hidden="true"
          style={{ top: `${15 + i * 20}%`, opacity: motionPaused ? 0.1 : 0.18 }}>
          <svg viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:'100%'}}>
            <ellipse cx="200" cy="130" rx="180" ry="60" fill="white" opacity="0.8"/>
            <ellipse cx="120" cy="110" rx="90" ry="70" fill="white" opacity="0.9"/>
            <ellipse cx="280" cy="105" rx="100" ry="75" fill="white" opacity="0.85"/>
            <ellipse cx="200" cy="90" rx="120" ry="80" fill="white"/>
          </svg>
        </div>
      ))}

      {/* FLOATING CANDIES */}
      {!motionPaused && ['#8df4f8','#fff172','#ff6b6b','#a8ff78'].map((color, i) => (
        <div key={i} className={`candy candy-${i+1}`} aria-hidden="true">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="50" cy="55" rx="30" ry="38" fill={color} opacity="0.85"/>
            <ellipse cx="50" cy="55" rx="30" ry="38" fill="url(#g)" opacity="0.3"/>
            <ellipse cx="38" cy="38" rx="10" ry="14" fill="white" opacity="0.4"/>
            <defs>
              <linearGradient id="g" x1="20" y1="20" x2="80" y2="100">
                <stop stopColor="white" stopOpacity="0.6"/>
                <stop offset="1" stopColor={color} stopOpacity="0"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
      ))}

      {/* "NEW" BADGE */}
      <div className="nouveau-badge" aria-hidden="true">
        <div className="nouveau-badge-inner">
          <div className={`nouveau-star${motionPaused ? ' motion-paused' : ''}`}/>
          <span className="nouveau-text">NEW</span>
        </div>
      </div>

      {/* SECTION NAV DOTS */}
      <nav className="section-nav" aria-label="Section navigation">
        {SECTION_COLORS.map((_, i) => (
          <button key={i} className={`section-nav-dot${activeSection === i ? ' active' : ''}`}
                  onClick={() => scrollToSection(i)}
                  aria-label={`Go to section ${i + 1}`} />
        ))}
      </nav>

      {/* SNAP SCROLL CONTAINER */}
      <div className="snap-container" ref={snapRef} id="snap-container">

        {/* ── SECTION 1: HERO ── */}
        <section className="snap-section s-hero hero-section" id="section-hero">
          <div className="hero-content">
            <h1 className="hero-headline" id="headline">
              {['Put', 'Your', 'Mind', 'in', 'Safe', 'Mode'].map((word, i) => (
                <span key={i} className="word">
                  <span className="word-inner"
                        style={{
                          animation: heroRevealed
                            ? `wordReveal 0.6s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.08}s both`
                            : 'none'
                        }}>
                    {word}
                  </span>
                </span>
              ))}
            </h1>
            <p className={`hero-subtitle${heroRevealed ? ' revealed' : ''}`}>
              Introducing the very first natural supplement designed to boost critical thinking,
              powered by its proven Refluxine™ formula.
            </p>
          </div>
          <img
            src="/bottle.jpg"
            alt="MindSafe supplement bottle"
            className="bottle-visual"
            style={{ animation: motionPaused ? 'none' : undefined }}
          />
          <button
            className="arrow-btn"
            onClick={() => scrollToSection(1)}
            aria-label="Discover more"
            style={{ position: 'absolute', bottom: '3rem', zIndex: 5 }}
          >
            <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="22" fill="none" stroke="#fff172" strokeWidth="1.5"/>
              <path d="M24 14v18M16 26l8 8 8-8" fill="none" stroke="#fff172" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Discover</span>
          </button>
        </section>

        {/* ── SECTION 2: GUMMY HEADLINE ── */}
        <section className="snap-section s-gummy" id="section-gummy"
                 style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center' }}>
          <h2 className="gummy-headline" aria-label="1 GUMMY, 3 BENEFITS">
            <span className="gummy-line">
              <span className="gummy-number">1</span>
              <span className="gummy-word">GUMMY</span>
            </span>
            <span className="gummy-line">
              <span className="gummy-number">3</span>
              <span className="gummy-word" style={{ fontSize: '0.75em', color: 'var(--color-text-muted)' }}>benefits</span>
            </span>
          </h2>
          <img src="/candy.jpg" alt=""
            style={{ position:'absolute', width: 'clamp(80px,12vw,160px)', right:'8%', bottom:'20%', opacity:0.8, borderRadius:'50%', animation: motionPaused ? 'none' : 'float1 5s ease-in-out infinite' }} />
        </section>

        {/* ── SECTION 3: BENEFITS ── */}
        <section className="snap-section s-benefits benefits-section" id="section-benefits">
          <div className="benefits-list">
            <div className="benefit-item">
              <div className="benefit-icon">🧠</div>
              <h3 className="benefit-title">BOOSTS YOUR REASONING</h3>
            </div>
            <span className="benefit-separator" aria-hidden="true">+</span>
            <div className="benefit-item">
              <div className="benefit-icon">🎯</div>
              <h3 className="benefit-title">REGULATES YOUR EMOTIONS</h3>
            </div>
            <span className="benefit-separator" aria-hidden="true">+</span>
            <div className="benefit-item">
              <div className="benefit-icon">👁️</div>
              <h3 className="benefit-title">IMPROVES YOUR VIGILANCE</h3>
            </div>
          </div>
        </section>

        {/* ── SECTION 4: LARGE LOGO ── */}
        <section className="snap-section s-logo logo-section" id="section-logo"
                 style={{ overflow:'hidden', position:'relative' }}>
          <div className="logo-large-text" aria-hidden="true" style={{ animation: motionPaused ? 'none' : undefined }}>
            MIND<br/>SAFE
          </div>
          <div style={{
            position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:'1rem', zIndex:2
          }}>
            <p style={{ fontFamily:'var(--font-mono)', fontSize:'clamp(0.7rem,1.5vw,0.9rem)', letterSpacing:'0.3em', textTransform:'uppercase', color:'var(--color-accent)', opacity:0.8 }}>
              Natural • Clinically Formulated • Safe
            </p>
            <div style={{ display:'flex', gap:'2rem', marginTop:'1rem' }}>
              {['Refluxine™','Critical Boost™','MindClear™'].map((ing) => (
                <div key={ing} style={{
                  border:'1px solid rgba(141,244,248,0.2)', padding:'0.5rem 1.2rem',
                  borderRadius:'40px', fontFamily:'var(--font-mono)', fontSize:'0.7rem',
                  letterSpacing:'0.1em', color:'var(--color-text-muted)',
                  background:'rgba(141,244,248,0.05)'
                }}>{ing}</div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION 5: REVEAL ── */}
        <section className="snap-section s-reveal reveal-section" id="section-reveal">
          <div className="reveal-content">
            <h2 className="reveal-headline">
              SORRY TO BURST<br/>YOUR BUBBLE
            </h2>
            <p className="reveal-body">
              <strong>MindSafe doesn't exist.</strong>
              <br/><br/>
              But to develop your critical thinking and your vigilance about the information you consume,
              we invite you to dig into the following tips — all you like.
            </p>
            <button className="arrow-btn" onClick={() => scrollToSection(5)} aria-label="Discover the tips">
              <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <circle cx="24" cy="24" r="22" fill="none" stroke="#fff172" strokeWidth="1.5"/>
                <path d="M24 14v18M16 26l8 8 8-8" fill="none" stroke="#fff172" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              DISCOVER THE TIPS
            </button>
          </div>
        </section>

        {/* ── SECTION 6: TIPS INTRO ── */}
        <section className="snap-section s-tips-intro tips-intro-section" id="section-tips-intro">
          <div className="tips-number" aria-hidden="true">6</div>
          <div className="tips-intro-content">
            <h2 className="tips-title" id="tips-heading">TIPS</h2>
            <p className="tips-subtitle">to tell real from fake</p>
            <div className="tips-credit">
              <span>brought to you by</span>
              <span className="tips-credit-badge">MindSafe Initiative</span>
            </div>
            <button className="arrow-btn" onClick={() => scrollToSection(6)}
                    aria-label="Go to tips" style={{ marginTop:'2rem', justifyContent:'center', width:'100%' }}>
              <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <circle cx="24" cy="24" r="22" fill="none" stroke="#fff172" strokeWidth="1.5"/>
                <path d="M24 14v18M16 26l8 8 8-8" fill="none" stroke="#fff172" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </section>

        {/* ── SECTION 7: TIPS CAROUSEL ── */}
        <section className="snap-section s-carousel carousel-section" id="section-carousel"
                 aria-roledescription="carousel" aria-label="6 tips to tell real from fake">
          <div className="carousel-wrapper">
            <div className="carousel-track" ref={carouselRef} id="carousel-track">
              {TIPS.map((tip, idx) => (
                <article
                  key={tip.id}
                  className={`carousel-card${carouselIndex === idx ? ' active' : ''}`}
                  data-index={idx}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Tip ${tip.id} of ${TIPS.length}`}
                >
                  <span className="card-badge">TIP {String(tip.id).padStart(2,'0')}</span>
                  <div className="card-icon" aria-hidden="true">{tip.icon}</div>
                  <h3 className="card-title">{tip.title}</h3>
                  <p className="card-body">
                    {tip.body.split('\n').map((line, i) => (
                      line ? <span key={i}>{line}<br/></span> : <br key={i}/>
                    ))}
                  </p>
                </article>
              ))}
            </div>

            <div className="carousel-controls">
              <button className="carousel-arrow" id="carousel-prev" onClick={() => scrollCarousel(-1)}
                      disabled={carouselIndex === 0} aria-label="Previous tip">
                <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="24" cy="24" r="22" fill="none" stroke="#fff172" strokeWidth="1.5"/>
                  <path d="M28 14l-10 10 10 10" fill="none" stroke="#fff172" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>

              <div className="carousel-dots" role="tablist" aria-label="Tip navigation">
                {TIPS.map((_, i) => (
                  <button key={i} className={`dot${carouselIndex === i ? ' active' : ''}`}
                          role="tab" aria-selected={carouselIndex === i}
                          onClick={() => goToTip(i)} aria-label={`Go to tip ${i+1}`} />
                ))}
              </div>

              <button className="carousel-arrow" id="carousel-next" onClick={() => scrollCarousel(1)}
                      disabled={carouselIndex === TIPS.length - 1} aria-label="Next tip">
                <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="24" cy="24" r="22" fill="none" stroke="#fff172" strokeWidth="1.5"/>
                  <path d="M20 14l10 10-10 10" fill="none" stroke="#fff172" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            <div style={{ textAlign:'center', marginTop:'1rem' }}>
              <button className="arrow-btn" onClick={() => scrollToSection(7)} aria-label="Go to next section"
                      style={{ justifyContent:'center', opacity: carouselIndex === TIPS.length - 1 ? 1 : 0.4, transition:'opacity 0.3s' }}>
                <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="24" cy="24" r="22" fill="none" stroke="#fff172" strokeWidth="1.5"/>
                  <path d="M24 14v18M16 26l8 8 8-8" fill="none" stroke="#fff172" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* ── SECTION 8: FOOTER ── */}
        <section className="snap-section s-footer footer-section" id="section-footer">
          <div className="footer-content">
            <div className="footer-logo-text">MindSafe™</div>
            <div className="footer-body">
              <p>
                The idea behind this site was to help you navigate information smartly —
                especially in a world overloaded with it.
              </p>
              <br/>
              <p>
                Already knew these tips? Great! Share them with someone who might benefit.
              </p>
              <br/>
              <p>
                Stay curious. Stay critical. Stay <a href="#">safe</a>.
              </p>
            </div>
            <div className="footer-social">
              <span className="footer-social-label">Follow us!</span>
              <div className="footer-social-icons">
                <a href="#" className="social-icon" aria-label="Instagram" onClick={e=>e.preventDefault()}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </a>
                <a href="#" className="social-icon" aria-label="TikTok" onClick={e=>e.preventDefault()}>
                  <svg width="16" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.28 8.28 0 0 0 4.84 1.54V6.78a4.84 4.84 0 0 1-1.07-.09z"/>
                  </svg>
                </a>
                <a href="#" className="social-icon" aria-label="YouTube" onClick={e=>e.preventDefault()}>
                  <svg width="18" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.41 19c1.71.46 8.59.46 8.59.46s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 11.75a29 29 0 0 0-.46-5.33z"/>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="var(--color-bg-deep)"/>
                  </svg>
                </a>
                <a href="#" className="social-icon" aria-label="Facebook" onClick={e=>e.preventDefault()}>
                  <svg width="10" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                  </svg>
                </a>
              </div>
            </div>
            <div className="footer-bottom">
              © 2026 MindSafe Initiative • A project about critical thinking
            </div>
          </div>
        </section>

      </div>{/* end snap-container */}

      {/* FIXED CTA */}
      <div className="cta-fixed" id="cta-fixed">
        <button
          ref={ctaBtnRef}
          className="btn-cta"
          id="cta-btn"
          onClick={handleCTA}
          aria-label="Free sample — click to add"
          style={{ transition: 'transform 0.2s cubic-bezier(0.25,0.46,0.45,0.94), box-shadow 0.2s ease' }}
        >
          Free Sample
        </button>
      </div>
    </>
  );
}
