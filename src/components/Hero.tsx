import { ArrowUpRight } from 'lucide-react';
import { HERO_STATS } from '../data/portfolio';

export function Hero() {
  return (
    <section id="home" data-agent-section="home" className="poster">
      <div data-type-text data-build-at="0" className="poster-word" aria-hidden="true">PORTFOLIO</div>
      <div data-build-at="180" className="portrait-stage">
        <img src={import.meta.env.BASE_URL + 'portrait-hero.png'} alt="Sarabjeet Singh" />
      </div>
      <div className="poster-intro">
        <p data-build-at="400" className="poster-greeting">Hello, I’m</p>
        <h1 data-build-at="540">Sarabjeet<br />Singh<span>.</span></h1>
        <h2 data-build-at="1220">Full stack engineer<br />&amp; AI/ML builder</h2>
        <p data-build-at="1520" className="poster-bio">I build voice-first apps and explainable ML systems. Full Stack Intern at AiVanta Labs and computer science student in Mohali.</p>
        <a data-build-at="1950" className="poster-cta" href="#work">View work <ArrowUpRight size={15} /></a>
      </div>
      <dl className="poster-stats">
        {HERO_STATS.map(({ value, label }, i) => <div data-build-at={1060 + i * 410} key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <div data-build-at="2280" className="poster-foot"><span>Mohali, Punjab</span><i />Open to opportunities</div>
    </section>
  );
}
