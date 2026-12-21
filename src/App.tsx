import { useEffect, useState } from 'react';
import { CATEGORY_LABEL, GALLERY } from './data/projects';
import { CONTACT, SERVICES } from './data/site';

const NAV = [
  { href: '#art', label: 'ART', color: '#FF6B61' },
  { href: '#lab', label: 'LAB', color: '#2BB3A0' },
  { href: '#play', label: 'PLAY', color: '#7C68B8' },
  { href: '#gallery', label: '갤러리' },
  { href: '#contact', label: '문의' },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-in">
        <a href="#top" className="brand" aria-label="ART LAB PLAY 처음으로">
          <img src="images/logo.png" alt="ALP · ART LAB PLAY" />
        </a>
        <nav className="nav" aria-label="주요 메뉴">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} style={n.color ? { ['--c' as string]: n.color } : undefined} className={n.color ? 'nav-brand' : ''}>
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-deco" aria-hidden="true">
        <span className="dot dot-a" />
        <span className="dot dot-l" />
        <span className="dot dot-p" />
      </div>
      <div className="container hero-in">
        <p className="eyebrow">
          <b className="c-art">ART</b> · <b className="c-lab">LAB</b> · <b className="c-play">PLAY</b>
        </p>
        <h1>
          <span className="c-art">예술</span>로 만들고, <span className="c-lab">기술</span>로 풀고,
          <br />
          <span className="c-play">놀이</span>로 전합니다.
        </h1>
        <p className="hero-sub">
          체험부스·마술공연부터 디자인·홈페이지, 앱·게임 제작까지
          <br className="pc-only" /> — 아트랩플레이(ART_LAB_PLAY)
        </p>
        <div className="hero-cta">
          <a className="btn btn-dark" href="#gallery">
            작업물 보기
          </a>
          <a className="btn btn-line" href="#contact">
            문의하기
          </a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services" aria-label="3대 사업">
      <div className="container cards">
        {SERVICES.map((s) => (
          <article key={s.id} id={s.id} className="card" style={{ ['--c' as string]: s.color, ['--soft' as string]: s.soft }}>
            <header className="card-head">
              <span className="card-letter" aria-hidden="true">
                {s.letter}
              </span>
              <div>
                <h2>
                  {s.name} <small>{s.sub}</small>
                </h2>
                <p>{s.lead}</p>
              </div>
            </header>
            <ul className="card-list">
              {s.items.map((it) => (
                <li key={it.title}>
                  <div className="item-title">
                    <strong>{it.title}</strong>
                    {it.soon && <span className="badge-soon">준비 중</span>}
                  </div>
                  <p>{it.desc}</p>
                  {it.link && (
                    <a className="item-link" href={it.link.href} target="_blank" rel="noopener">
                      {it.link.label} ↗
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? o : (o + 1) % GALLERY.length));
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? o : (o - 1 + GALLERY.length) % GALLERY.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <section className="section tint" id="gallery">
      <div className="container">
        <div className="sec-head">
          <p className="kicker">GALLERY</p>
          <h2>현장 갤러리</h2>
          <p className="sec-desc">행사장에서 직접 만난 순간들입니다.</p>
        </div>
        <ul className="gallery">
          {GALLERY.map((g, i) => (
            <li key={g.src} className={g.featured ? 'featured' : ''}>
              <button className="g-item" onClick={() => setOpen(i)} aria-label={`${g.caption} 크게 보기`}>
                <img src={g.src} alt={g.alt} loading="lazy" />
                <span className={`g-tag tag-${g.category}`}>{CATEGORY_LABEL[g.category]}</span>
                <span className="g-cap">{g.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={GALLERY[open].caption} onClick={() => setOpen(null)}>
          <img src={GALLERY[open].src} alt={GALLERY[open].alt} />
          <p>{GALLERY[open].caption}</p>
          <button className="lb-close" aria-label="닫기">
            ✕
          </button>
        </div>
      )}
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
    } catch {
      const t = document.createElement('textarea');
      t.value = CONTACT.email;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact">
          <div>
            <p className="kicker">CONTACT</p>
            <h2>함께 만들 일이 있다면</h2>
            <p className="contact-desc">체험부스·공연 섭외, 디자인·홈페이지, 앱 제작 문의 모두 이메일로 편하게 보내 주세요.</p>
          </div>
          <div className="mail-box">
            <span className="mail-label">공식 이메일</span>
            <button className="mail-addr" onClick={copy} aria-label={`${CONTACT.email} 복사하기`}>
              {CONTACT.email}
            </button>
            <div className="mail-actions">
              <button className="btn btn-line sm" onClick={copy}>
                {copied ? '복사했어요 ✓' : '주소 복사'}
              </button>
              <a className="btn btn-dark sm" href={`mailto:${CONTACT.email}`}>
                메일 보내기
              </a>
            </div>
            <p className="toast" role="status" aria-live="polite">
              {copied ? '이메일 주소를 복사했어요.' : ''}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <img className="footer-logo" src="images/logo.png" alt="ALP · ART LAB PLAY" />
        <div className="footer-info">
          <p>
            <span>운영: {CONTACT.operator}</span>
            <i aria-hidden="true">|</i>
            <span>활동 지역: {CONTACT.region}</span>
            <i aria-hidden="true">|</i>
            <span>
              이메일: <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </span>
          </p>
          <p className="footer-links">
            <a href={CONTACT.privacyUrl}>개인정보처리방침</a>
          </p>
          <p className="copy">© {new Date().getFullYear()} ART LAB PLAY. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
