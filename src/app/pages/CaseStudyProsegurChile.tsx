import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router';
import { useLang, useTheme } from '../App';
import { CaseStudyNavigation } from '../components/CaseStudyNavigation';
import { Footer } from '../components/Footer';
import { Navbar } from '../components/Navbar';
import { prosegurChileCopy } from '../data/prosegurChile';
import './case-study-prosegur-chile.css';

const assets = '/case-studies/prosegur-chile';
const productionUrl = 'https://agenteautorizado-prosegurcl.com/';
const figmaUrl = 'https://www.figma.com/design/L56362a3x8p3FQXp64o7yj/Sem-t%C3%ADtulo?node-id=0-1';

function Evidence({ file, caption, width, height, eager = false }: {
  file: string;
  caption: string;
  width: number;
  height: number;
  eager?: boolean;
}) {
  const src = `${assets}/${file}`;
  return (
    <figure className="prosegur-evidence">
      <a href={src} target="_blank" rel="noopener noreferrer">
        <img src={src} alt={caption} width={width} height={height} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="prosegur-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function CaseCards({ items }: { items: readonly { title: string; body: string }[] }) {
  return (
    <div className="prosegur-cards">
      {items.map(({ title, body }) => (
        <div className="prosegur-card" key={title}>
          <h3>{title}</h3>
          <p>{body}</p>
        </div>
      ))}
    </div>
  );
}

export function CaseStudyProsegurChile() {
  const { lang } = useLang();
  const { isDark } = useTheme();
  const copy = prosegurChileCopy[lang];

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Prosegur Chile | Fábio José';
    window.scrollTo(0, 0);
    return () => { document.title = previousTitle; };
  }, []);

  const liveLink = (
    <a className="prosegur-live" href={productionUrl} target="_blank" rel="noopener noreferrer">
      {copy.live} <span aria-hidden="true">↗</span>
    </a>
  );

  return (
    <div className={`prosegur-case ${isDark ? 'prosegur-dark' : ''}`}>
      <Navbar />
      <div className="prosegur-back">
        <div className="prosegur-container">
          <Link to="/#work">← {copy.back}</Link>
        </div>
      </div>
      <main className="prosegur-container">
        <header className="prosegur-hero">
          <div>
            <p className="prosegur-kicker">Web Design · UX/UI Design</p>
            <h1>{copy.title}</h1>
            <p className="prosegur-subtitle">{copy.subtitle}</p>
            <p>{copy.intro}</p>
            <div className="prosegur-actions">
              {liveLink}
              <a className="prosegur-live prosegur-figma" href={figmaUrl} target="_blank" rel="noopener noreferrer">
                {copy.figma} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <dl className="prosegur-meta">
            <div><dt>{copy.role}</dt><dd>{copy.roleValue}</dd></div>
            <div><dt>{copy.scope}</dt><dd>{copy.scopeValue}</dd></div>
          </dl>
        </header>
        <Evidence file="lp-banner-desktop.jpg" caption={copy.banner} width={1440} height={900} eager />

        <CaseSection title={copy.briefingTitle}>
          <div className="prosegur-prose">
            <p>{copy.briefing}</p>
            <p>{copy.requirements}</p>
            <p>{copy.hierarchy}</p>
          </div>
        </CaseSection>

        <CaseSection title={copy.responsiveTitle}>
          <CaseCards items={copy.responsive} />
          <div className="prosegur-comparisons">
            <Evidence file="comparativo-desktop.png" caption={copy.desktop} width={1320} height={1001} />
            <Evidence file="comparativo-mobile.png" caption={copy.mobile} width={780} height={3446} />
          </div>
        </CaseSection>

        <CaseSection title={copy.refineTitle}>
          <CaseCards items={copy.decisions} />
          <div className="prosegur-interactions">
            <Evidence file="comparativo-modal.png" caption={copy.modal} width={780} height={844} />
            <Evidence file="lp-comuna-resultado.jpg" caption={copy.commune} width={390} height={844} />
            <Evidence file="lp-faq-aberto.jpg" caption={copy.faq} width={390} height={844} />
          </div>
        </CaseSection>

        <CaseSection title={copy.authorsTitle}>
          <CaseCards items={copy.authors} />
          <div className="prosegur-prose prosegur-tools">
            <h3>{copy.toolsTitle}</h3>
            <p>{copy.tools}</p>
          </div>
        </CaseSection>

        <CaseSection title={copy.resultTitle}>
          <div className="prosegur-prose">
            <p>{copy.result}</p>
            <p>{copy.limits}</p>
            {liveLink}
          </div>
        </CaseSection>
      </main>
      <CaseStudyNavigation currentSlug="prosegur-chile" />
      <Footer />
    </div>
  );
}
