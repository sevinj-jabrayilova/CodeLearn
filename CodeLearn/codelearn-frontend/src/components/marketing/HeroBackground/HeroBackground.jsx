import './HeroBackground.css';

const CODE_SNIPPETS = [
  { code: 'const streak = days + 1;', top: '10%', left: '5%', delay: 0, duration: 22 },
  { code: 'partner.checkIn()', top: '24%', left: '82%', delay: 3, duration: 26 },
  { code: 'async function learn() {', top: '52%', left: '3%', delay: 6, duration: 24 },
  { code: 'gems += quiz.score * 10', top: '70%', left: '75%', delay: 2, duration: 28 },
  { code: 'if (streak >= 7) unlock()', top: '16%', left: '48%', delay: 8, duration: 20 },
  { code: 'group.collaborate()', top: '40%', left: '90%', delay: 5, duration: 25 },
  { code: 'return Promise.resolve(you)', top: '82%', left: '35%', delay: 4, duration: 23 },
  { code: '// never learn alone', top: '6%', left: '86%', delay: 7, duration: 27 },
];

export default function HeroBackground() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="hero-bg__grid" />
      <div className="hero-bg__spotlight" />
      <div className="hero-bg__beam hero-bg__beam--1" />
      <div className="hero-bg__beam hero-bg__beam--2" />
      <div className="hero-bg__mesh" />
      <div className="hero-bg__blobs">
        <span className="hero-bg__blob hero-bg__blob--1" />
        <span className="hero-bg__blob hero-bg__blob--2" />
        <span className="hero-bg__blob hero-bg__blob--3" />
      </div>
      <div className="hero-bg__snippets">
        {CODE_SNIPPETS.map(({ code, top, left, delay, duration }, i) => (
          <span
            key={i}
            className="hero-bg__snippet"
            style={{
              top,
              left,
              animationDuration: `${duration}s`,
              animationDelay: `${delay}s`,
            }}
          >
            <code>{code}</code>
          </span>
        ))}
      </div>
      <div className="hero-bg__noise" />
      <div className="hero-bg__fade" />
    </div>
  );
}
