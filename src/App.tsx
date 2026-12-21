import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { CATEGORY_LABEL, GALLERY_PREVIEW, PAINTING_PHOTOS, STAGE_PHOTOS, STAMP_PHOTOS, LAB_WORKS, type Photo, type WorkGroup } from './data/photos';
import {
  ART_STEPS,
  CONTACT,
  FAQ,
  PLAY_INFO,
  PROCESS,
  QFAIR_STEPS,
  SERVICES,
  mailto,
  serviceById,
  type Service,
} from './data/site';
import { SCHEDULE, SCHEDULE_TITLE } from './data/schedule';

/* ---------- 해시 라우터: #/  #/art  #/lab  #/play  #/gallery  #/contact ---------- */
type Route = 'home' | 'art' | 'lab' | 'play';
const SECTIONS = ['gallery', 'contact'] as const;

function parseHash() {
  const seg = window.location.hash.replace(/^#\/?/, '').split(/[/?]/)[0];
  if (seg === 'art' || seg === 'lab' || seg === 'play') return { route: seg as Route, section: null };
  if ((SECTIONS as readonly string[]).includes(seg)) return { route: 'home' as Route, section: seg };
  return { route: 'home' as Route, section: null };
}

function useHashRoute() {
  const [state, setState] = useState(parseHash);
  useEffect(() => {
    const on = () => setState(parseHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    if (state.section) {
      requestAnimationFrame(() => document.getElementById(state.section!)?.scrollIntoView({ behavior: 'smooth' }));
    } else {
      window.scrollTo(0, 0);
    }
  }, [state]);
  return state;
}

const themeVars = (s: Service) => ({ ['--c' as string]: s.color, ['--soft' as string]: s.soft }) as CSSProperties;

/* ---------- 공통 ---------- */
function Header({ route, section }: { route: Route; section: string | null }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const nav = [
    ...SERVICES.map((s) => ({ href: `#/${s.id}`, label: s.name, color: s.color, active: route === s.id })),
    { href: '#/gallery', label: '갤러리', active: section === 'gallery' },
    { href: '#/contact', label: '문의', active: section === 'contact' },
  ];
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-in">
        <a href="#/" className="brand" aria-label="ART LAB PLAY 홈">
          <img src="images/logo.png" alt="ALP · ART LAB PLAY" />
        </a>
        <nav className="nav" aria-label="주요 메뉴">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={n.active ? 'page' : undefined}
              style={'color' in n ? ({ ['--c' as string]: n.color } as CSSProperties) : undefined}
              className={`${'color' in n ? 'nav-brand' : ''} ${n.active ? 'active' : ''}`}
            >
              {n.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-in">
        <img className="footer-logo" src="images/logo.png" alt="ALP · ART LAB PLAY" />
        <div className="footer-info">
          <p>
            <span>{CONTACT.operator}</span>
            <i aria-hidden="true">|</i>
            <span>활동 지역: {CONTACT.region}</span>
            <i aria-hidden="true">|</i>
            <span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </span>
            <i aria-hidden="true">|</i>
            <span className="footer-links">
              <a href={CONTACT.privacyUrl}>개인정보처리방침</a>
            </span>
          </p>
          <p className="copy">© {new Date().getFullYear()} ART LAB PLAY. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function SecHead({ kicker, title, desc }: { kicker: string; title: string; desc?: string }) {
  return (
    <div className="sec-head">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {desc && <p className="sec-desc">{desc}</p>}
    </div>
  );
}

function Lightbox({ photos, index, onClose, onMove }: { photos: Photo[]; index: number; onClose: () => void; onMove: (i: number) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onMove((index + 1) % photos.length);
      if (e.key === 'ArrowLeft') onMove((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, photos.length, onClose, onMove]);
  const p = photos[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={p.caption} onClick={onClose}>
      <img src={p.src} alt={p.alt} />
      <p>{p.caption}</p>
      <button className="lb-close" aria-label="닫기">
        ✕
      </button>
    </div>
  );
}

/** 사진 그리드: 클릭하면 크게 보기 */
function PhotoGrid({ photos, cols, showTag = false, className = '' }: { photos: Photo[]; cols: number; showTag?: boolean; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  if (!photos.length) return null;
  return (
    <>
      <ul className={`pgrid ${className}`} style={{ ['--cols' as string]: cols } as CSSProperties}>
        {photos.map((g, i) => (
          <li key={g.src} className={g.ratio}>
            <button className="g-item" onClick={() => setOpen(i)} aria-label={`${g.caption} 크게 보기`}>
              <img src={g.src} alt={g.alt} loading="lazy" />
              {showTag && <span className={`g-tag tag-${g.category}`}>{CATEGORY_LABEL[g.category]}</span>}
              <span className="g-cap">{g.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onMove={setOpen} />}
    </>
  );
}

/** 디자인 작업물: 잘리지 않게 원본 비율 그대로, 클릭하면 크게 보기 */
function WorksGrid({ group }: { group: WorkGroup }) {
  const [open, setOpen] = useState<number | null>(null);
  if (!group.items.length) return null;
  return (
    <div className="works-group">
      <div className="works-head">
        <h3>{group.title}</h3>
        <p>{group.desc}</p>
      </div>
      <ul className={`works ${group.shape}`}>
        {group.items.map((w, i) => (
          <li key={w.src}>
            <button className="work-item" onClick={() => setOpen(i)} aria-label={`${w.caption} 크게 보기`}>
              <img src={w.src} alt={w.alt} loading="lazy" />
            </button>
            <p className="work-cap">{w.caption}</p>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox photos={group.items} index={open} onClose={() => setOpen(null)} onMove={setOpen} />}
    </div>
  );
}

function Steps({ steps, numbered = true }: { steps: { title: string; desc: string; icon?: string }[]; numbered?: boolean }) {
  return (
    <ol className={`steps n${steps.length}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="step">
          <span className="step-no" aria-hidden="true">
            {numbered ? i + 1 : s.icon}
          </span>
          {!numbered && <span className="step-label">STEP {i + 1}</span>}
          <strong>{s.title}</strong>
          <p>{s.desc}</p>
        </li>
      ))}
    </ol>
  );
}

function CtaBox({ title, desc, label, subject }: { title: string; desc: string; label: string; subject: string }) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-box">
          <div>
            <h2>{title}</h2>
            <p>{desc}</p>
          </div>
          <a className="btn btn-theme lg" href={mailto(subject)}>
            {label}
          </a>
        </div>
      </div>
    </section>
  );
}

function PageHero({ s, title, desc }: { s: Service; title: ReactNode; desc: string }) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="crumb">
          <a href="#/">홈</a> <span aria-hidden="true">›</span> {s.name}
        </p>
        <div className="page-hero-in">
          <p className="page-kicker">
            {s.name} · {s.sub}
          </p>
          <h1>{title}</h1>
          <p className="page-desc">{desc}</p>
        </div>
      </div>
    </section>
  );
}

function ItemCards({ s }: { s: Service }) {
  return (
    <ul className={`items n${s.items.length}`}>
      {s.items.map((it) => (
        <li key={it.title} className="item-card">
          <strong>{it.title}</strong>
          <p>{it.desc}</p>
        </li>
      ))}
    </ul>
  );
}

/* ---------- 홈 ---------- */
function Home() {
  return (
    <>
      <section className="hero">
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
            체험부스·디자인·마술공연까지
            <br className="pc-only" /> — 현장에 즐거움을 더하는 아트랩플레이(ART_LAB_PLAY)
          </p>
        </div>
      </section>

      <section className="services" aria-label="3대 사업">
        <div className="container cards">
          {SERVICES.map((s) => (
            <a key={s.id} href={`#/${s.id}`} className="card" style={themeVars(s)}>
              <div className="card-head">
                <span className="card-letter" aria-hidden="true">
                  {s.letter}
                </span>
                <div>
                  <h2>
                    {s.name} <small>{s.sub}</small>
                  </h2>
                  <p>{s.lead}</p>
                </div>
              </div>
              <ul className="card-list">
                {s.items.map((it) => (
                  <li key={it.title}>{it.title}</li>
                ))}
              </ul>
              <span className="card-more">
                자세히 보기 <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="section-sm schedule-sec">
        <div className="container narrow">
          <SecHead kicker="SCHEDULE" title={SCHEDULE_TITLE} />
          <ul className="schedule">
            {SCHEDULE.map((e) => {
              const s = serviceById(e.category);
              return (
                <li key={`${e.date}-${e.place}`} className={e.status}>
                  <a href={`#/${e.category}`} className="sch-card" style={themeVars(s)}>
                    <span className="sch-date">
                      <b>{e.date}</b>
                      <small>({e.weekday})</small>
                    </span>
                    <span className="sch-body">
                      <span className="sch-tags">
                        <span className="sch-tag">{s.name}</span>
                        {e.status === 'done' && <span className="sch-done">완료</span>}
                      </span>
                      <strong>{e.place}</strong>
                      <span className="sch-title">{e.title}</span>
                    </span>
                    <span className="sch-go" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="section tint">
        <div className="container">
          <SecHead kicker="PROCESS" title="진행 절차" desc="문의부터 마무리까지 네 단계면 충분해요." />
          <Steps steps={PROCESS} />
        </div>
      </section>

      <section className="section">
        <div className="container narrow">
          <SecHead kicker="FAQ" title="자주 묻는 질문" />
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>
                  <span>{f.q}</span>
                  <i aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section tint" id="gallery">
        <div className="container">
          <SecHead kicker="GALLERY" title="현장 갤러리" desc="행사장에서 직접 만난 순간들입니다." />
          <PhotoGrid photos={GALLERY_PREVIEW} cols={4} showTag className="mixed" />
        </div>
      </section>

      <Contact />
    </>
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
            <p className="contact-desc">체험부스·공연 섭외, 디자인·홈페이지 문의 모두 이메일로 편하게 보내 주세요.</p>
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
              <a className="btn btn-dark sm" href={mailto('문의')}>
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

/* ---------- ART ---------- */
function ArtPage() {
  const s = serviceById('art');
  return (
    <div className="page" style={themeVars(s)}>
      <PageHero
        s={s}
        title={
          <>
            그리고, 찍고, <span className="c-theme">직접 만드는</span> 체험부스
          </>
        }
        desc="페이스페인팅·타투 스티커와 나만의 도장 만들기로 행사장에 아이들의 웃음을 더합니다."
      />
      <section className="section-sm">
        <div className="container">
          <ItemCards s={s} />
        </div>
      </section>
      <section className="section tint">
        <div className="container">
          <SecHead kicker="HOW IT WORKS" title="체험은 이렇게 진행돼요" />
          <Steps steps={ART_STEPS} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SecHead kicker="STAMP" title="나만의 도장 만들기" desc="시즌마다 새로운 캐릭터 도장을 준비합니다." />
          <PhotoGrid photos={STAMP_PHOTOS} cols={STAMP_PHOTOS.length === 1 ? 1 : 2} className={`wide-grid ${STAMP_PHOTOS.length === 1 ? "single" : ""}`} />
        </div>
      </section>
      <section className="section tint">
        <div className="container">
          <SecHead kicker="FACE PAINTING" title="페이스페인팅 · 타투 스티커" desc="볼과 손등에 그리는 시즌 도안" />
          <PhotoGrid photos={PAINTING_PHOTOS} cols={4} />
        </div>
      </section>
      <CtaBox title="행사에 체험부스가 필요하신가요?" desc="날짜, 지역, 예상 인원을 보내 주시면 맞춤 구성을 안내해 드립니다." label="체험부스 문의하기" subject="체험부스 문의" />
    </div>
  );
}

/* ---------- LAB ---------- */
function LabPage() {
  const s = serviceById('lab');
  return (
    <div className="page" style={themeVars(s)}>
      <PageHero
        s={s}
        title={
          <>
            보기 좋고 <span className="c-theme">쓰기 쉬운</span> 디자인과 행사 도구
          </>
        }
        desc="안내판·가격표 디자인부터 원페이지 홈페이지, 현장 대기 관리 시스템까지 행사 운영에 필요한 것을 만듭니다."
      />
      <section className="section-sm">
        <div className="container">
          <ItemCards s={s} />
        </div>
      </section>
      <section className="section-sm">
        <div className="container">
          <SecHead kicker="PORTFOLIO" title="디자인 작업물" desc="사진을 누르면 크게 볼 수 있어요." />
          {LAB_WORKS.map((g) => (
            <WorksGrid key={g.key} group={g} />
          ))}
        </div>
      </section>
      <section className="section tint">
        <div className="container">
          <SecHead kicker="Q-FAIR" title="QR 대기 시스템 Q-Fair" desc="줄 서지 않고 기다리는 현장, 이렇게 움직여요." />
          <Steps steps={QFAIR_STEPS} numbered={false} />
        </div>
      </section>
      <CtaBox title="디자인이나 홈페이지가 필요하신가요?" desc="행사 성격과 원하는 결과물을 알려 주시면 맞춤으로 제안해 드립니다." label="디자인·홈페이지 문의하기" subject="디자인·홈페이지 문의" />
    </div>
  );
}

/* ---------- PLAY ---------- */
function PlayPage() {
  const s = serviceById('play');
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="page" style={themeVars(s)}>
      <PageHero
        s={s}
        title={
          <>
            모두가 <span className="c-theme">함께 웃는</span> 참여형 마술공연
          </>
        }
        desc="어린이집·유치원부터 가족 행사, 야외 축제까지 관객이 함께 만드는 마술·풍선 공연을 펼칩니다."
      />
      <section className="section-sm">
        <div className="container">
          <ItemCards s={s} />
          {STAGE_PHOTOS.length > 0 && (
            <div className={`stage n${STAGE_PHOTOS.length}`}>
              {STAGE_PHOTOS.map((p, i) => (
                <button key={p.src} className="stage-item" onClick={() => setOpen(i)} aria-label={`${p.caption} 크게 보기`}>
                  <img src={p.src} alt={p.alt} />
                  <span className="g-cap">{p.caption}</span>
                </button>
              ))}
            </div>
          )}
          {open !== null && <Lightbox photos={STAGE_PHOTOS} index={open} onClose={() => setOpen(null)} onMove={setOpen} />}
        </div>
      </section>
      <section className="section tint">
        <div className="container">
          <SecHead kicker="SHOW GUIDE" title="공연 구성 안내" />
          <ul className="info-cards">
            {PLAY_INFO.map((p) => (
              <li key={p.title}>
                <strong>{p.title}</strong>
                <p>{p.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBox title="공연 섭외를 원하시나요?" desc="행사 날짜, 장소, 관객 연령을 알려 주시면 맞춤 공연을 안내해 드립니다." label="공연 섭외 문의하기" subject="마술공연 섭외 문의" />
    </div>
  );
}

export default function App() {
  const { route, section } = useHashRoute();
  return (
    <>
      <Header route={route} section={section} />
      <main key={route}>
        {route === 'art' ? <ArtPage /> : route === 'lab' ? <LabPage /> : route === 'play' ? <PlayPage /> : <Home />}
      </main>
      <Footer />
    </>
  );
}
