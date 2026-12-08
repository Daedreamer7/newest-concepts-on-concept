'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function MarketingAssistantServicesPage() {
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
            <span className="font-semibold" style={{ color: 'var(--red)' }}>Assistant Services</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 relative overflow-hidden">
        {/* Hero Background with Red Overlay */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 opacity-20" style={{ background: 'linear-gradient(to right, var(--red), var(--red))' }}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-4 opacity-30">
              <div className="text-8xl">💻</div>
              <div className="text-8xl">🧹</div>
              <div className="text-8xl">📝</div>
            </div>
          </div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-in">
              <h1 className="text-5xl md:text-7xl font-black mb-6" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)', lineHeight: '0.9' }}>
                Need It Done<br />Yesterday?
              </h1>
              <p className="text-xl mb-8">
                Hire us for a day or keep us on retainer. Virtual assistant power, office cleaning, 
                content systems, admin tasks — real execution that moves your business forward.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/signup" className="btn-lift px-6 py-3 rounded-full text-white font-semibold ripple" style={{ backgroundColor: 'var(--red)' }}>
                  Build with Us
                </Link>
                <Link href="/services/assistant-services" className="btn-lift px-6 py-3 rounded-full font-semibold" style={{ border: '2px solid var(--red)', color: 'var(--red)' }}>
                  View All Services
                </Link>
              </div>
            </div>
            
            <div className="fade-in">
              <div className="glassmorphism p-8 rounded-3xl">
                <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--gold)' }}>Today&apos;s Special</h3>
                <div className="text-4xl font-black mb-2" style={{ color: 'var(--red)' }}>Flat Rate</div>
                <p className="mb-4">Full day of execution. No limits.</p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>8 hours of focused work</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Any task on our menu</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Progress updates</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span>Florida local or remote</span>
                  </li>
                </ul>
                <Link href="/signup" className="btn-lift w-full px-6 py-3 rounded-full text-white font-semibold ripple text-center" style={{ backgroundColor: 'var(--gold)', color: 'var(--dark)' }}>
                  Lock In Your Day
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black text-center mb-12 fade-in" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)' }}>
            What We Execute
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Virtual Assistant */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--red)' }}>Virtual Assistant</h3>
              <p className="mb-4">Email management, scheduling, customer service, data entry, research.</p>
            </div>

            {/* Content Creation */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">✍️</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--red)' }}>Content Systems</h3>
              <p className="mb-4">Blog posts, social media, newsletters, video scripts, content calendars.</p>
            </div>

            {/* Office Cleaning */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">🧹</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--red)' }}>Office Cleaning</h3>
              <p className="mb-4">Deep cleans, recurring maintenance, post-construction, move-in/out.</p>
            </div>

            {/* Admin Tasks */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--red)' }}>Admin Tasks</h3>
              <p className="mb-4">Invoicing, bookkeeping, document prep, filing, organization.</p>
            </div>

            {/* Marketing Support */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--red)' }}>Marketing Support</h3>
              <p className="mb-4">Social media management, ad setup, email campaigns, analytics.</p>
            </div>

            {/* Project Management */}
            <div className="glassmorphism p-6 rounded-3xl fade-in neumorphic-hover">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--red)' }}>Project Management</h3>
              <p className="mb-4">Task tracking, team coordination, deadline management, reporting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16" style={{ backgroundColor: 'var(--dark)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-black text-center mb-12 fade-in" style={{ fontFamily: 'Open Sans, sans-serif', color: 'white' }}>
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center fade-in">
              <div className="text-3xl font-bold mb-2" style={{ color: 'var(--gold)' }}>1</div>
              <h3 className="text-lg font-bold mb-2 text-white">Book Your Day</h3>
              <p className="text-white/70 text-sm">Pick a date and tell us your priorities</p>
            </div>
            
            <div className="text-center fade-in">
              <div className="text-3xl font-bold mb-2" style={{ color: 'var(--gold)' }}>2</div>
              <h3 className="text-lg font-bold mb-2 text-white">We Plan</h3>
              <p className="text-white/70 text-sm">Create your execution roadmap</p>
            </div>
            
            <div className="text-center fade-in">
              <div className="text-3xl font-bold mb-2" style={{ color: 'var(--gold)' }}>3</div>
              <h3 className="text-lg font-bold mb-2 text-white">We Execute</h3>
              <p className="text-white/70 text-sm">8 hours of focused work</p>
            </div>
            
            <div className="text-center fade-in">
              <div className="text-3xl font-bold mb-2" style={{ color: 'var(--gold)' }}>4</div>
              <h3 className="text-lg font-bold mb-2 text-white">You Win</h3>
              <p className="text-white/70 text-sm">Deliverables + progress report</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6 fade-in" style={{ fontFamily: 'Open Sans, sans-serif', color: 'var(--red)' }}>
            Ready to Execute?
          </h2>
          <p className="text-xl mb-12 fade-in">
            Stop putting off what needs to get done. One day with us = weeks of progress.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in">
            <Link href="/signup" className="btn-lift px-8 py-4 rounded-full text-lg font-semibold text-white ripple" style={{ backgroundColor: 'var(--red)' }}>
              Build with Us
            </Link>
            <Link href="/signup" className="btn-lift px-8 py-4 rounded-full text-lg font-semibold" style={{ border: '2px solid var(--red)', color: 'var(--red)' }}>
              Discuss Ongoing Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
