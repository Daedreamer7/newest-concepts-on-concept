'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function MarketingServicesPage() {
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
            <Link href="/marketing/services" className="font-semibold" style={{ color: 'var(--red)' }}>Services</Link>
            <Link href="/process" className="hover:text-red-500 transition">Process</Link>
            <Link href="/results" className="hover:text-red-500 transition">Results</Link>
            <Link href="/about" className="hover:text-red-500 transition">About</Link>
          </div>
          <Link href="/signup" className="btn-lift px-6 py-2 rounded-full text-white ripple" style={{ backgroundColor: 'var(--red)' }}>
            Book Call
          </Link>
        </nav>
      </header>

      {/* Breadcrumb */}
      <div className="pt-20 px-6">
        <div className="max-w-7xl mx-auto py-4">
          <div className="flex items-center space-x-2 text-sm">
            <Link href="/marketing" className="hover:text-red-500 transition">Home</Link>
            <span>→</span>
            <span className="font-semibold" style={{ color: 'var(--red)' }}>Services</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-10 blur-xl" style={{ backgroundColor: 'var(--red)' }}></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full opacity-10 blur-xl" style={{ backgroundColor: 'var(--gold)' }}></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 rounded-full opacity-5 blur-lg" style={{ backgroundColor: 'var(--red)' }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-black mb-6 fade-in" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)', lineHeight: '0.9' }}>
            Pick Your Momentum.<br />
            <span className="text-4xl md:text-6xl">We Build Businesses — And Execute the Daily Grind.</span>
          </h1>
          
          <p className="text-xl mb-12 max-w-4xl mx-auto fade-in">
            No fluff. No decks. Just real execution that turns your idea into a cash-flowing business — 
            or gives you a full day of "get it done" power when you need it most.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Business Builds */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">🏗️</div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--red)' }}>Business Builds</h3>
              <p className="mb-4">Done-for-you business creation from idea to first dollar. Brand, site, systems, launch.</p>
              <Link href="/marketing/business-builds" className="text-sm font-semibold hover:underline" style={{ color: 'var(--red)' }}>
                Full Details →
              </Link>
            </div>

            {/* Assistant Services */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--red)' }}>Assistant Services</h3>
              <p className="mb-4">Daily execution, content systems, cleaning, admin tasks. Hire us for a day or ongoing.</p>
              <Link href="/marketing/assistant-services" className="text-sm font-semibold hover:underline" style={{ color: 'var(--red)' }}>
                Full Details →
              </Link>
            </div>

            {/* Launch Kits */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--red)' }}>Launch Kits</h3>
              <p className="mb-4">Fast-track service business kits. Branding, website, marketing systems, ready to sell.</p>
              <Link href="/services/launch-kits" className="text-sm font-semibold hover:underline" style={{ color: 'var(--red)' }}>
                Full Details →
              </Link>
            </div>

            {/* Websites */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">🌐</div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--red)' }}>Websites</h3>
              <p className="mb-4">Converting sites that actually sell. No templates. Real strategy, real results.</p>
              <Link href="/services/websites" className="text-sm font-semibold hover:underline" style={{ color: 'var(--red)' }}>
                Full Details →
              </Link>
            </div>

            {/* Marketing */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--red)' }}>Marketing Systems</h3>
              <p className="mb-4">Content, social, email, ads. Systems that run while you focus on serving clients.</p>
              <Link href="/services/marketing" className="text-sm font-semibold hover:underline" style={{ color: 'var(--red)' }}>
                Full Details →
              </Link>
            </div>

            {/* Local SEO */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-2xl font-bold mb-3" style={{ color: 'var(--red)' }}>Local SEO</h3>
              <p className="mb-4">Dominate local search. Google Business Profile, citations, reviews. Pace, FL focus.</p>
              <Link href="/marketing/local-seo-pace-fl" className="text-sm font-semibold hover:underline" style={{ color: 'var(--red)' }}>
                Full Details →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20" style={{ backgroundColor: 'var(--dark)' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6 fade-in" style={{ fontFamily: 'Open Sans, sans-serif', color: 'white' }}>
            Which Path Fits?
          </h2>
          <p className="text-xl mb-12 text-white/80 fade-in">
            Full build from scratch or instant execution today. Both get you closer to owning your business.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 fade-in">
            <Link href="/signup" className="btn-lift px-8 py-4 rounded-full text-lg font-semibold text-white ripple text-center" style={{ backgroundColor: 'var(--red)' }}>
              Full Build Discovery Call
            </Link>
            <Link href="/services/assistant-services" className="btn-lift px-8 py-4 rounded-full text-lg font-semibold text-center" style={{ backgroundColor: 'var(--gold)', color: 'var(--dark)' }}>
              Hire Me For The Day
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
