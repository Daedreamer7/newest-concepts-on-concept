'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function MarketingLocalSeoPage() {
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

      {/* Hero Section */}
      <section className="py-16 relative overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-10 blur-xl" style={{ backgroundColor: 'var(--red)' }}></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full opacity-10 blur-xl" style={{ backgroundColor: 'var(--gold)' }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 fade-in">
            <h1 className="text-5xl md:text-7xl font-black mb-6" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)', lineHeight: '0.9' }}>
              Dominate Local Search.<br />
              <span className="text-3xl md:text-5xl">Get Found. Get Customers. Grow.</span>
            </h1>
            <p className="text-xl max-w-4xl mx-auto">
              Florida Local SEO that actually works. We'll get you on page one of Google Maps,
              outrank your competitors, and bring in ready-to-buy customers from your area.
            </p>
          </div>
          
          <div className="glassmorphism p-6 rounded-3xl fade-in max-w-2xl mx-auto">
            <div className="text-center mb-4">
              <div className="text-4xl font-black mb-2" style={{ color: 'var(--gold)' }}>📍</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--red)' }}>Service Area</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-sm">
              <div className="font-semibold">Florida</div>
              <div className="font-semibold">Pensacola</div>
              <div className="font-semibold">Milton</div>
              <div className="font-semibold">Gulf Breeze</div>
              <div className="font-semibold">Navarre</div>
              <div className="font-semibold">Cantonment</div>
              <div className="font-semibold">Jay</div>
              <div className="font-semibold">Santa Rosa County</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h2 className="text-3xl md:text-4xl font-black mb-6" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)' }}>
                The Local Search Problem
              </h2>
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-red-500 mt-1">✗</span>
                  <div>
                    <strong>Invisible on Google Maps</strong>
                    <p className="text-sm opacity-80">Customers can't find you when they search locally</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-500 mt-1">✗</span>
                  <div>
                    <strong>Competitors outrank you</strong>
                    <p className="text-sm opacity-80">They're stealing your customers with better SEO</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-500 mt-1">✗</span>
                  <div>
                    <strong>No local reviews</strong>
                    <p className="text-sm opacity-80">Poor reputation management hurts visibility</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="fade-in">
              <h2 className="text-3xl md:text-4xl font-black mb-6" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--gold)' }}>
                Our Solution
              </h2>
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">✓</span>
                  <div>
                    <strong>Page one of Google Maps</strong>
                    <p className="text-sm opacity-80">Get found when customers search locally</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">✓</span>
                  <div>
                    <strong>Outrank competitors</strong>
                    <p className="text-sm opacity-80">Steal their customers with better optimization</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-green-500 mt-1">✓</span>
                  <div>
                    <strong>5-star reputation</strong>
                    <p className="text-sm opacity-80">Manage reviews and build trust</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16" style={{ backgroundColor: 'var(--dark)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black text-center mb-12 fade-in" style={{ fontFamily: 'Open Sans, sans-serif', color: 'white' }}>
            What We Do
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glassmorphism-dark p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">🗺️</div>
              <h3 className="text-xl font-bold mb-3 text-white">Google Business Profile</h3>
              <p className="text-white/70 mb-4">Complete optimization of your GBP listing</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>• Profile setup & verification</li>
                <li>• Category optimization</li>
                <li>• Photo & video uploads</li>
                <li>• Q&A management</li>
              </ul>
            </div>
            
            <div className="glassmorphism-dark p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-xl font-bold mb-3 text-white">Local Citations</h3>
              <p className="text-white/70 mb-4">Build consistent NAP across directories</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>• 50+ directory submissions</li>
                <li>• NAP consistency checks</li>
                <li>• Duplicate removal</li>
                <li>• Ongoing monitoring</li>
              </ul>
            </div>
            
            <div className="glassmorphism-dark p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-3 text-white">Review Management</h3>
              <p className="text-white/70 mb-4">Generate and manage customer reviews</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>• Review generation strategy</li>
                <li>• Response management</li>
                <li>• Negative review handling</li>
                <li>• Review monitoring</li>
              </ul>
            </div>
            
            <div className="glassmorphism-dark p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold mb-3 text-white">Local Content</h3>
              <p className="text-white/70 mb-4">Create hyper-local content strategy</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>• Location-specific pages</li>
                <li>• Local blog content</li>
                <li>• Service area pages</li>
                <li>• Local keyword targeting</li>
              </ul>
            </div>
            
            <div className="glassmorphism-dark p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-3 text-white">On-Page SEO</h3>
              <p className="text-white/70 mb-4">Optimize your website for local search</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>• Title & meta optimization</li>
                <li>• Schema markup</li>
                <li>• Local landing pages</li>
                <li>• Mobile optimization</li>
              </ul>
            </div>
            
            <div className="glassmorphism-dark p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3 text-white">Reporting & Analytics</h3>
              <p className="text-white/70 mb-4">Track your local search performance</p>
              <ul className="space-y-2 text-sm text-white/60">
                <li>• Ranking reports</li>
                <li>• Traffic analytics</li>
                <li>• Conversion tracking</li>
                <li>• Monthly reports</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black text-center mb-12 fade-in" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)' }}>
            Investment
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glassmorphism p-6 rounded-3xl fade-in">
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--gold)' }}>Starter</h3>
              <div className="text-3xl font-black mb-4" style={{ color: 'var(--red)' }}>$497/mo</div>
              <p className="mb-6">Perfect for small businesses getting started with local SEO</p>
              <ul className="space-y-2 mb-6 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Google Business Profile optimization</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>25 local citations</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Basic review management</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Monthly ranking report</span>
                </li>
              </ul>
              <Link href="/signup" className="btn-lift w-full px-6 py-3 rounded-full text-white font-semibold ripple text-center" style={{ backgroundColor: 'var(--red)' }}>
                Start a Concept
              </Link>
            </div>
            
            <div className="glassmorphism p-6 rounded-3xl fade-in border-2" style={{ borderColor: 'var(--gold)' }}>
              <div className="text-center mb-4">
                <span className="text-sm font-bold" style={{ color: 'var(--gold)' }}>MOST POPULAR</span>
              </div>
              <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--gold)' }}>Growth</h3>
              <div className="text-3xl font-black mb-4" style={{ color: 'var(--red)' }}>$997/mo</div>
              <p className="mb-6">Complete local SEO domination for growing businesses</p>
              <ul className="space-y-2 mb-6 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Everything in Starter</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>50+ local citations</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Advanced review management</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Local content creation</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>On-page SEO optimization</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span>Bi-weekly reports</span>
                </li>
              </ul>
              <Link href="/signup" className="btn-lift w-full px-6 py-3 rounded-full font-semibold ripple text-center" style={{ backgroundColor: 'var(--gold)', color: 'var(--dark)' }}>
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
            Ready to Dominate Local Search?
          </h2>
          <p className="text-xl mb-12 text-white/80 fade-in">
            Stop losing customers to competitors. Let's get you on page one of Google Maps and 
            bring in ready-to-buy customers from Florida and beyond.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in">
            <Link href="/signup" className="btn-lift px-8 py-4 rounded-full text-lg font-semibold text-white ripple" style={{ backgroundColor: 'var(--red)' }}>
              Book a Consultation
            </Link>
            <Link href="/signup" className="btn-lift px-8 py-4 rounded-full text-lg font-semibold" style={{ backgroundColor: 'var(--gold)', color: 'var(--dark)' }}>
              Start a Concept
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
