'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function MarketingBusinessBuildsPage() {
  useEffect(() => {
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
  }, []);

  return (
    <div className="min-h-screen bg-[#ffffff]">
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
        
        .neumorphic-hover:hover {
          transform: translateY(-2px);
          box-shadow: 12px 12px 20px rgba(0, 0, 0, 0.15), -12px -12px 20px rgba(255, 255, 255, 0.9);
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
        
        .btn-lift {
          transition: all 0.3s ease;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .btn-lift:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
        }
      `}</style>

      {/* Navigation Header */}
      <header className="fixed top-0 w-full z-50 glassmorphism px-6 py-4">
        <nav className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/marketing" className="text-2xl font-bold" style={{ color: 'var(--red)' }}>
            CONCEPTS
          </Link>
          <div className="hidden md:flex space-x-8">
            <Link href="/marketing" className="hover:text-red-500 transition">Home</Link>
            <Link href="/marketing/services" className="hover:text-red-500 transition">Services</Link>
            <Link href="/process" className="hover:text-red-500 transition">Process</Link>
            <Link href="/results" className="hover:text-red-500 transition">Results</Link>
            <Link href="/about" className="hover:text-red-500 transition">About</Link>
          </div>
          <Link href="/signup" className="btn-lift px-6 py-2 rounded-full text-white ripple" style={{ backgroundColor: 'var(--red)' }}>
            Book a Consultation
          </Link>
        </nav>
      </header>

      {/* Breadcrumb */}
      <div className="pt-20 px-6">
        <div className="max-w-7xl mx-auto py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/marketing" className="hover:text-red-500 transition">Home</Link>
            <span>→</span>
            <Link href="/marketing/services" className="hover:text-red-500 transition">Services</Link>
            <span>→</span>
            <span className="font-semibold" style={{ color: 'var(--red)' }}>Business Builds</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Idea Spark */}
            <div className="fade-in">
              <div className="glassmorphism p-8 rounded-3xl">
                <div className="text-6xl mb-6">💡</div>
                <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--red)' }}>Your Idea Spark</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="text-green-500">✓</span>
                    <span>Service business concept</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-green-500">✓</span>
                    <span>Target market defined</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-green-500">✓</span>
                    <span>Revenue goals set</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-green-500">✓</span>
                    <span>Ready to execute</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right Side - Arrow */}
            <div className="fade-in text-center">
              <div className="text-8xl mb-6">→</div>
              <h1 className="text-5xl md:text-7xl font-black mb-6" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)', lineHeight: '0.9' }}>
                We Build It.<br />You Own It.
              </h1>
              <p className="text-xl mb-8">
                Complete done-for-you business creation. From napkin sketch to first paying customer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Build */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black text-center mb-12 fade-in" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)' }}>
            What We Build
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover text-center">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--red)' }}>Brand Identity</h3>
              <p className="text-sm">Logo, colors, fonts, voice guide</p>
            </div>
            
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover text-center">
              <div className="text-4xl mb-4">🌐</div>
              <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--red)' }}>Website</h3>
              <p className="text-sm">Custom site, booking, payments</p>
            </div>
            
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover text-center">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--red)' }}>Marketing</h3>
              <p className="text-sm">Social, ads, email systems</p>
            </div>
            
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover text-center">
              <div className="text-4xl mb-4">⚙️</div>
              <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--red)' }}>Operations</h3>
              <p className="text-sm">Processes, tools, workflows</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16" style={{ backgroundColor: 'var(--dark)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black text-center mb-12 fade-in" style={{ fontFamily: 'Open Sans, sans-serif', color: 'white' }}>
            90 Days to Launch
          </h2>
          
          <div className="space-y-8">
            <div className="flex items-start gap-6 fade-in">
              <div className="text-3xl font-bold flex-shrink-0" style={{ color: 'var(--gold)' }}>Week 1-2</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">Discovery & Strategy</h3>
                <p className="text-white/70">Market research, competitive analysis, brand positioning, revenue model</p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 fade-in">
              <div className="text-3xl font-bold flex-shrink-0" style={{ color: 'var(--gold)' }}>Week 3-4</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">Brand Foundation</h3>
                <p className="text-white/70">Logo design, color palette, typography, brand voice guidelines</p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 fade-in">
              <div className="text-3xl font-bold flex-shrink-0" style={{ color: 'var(--gold)' }}>Week 5-8</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">Digital Presence</h3>
                <p className="text-white/70">Website development, social profiles, Google Business setup</p>
              </div>
            </div>
            
            <div className="flex items-start gap-6 fade-in">
              <div className="text-3xl font-bold flex-shrink-0" style={{ color: 'var(--gold)' }}>Week 9-12</div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">Launch & Growth</h3>
                <p className="text-white/70">Marketing campaigns, first customers, optimization, handoff</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Investment */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="glassmorphism p-8 rounded-3xl fade-in">
            <h2 className="text-3xl md:text-4xl font-black text-center mb-8" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)' }}>
              Investment
            </h2>
            
            <div className="text-center mb-8">
              <div className="text-5xl md:text-6xl font-black mb-2" style={{ color: 'var(--gold)' }}>$9,997</div>
              <p className="text-lg">Complete business build from idea to launch</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="font-bold mb-3" style={{ color: 'var(--red)' }}>What's Included:</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Complete brand identity package</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Custom website with booking system</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Social media setup and content</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Marketing automation systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Operations documentation</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="font-bold mb-3" style={{ color: 'var(--red)' }}>What You Get:</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Ready-to-launch business</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>All source files and assets</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>Training and handoff</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>30 days post-launch support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-green-500 mt-1">✓</span>
                    <span>No vendor lock-in</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="text-center">
              <Link href="/signup" className="btn-lift px-8 py-4 rounded-full text-lg font-semibold text-white ripple" style={{ backgroundColor: 'var(--red)' }}>
                Start a Concept
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20" style={{ backgroundColor: 'var(--dark)' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6 fade-in" style={{ fontFamily: 'Open Sans, sans-serif', color: 'white' }}>
            Ready to Build?
          </h2>
          <p className="text-xl mb-12 text-white/80 fade-in">
            Let's turn your idea into a real business. No ghosting, no excuses — just execution.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in">
            <Link href="/signup" className="btn-lift px-8 py-4 rounded-full text-lg font-semibold text-white ripple" style={{ backgroundColor: 'var(--red)' }}>
              Book a Consultation
            </Link>
            <Link href="/marketing/assistant-services" className="btn-lift px-8 py-4 rounded-full text-lg font-semibold" style={{ backgroundColor: 'var(--gold)', color: 'var(--dark)' }}>
              Build with Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
