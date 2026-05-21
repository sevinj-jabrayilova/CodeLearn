import { useEffect, useRef, useState } from 'react';
import { MascotHappy } from '../../../components/ui/Mascot/Mascot';
import {
  Zap, Flame, Gem, Users, Code2,
  Mic, Video, MessageSquare, PhoneOff,
  Sparkles, Trophy
} from 'lucide-react';
import './LandingPage.css';

export default function LandingPage() {
  const videoCardRef = useRef(null);

  useEffect(() => {
    // Intersection Observer for fade-up animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in-visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-section').forEach(section => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleTilt = (e) => {
    if (!videoCardRef.current) return;
    const card = videoCardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const resetTilt = () => {
    if (!videoCardRef.current) return;
    videoCardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
  };

  return (
    <div className="landing-page">
      {/* ── HERO SECTION ── */}
      <section className="hero">
        <div className="hero__background">
          <div className="floating-code code-1">const partner = await findPartner();</div>
          <div className="floating-code code-2">streak.increment();</div>
          <div className="floating-code code-3"> gems += 10;</div>
        </div>

        <div className="container hero__content fade-in-section">
          <h1 className="hero__title">
            Learn to code. <br />
            <span className="gradient-text">Never learn alone.</span>
          </h1>
          <p className="hero__subtitle">
            One task a day. One partner who notices. <br />
            Real progress that sticks.
          </p>

          <div className="hero__actions">
            <button className="btn-gradient-lg">Start learning free</button>
            <button className="btn-outline-lg">I have an account</button>
          </div>

          <div className="hero__pills">
            <div className="hero__pill">
              <Flame size={16} className="text-orange" />
              <span>Streak system</span>
            </div>
            <div className="hero__pill">
              <Gem size={16} className="text-purple" />
              <span>Earn gems</span>
            </div>
            <div className="hero__pill">
              <Users size={16} className="text-orange" />
              <span>Learn with partners</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── VIDEO CALL SECTION ── */}
      <section className="video-section">
        <div className="container fade-in-section">
          <div className="video-section__header">
            <h2 className="video-section__title">Learn together, face to face.</h2>
            <p className="video-section__subtext">Real-time video calls with your accountability partner.</p>
          </div>

          <div
            className="video-call-card-wrapper"
            onMouseMove={handleTilt}
            onMouseLeave={resetTilt}
          >
            <div className="video-call-card" ref={videoCardRef}>
              <div className="video-tiles">
                <div className="video-tile tile-ayten">
                  <span className="video-tile__label">Aytən (You)</span>
                  <Mic size={14} className="video-tile__mic" />
                </div>

                <div className="video-tile tile-kamran">
                  <span className="video-tile__label">Kamran</span>
                  <Mic size={14} className="video-tile__mic" />
                </div>

                <div className="live-badge">
                  <div className="live-dot" />
                  <span>Live session • 24 min</span>
                </div>
              </div>

              <div className="video-controls">
                <button className="control-btn"><Mic size={20} /></button>
                <button className="control-btn"><Video size={20} /></button>
                <button className="control-btn"><MessageSquare size={20} /></button>
                <button className="control-btn control-btn--red"><PhoneOff size={20} /></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS SECTION ── */}
      <section className="how-it-works">
        <div className="container">
          <div className="bento-grid">
            <div className="bento-card fade-in-section">
              <span className="bento-card__number">01</span>
              <Code2 size={24} className="bento-card__icon" />
              <h3 className="bento-card__title">Pick your language</h3>
              <p className="bento-card__desc">Choose from C#, JS, Python, or Java and start your journey.</p>
            </div>
            <div className="bento-card fade-in-section">
              <span className="bento-card__number">02</span>
              <Users size={24} className="bento-card__icon" />
              <h3 className="bento-card__title">Get matched</h3>
              <p className="bento-card__desc">Find a partner who shares your goals and schedule.</p>
            </div>
            <div className="bento-card fade-in-section">
              <span className="bento-card__number">03</span>
              <Flame size={24} className="bento-card__icon" />
              <h3 className="bento-card__title">Show up daily</h3>
              <p className="bento-card__desc">Complete tasks, join calls, and keep your streak alive.</p>
            </div>
            <div className="bento-card fade-in-section">
              <span className="bento-card__number">04</span>
              <Gem size={24} className="bento-card__icon" />
              <h3 className="bento-card__title">Unlock rewards</h3>
              <p className="bento-card__desc">Earn gems, level up, and show off your achievements.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES BENTO GRID ── */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card f-large fade-in-section">
              <div className="feature-card__content">
                <h3>Time-aware themes</h3>
                <p>An interface that matches your rhythm.</p>
                <div className="theme-chips">
                  <span className="theme-chip">🌅 Dawn</span>
                  <span className="theme-chip">☀️ Day</span>
                  <span className="theme-chip theme-chip--active">🌆 Dusk</span>
                  <span className="theme-chip">🌙 Night</span>
                </div>
              </div>
              <Sparkles className="feature-card__bg-icon" />
            </div>
            <div className="feature-card f-small fade-in-section">
              <div className="feature-card__content">
                <MessageSquare size={20} className="text-orange" />
                <h3>Real-time accountability</h3>
                <p>Chat + check-in system.</p>
              </div>
            </div>
            <div className="feature-card feature-card--streak fade-in-section">
              <div className="feature-card__content">
                <Flame size={20} className="text-orange" />
                <h3>Streaks that stick</h3>
                <p>Never miss a day.</p>
              </div>
              <div className="streak-visual">
                <Flame size={64} className="flame-animated" fill="currentColor" />
                <div className="streak-row">
                  {[1, 2, 3, 4, 5, 0, 0].map((filled, i) => (
                    <div key={i} className={`streak-dot ${filled ? 'streak-dot--filled' : ''}`}></div>
                  ))}
                </div>
                <span className="streak-text">5 day streak 🔥</span>
              </div>
            </div>
            <div className="feature-card f-large fade-in-section">
              <div className="feature-card__content">
                <h3>Friendly competition</h3>
                <p>Rise through the ranks with your partners.</p>
                <div className="mini-leaderboard">
                  <div className="leader-item">
                    <span className="leader-rank">1</span>
                    <span className="leader-name">Ismayil</span>
                    <span className="leader-gems">1,240 💎</span>
                  </div>
                  <div className="leader-item">
                    <span className="leader-rank">2</span>
                    <span className="leader-name">Nargiz</span>
                    <span className="leader-gems">1,120 💎</span>
                  </div>
                  <div className="leader-item">
                    <span className="leader-rank">3</span>
                    <span className="leader-name">You</span>
                    <span className="leader-gems">950 💎</span>
                  </div>
                </div>
              </div>
              <Trophy className="feature-card__bg-icon" />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="cta-section">
        <div className="cta-card fade-in-section">
          <h2 className="cta-card__title">Ready to show up?</h2>
          <p className="cta-card__subtitle">Your streak starts today.</p>
          <button className="cta-card__btn">Get started free</button>
        </div>
      </section>

    </div>
  );
}
