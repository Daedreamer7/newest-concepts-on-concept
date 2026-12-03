'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function MarketingPage() {
  useEffect(() => {
    // Add fade-in animation on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.fade-in').forEach((el) => {
      observer.observe(el);
    });

    // Parallax effect
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax');
      parallaxElements.forEach((el) => {
        const speed = el.getAttribute('data-speed') || '0.5';
        (el as HTMLElement).style.transform = `translateY(${scrolled * parseFloat(speed)}px)`;
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#ffffff] overflow-x-hidden">
      <style jsx>{`
        :root {
          --red: #f22f46;
          --gold: #d4af37;
          --cream: #ffffff;
          --dark: #1a1a1a;
        }
        
        .glassmorphism {
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.18);
        }
        
        .glassmorphism-dark {
          background: rgba(26, 26, 26, 0.25);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .neumorphic {
          box-shadow: 8px 8px 16px rgba(0, 0, 0, 0.1), -8px -8px 16px rgba(255, 255, 255, 0.8);
        }
        
        .neumorphic-hover:hover {
          transform: translateY(-2px);
          box-shadow: 12px 12px 20px rgba(0, 0, 0, 0.15), -12px -12px 20px rgba(255, 255, 255, 0.9);
        }
        
        .kinetic-text {
          animation: kineticSpacing 3s ease-in-out infinite;
        }
        
        @keyframes kineticSpacing {
          0%, 100% { letter-spacing: 0.05em; }
          50% { letter-spacing: 0.1em; }
        }
        
        .ripple {
          position: relative;
          overflow: hidden;
        }
        
        .ripple::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        
        .ripple:hover::before {
          width: 300px;
          height: 300px;
        }
        
        .fade-in {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        
        .fade-in.visible {
          opacity: 1;
          transform: translateY(0);
        }
        
        .parallax {
          transition: transform 0.5s ease-out;
        }
        
        .btn-lift {
          transition: all 0.3s ease;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .btn-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
        }
        
        .gold-glow {
          box-shadow: 0 0 20px rgba(212, 175, 55, 0.3);
        }
        
        .gold-glow:hover {
          box-shadow: 0 0 30px rgba(212, 175, 55, 0.5);
        }
      `}</style>

      {/* Navigation Header */}
      <header className="fixed top-0 w-full z-50 glassmorphism px-6 py-4">
        <nav className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold" style={{ color: 'var(--red)' }}>
            CONCEPTS
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-red-500 transition">Home</Link>
            <Link href="/services" className="hover:text-red-500 transition">Services</Link>
            <Link href="/process" className="hover:text-red-500 transition">Process</Link>
            <Link href="/results" className="hover:text-red-500 transition">Results</Link>
            <Link href="/about" className="hover:text-red-500 transition">About</Link>
          </div>
          <Link href="/signup" className="btn-lift px-6 py-2 rounded-full text-white ripple" style={{ backgroundColor: 'var(--red)' }}>
            Book Call
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: 'var(--red)' }}></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: 'var(--gold)' }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-black mb-6 kinetic-text" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)', lineHeight: '0.9' }}>
            Build the Damn<br />Business
          </h1>
          <p className="text-2xl md:text-3xl mb-8 max-w-4xl mx-auto" style={{ color: 'var(--dark)' }}>
            From spark to stack — we build businesses and execute the daily grind. 
            VA power, office cleaning, content systems, and growth that doesn't quit.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/signup" className="btn-lift px-8 py-4 rounded-full text-lg font-semibold text-white ripple" style={{ backgroundColor: 'var(--red)' }}>
              Book Free Discovery Call
            </Link>
            <Link href="/services/assistant-services" className="btn-lift px-8 py-4 rounded-full text-lg font-semibold" style={{ color: 'var(--gold)', border: '2px solid var(--red)' }}>
              Hire Me For The Day – Flat Rate
            </Link>
          </div>
          
          <div className="glassmorphism px-6 py-3 rounded-full inline-block">
            <span className="text-sm">Pace, FL • Real Humans • 2026 Energy</span>
          </div>
        </div>
      </section>

      {/* The Big Promise */}
      <section className="py-20 relative">
        <div className="absolute right-0 top-0 h-full w-1/3" style={{ background: 'linear-gradient(90deg, transparent 0%, rgba(242, 47, 70, 0.1) 100%)' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-5xl md:text-7xl font-black mb-4" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)' }}>
              Concepts On Concepts =
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--gold)' }}>
              From Spark to Stack — We Build It. We Run It.
            </h3>
          </div>
          
          <p className="text-xl text-center mb-12 max-w-4xl mx-auto fade-in">
            We don't design pretty pixels. We create cash-flowing companies — and jump in with VA power, 
            office cleaning, content drops, or a full day of execution when you need it yesterday.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bento-item glassmorphism neumorphic-hover text-center fade-in p-8" style={{ animationDelay: '0.1s' }}>
              <div className="text-4xl mb-4">🔨</div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--red)' }}>BUILD</h3>
              <p className="text-lg">Turn ideas into real, branded machines</p>
            </div>
            
            <div className="bento-item glassmorphism neumorphic-hover text-center fade-in p-8" style={{ animationDelay: '0.2s' }}>
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--red)' }}>LAUNCH</h3>
              <p className="text-lg">Fast kits, converting sites, viral marketing</p>
            </div>
            
            <div className="bento-item glassmorphism neumorphic-hover text-center fade-in p-8" style={{ animationDelay: '0.3s' }}>
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--red)' }}>RUN</h3>
              <p className="text-lg">Daily VA, cleaning, content, ops that don't quit</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden" style={{ backgroundColor: 'var(--dark)' }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(242, 47, 70, 0.2) 0%, transparent 50%, rgba(212, 175, 55, 0.1) 100%)' }}></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6" style={{ fontFamily: 'Open Sans, sans-serif', color: 'white' }}>
            Stop Side-Hustling.<br />Start Owning.
          </h2>
          <p className="text-xl mb-8 text-white/80">
            Pick your path. Both lead to real momentum.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glassmorphism-dark p-6 rounded-2xl fade-in">
              <h3 className="text-2xl font-bold mb-3 text-white">Full Build Mode</h3>
              <p className="text-white/70 mb-4">Complete business creation from idea to launch</p>
              <Link href="/signup" className="btn-lift w-full px-6 py-3 rounded-full text-white font-semibold ripple" style={{ backgroundColor: 'var(--red)' }}>
                Book Free Discovery Call
              </Link>
            </div>
            
            <div className="glassmorphism-dark p-6 rounded-2xl fade-in">
              <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--gold)' }}>Instant Mode</h3>
              <p className="text-white/70 mb-4">Get help today with flat-rate execution</p>
              <Link href="/services/assistant-services" className="btn-lift w-full px-6 py-3 rounded-full font-semibold gold-glow" style={{ backgroundColor: 'var(--gold)', color: 'var(--dark)' }}>
                Hire Me For The Day
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
