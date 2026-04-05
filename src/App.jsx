import React, { useState, useEffect } from 'react';
import { Dumbbell, Activity, ShieldCheck, Flame, ChevronRight, Menu, X, ArrowRight } from 'lucide-react';
import './index.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: '1.5rem 0',
      background: scrolled ? 'rgba(6,6,6,0.9)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
      transition: 'all 0.3s ease'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '2px', color: '#fff' }}>
          MARK<span className="text-accent">COSTA</span>
        </div>

        {/* Desktop Menu */}
        <div className="desktop-menu" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <a href="#about" style={{ fontWeight: 500 }}>About</a>
          <a href="#services" style={{ fontWeight: 500 }}>Services</a>
          <a href="#testimonials" style={{ fontWeight: 500 }}>Clients</a>
          <button className="btn-primary" style={{ padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
            Book Session
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="mobile-menu-btn" style={{ display: 'none' }} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X color="#ccff00"/> : <Menu color="#fff" />}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`mobile-dropdown ${menuOpen ? 'open' : ''}`} style={{
        position: 'absolute', top: '100%', left: 0, right: 0,
        background: 'rgba(6,6,6,0.95)', borderBottom: '1px solid var(--glass-border)',
        padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem',
        clipPath: menuOpen ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)',
        transition: 'all 0.3s ease', backdropFilter: 'blur(10px)', textAlign: 'center'
      }}>
        <a href="#about" onClick={() => setMenuOpen(false)} style={{ fontWeight: 500 }}>About</a>
        <a href="#services" onClick={() => setMenuOpen(false)} style={{ fontWeight: 500 }}>Services</a>
        <a href="#testimonials" onClick={() => setMenuOpen(false)} style={{ fontWeight: 500 }}>Clients</a>
        <button className="btn-primary" style={{ padding: '0.8rem', fontSize: '1rem', width: '100%' }}>Book Session</button>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-menu-btn { display: block !important; cursor: pointer; }
        }
      `}</style>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center',
      position: 'relative',
      paddingTop: '80px'
    }}>
      {/* Background glowing effects */}
      <div style={{
        position: 'absolute', top: '20%', right: '10%',
        width: '400px', height: '400px',
        background: 'var(--neon-accent)',
        filter: 'blur(150px)', opacity: 0.1, zIndex: -1, borderRadius: '50%'
      }}></div>

      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'center'
      }}>
        <div className="animate-fade-in" style={{ opacity: 0 }}>
          <h4 style={{ color: 'var(--neon-accent)', textTransform: 'uppercase', letterSpacing: '4px', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Flame size={20} /> Elite Training
          </h4>
          <h1 style={{ fontSize: '4.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
            TRANSFORM YOUR <br/><span className="text-accent" style={{ fontStyle: 'italic', paddingRight: '10px' }}>BODY</span> & MIND
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2.5rem', maxWidth: '500px' }}>
            I'm Mark Raymond Costa. I build custom, science-backed fitness protocols designed for sustainable, explosive results. No more guessing. Just gains.
          </p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Start Your Journey <ArrowRight size={20} />
            </button>
            <button className="glass-panel" style={{ 
              padding: '1rem 2rem', border: '1px solid var(--glass-border)', borderRadius: '50px',
              color: '#fff', background: 'transparent', fontWeight: 600, cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '0.5rem'
            }}>
              Watch Video <Activity size={20} color="var(--neon-accent)" />
            </button>
          </div>
          
          <div className="stats-row" style={{ display: 'flex', gap: '3rem', marginTop: '4rem' }}>
            <div>
              <h2 style={{ fontSize: '2rem', color: '#fff' }}>115<span className="text-accent">+</span></h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase' }}>Clients Transformed</p>
            </div>
            <div>
              <h2 style={{ fontSize: '2rem', color: '#fff' }}>15<span className="text-accent">+</span></h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase' }}>Years Experience</p>
            </div>
            <div>
              <h2 style={{ fontSize: '2rem', color: '#fff' }}>100<span className="text-accent">%</span></h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', textTransform: 'uppercase' }}>Commitment</p>
            </div>
          </div>
        </div>
        
        <div className="animate-fade-in delay-200" style={{ position: 'relative', opacity: 0 }}>
          <div style={{
            position: 'absolute', bottom: '-15px', left: '-15px',
            width: '100%', height: '100%', border: '2px solid var(--neon-accent)',
            borderRadius: '20px', zIndex: -1
          }}></div>
          <img 
            src="/user_hero_mark.jpg" 
            alt="Mark Raymond Costa" 
            style={{ width: '100%', height: '650px', objectFit: 'cover', transform: 'translate(10px, -10px)' }}
          />
        </div>
      </div>
      <style>{`
        @media (max-width: 968px) {
          #home .container { grid-template-columns: 1fr !important; text-align: center; }
          #home h1 { font-size: 3.5rem !important; }
          #home .container > div:first-child p { margin: 0 auto 2.5rem; }
          #home .stats-row { justify-content: center; flex-wrap: wrap; gap: 1.5rem !important; }
          #home .container > div:first-child > div:nth-of-type(1) { justify-content: center; flex-wrap: wrap; }
        }
        @media (max-width: 480px) {
          #home h1 { font-size: 2.2rem !important; }
          #home .container > div:first-child > div:nth-of-type(1) { flex-direction: column; width: 100%; gap: 1rem; }
          #home .container > div:first-child > div:nth-of-type(1) button { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" style={{ background: 'var(--bg-surface)' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
        <div style={{ position: 'relative' }}>
          <img src="/about_trainer_1775361091000.png" alt="Trainer Coaching" style={{ width: '100%', height: '550px', objectFit: 'cover' }} />
          <div className="glass-panel" style={{ 
            position: 'absolute', bottom: '30px', right: '-30px', padding: '1.5rem',
            display: 'flex', alignItems: 'center', gap: '1rem'
          }}>
            <div style={{ background: 'var(--neon-accent)', borderRadius: '50%', padding: '1rem', display: 'flex' }}>
              <ShieldCheck size={32} color="#000" />
            </div>
            <div>
              <h4 style={{ margin: 0 }}>Certified Elite</h4>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.8rem', lineHeight: 1.4, marginTop: '0.2rem' }}>
                <span className="text-accent">CERTIFIED</span> IFBB PERSONAL TRAINING COURSE ( 2025 )<br />
                <span className="text-accent">CERTIFIED</span> IFBB BASIC NUTRITION ( 2025 )<br />
                <span className="text-accent">BATANGHIPE</span> STRENGTH AND FITNESS SEMINAR<br />
                <span className="text-accent">PHILIPPINES RED CROSS</span> - BASIC LIFE SUPPORT
              </p>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="text-accent" style={{ textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>About Mark</h4>
          <h2 className="about-heading" style={{ fontSize: '3rem', marginBottom: '2rem' }}>NOT JUST A TRAINER.<br/>YOUR ARCHITECT.</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
            I believe that reaching your peak potential isn't about working yourself to the bone—it's about working smart. With over a decade of experience in biomechanics, nutrition, and elite strength training, I design blueprints tailored to your specific genetics and lifestyle.
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
            Whether you want to shred fat, build functional muscle, or simply take control of your health, we do it with absolute precision and no BS.
          </p>
          
          <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '1rem' }}>
            {['Customized 1-on-1 coaching', 'Data-driven nutrition plans', '24/7 accountability and support'].map((item, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', fontSize: '1.1rem', fontWeight: 500 }}>
                <ChevronRight color="var(--neon-accent)" style={{ flexShrink: 0, marginTop: '3px' }} /> 
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <style>{`
        @media (max-width: 968px) {
          #about .container { grid-template-columns: 1fr !important; gap: 3rem !important; }
          #about img { height: 400px !important; }
          .glass-panel { right: 10px !important; bottom: -20px !important; flex-direction: column; text-align: center; }
          .about-heading { font-size: 2.2rem !important; }
        }
      `}</style>
    </section>
  );
};

const Services = () => {
  const services = [
    { title: 'Personal Training', icon: <Dumbbell size={32}/>, desc: 'In-person tailored workouts focused on progressive overload and perfect form.' },
    { title: 'Online Coaching', icon: <Activity size={32}/>, desc: 'Train from anywhere with a customized program delivered via my premium app.' },
    { title: 'Nutrition Strategy', icon: <Flame size={32}/>, desc: 'Macro-based dietary plans that fuel performance without restrictive dieting.' },
  ];

  return (
    <section id="services" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem' }}>
          <h4 className="text-accent" style={{ textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem' }}>Our Protocols</h4>
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>PREMIUM SERVICES</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Choose the path that fits your goals. Every program comes with my direct dedication to your success.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '2rem' }}>
          {services.map((srv, i) => (
            <div key={i} className="glass-panel" style={{
              padding: '3rem 2rem', transition: 'all 0.3s ease', cursor: 'pointer',
              borderTop: '3px solid transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderTopColor = 'var(--neon-accent)';
              e.currentTarget.style.transform = 'translateY(-10px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderTopColor = 'transparent';
              e.currentTarget.style.transform = 'translateY(0)';
            }}>
              <div style={{ background: 'rgba(204, 255, 0, 0.1)', width: '70px', height: '70px', borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--neon-accent)', marginBottom: '1.5rem' }}>
                {srv.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{srv.title}</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{srv.desc}</p>
              <a href="#" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--neon-accent)', fontWeight: 600 }}>
                Learn More <ArrowRight size={16} />
              </a>
            </div>
          ))}
        </div>
        
        <div className="cta-banner" style={{ marginTop: '4rem', borderRadius: '20px', overflow: 'hidden', height: '400px', position: 'relative' }}>
           <img src="/service_1_1775361111529.png" alt="Gym Equipment" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
           <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}></div>
           <div className="cta-content" style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
             <div>
               <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Ready to push your limits?</h3>
               <p style={{ color: '#ccc' }}>Join the exclusive team today.</p>
             </div>
             <button className="btn-primary">Apply Now</button>
           </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .cta-content { flex-direction: column; align-items: flex-start !important; gap: 1.5rem; }
          .cta-content h3 { font-size: 1.5rem !important; }
        }
      `}</style>
    </section>
  );
};

const Footer = () => (
  <footer style={{ background: 'var(--bg-surface)', padding: '4rem 0 2rem', borderTop: '1px solid var(--glass-border)' }}>
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #222', paddingBottom: '2rem', marginBottom: '2rem', flexWrap: 'wrap', gap: '2rem' }}>
        <div style={{ fontSize: '2rem', fontWeight: 800, letterSpacing: '2px', color: '#fff' }}>
          MARK<span className="text-accent">COSTA</span>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <a href="#" style={{ background: '#1a1a1a', padding: '0.75rem', borderRadius: '50%', color: 'var(--text-secondary)', display: 'flex', transition: 'all 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--neon-accent)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="#" style={{ background: '#1a1a1a', padding: '0.75rem', borderRadius: '50%', color: 'var(--text-secondary)', display: 'flex', transition: 'all 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--neon-accent)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
          </a>
          <a href="#" style={{ background: '#1a1a1a', padding: '0.75rem', borderRadius: '50%', color: 'var(--text-secondary)', display: 'flex', transition: 'all 0.3s' }} onMouseEnter={e => e.currentTarget.style.color = 'var(--neon-accent)'} onMouseLeave={e => e.currentTarget.style.color = 'var(--text-secondary)'}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.9rem', flexWrap: 'wrap', gap: '1rem' }}>
        <p>&copy; {new Date().getFullYear()} Mark Raymond Costa. All Rights Reserved.</p>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Footer />
    </>
  );
}

export default App;
