import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MapPin, DollarSign, Clock, Users, Target, Award, TrendingUp, ArrowRight, Briefcase, Heart, CheckCircle } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/careers" },
  title: 'Careers — Join Our Team in Pace, FL',
  description: 'Join the Concepts On Concepts team. We\'re hiring business builders, marketers, developers, and operations experts in Pace, Florida. Build your career with us.',
  openGraph: {
    title: 'Careers | Concepts On Concepts',
    description: 'Join our team of business builders and innovators in Pace, FL.',
    images: ['/concepts-on-concepts-social-card.jpg'],
  },
};

const openPositions = [
  {
    title: 'Business Development Specialist',
    department: 'Sales & Marketing',
    type: 'Full-Time',
    location: 'Pace, FL',
    experience: '2-3 years',
    salary: '$60,000 - $80,000',
    description: 'Help local businesses grow through our proven business building systems.',
    responsibilities: [
      'Consult with local business owners',
      'Develop growth strategies',
      'Manage client relationships',
      'Achieve sales targets'
    ],
    requirements: [
      'Experience in business consulting or sales',
      'Strong communication skills',
      'Knowledge of local market',
      'Results-driven mindset'
    ],
    benefits: [
      'Base salary + commission',
      'Flexible work arrangements',
      'Professional development budget',
      'Health insurance stipend'
    ]
  },
  {
    title: 'Digital Marketing Manager',
    department: 'Marketing',
    type: 'Full-Time',
    location: 'Remote (Pace, FL preferred)',
    experience: '3-5 years',
    salary: '$65,000 - $85,000',
    description: 'Lead digital marketing strategies for our clients and internal marketing.',
    responsibilities: [
      'Manage client marketing campaigns',
      'SEO and content strategy',
      'Social media management',
      'Analytics and reporting'
    ],
    requirements: [
      'Proven digital marketing experience',
      'Google Ads and SEO expertise',
      'Strong analytical skills',
      'Client management experience'
    ],
    benefits: [
      'Competitive salary',
      'Remote work flexibility',
      'Continuing education allowance',
      'Performance bonuses'
    ]
  },
  {
    title: 'Virtual Assistant Team Lead',
    department: 'Operations',
    type: 'Full-Time',
    location: 'Pace, FL',
    experience: '3+ years',
    salary: '$50,000 - $65,000',
    description: 'Lead our VA team and ensure exceptional service delivery for clients.',
    responsibilities: [
      'Manage team of virtual assistants',
      'Quality control and training',
      'Client relationship management',
      'Process optimization'
    ],
    requirements: [
      'Previous VA or operations experience',
      'Leadership and management skills',
      'Excellent organizational abilities',
      'Tech-savvy and detail-oriented'
    ],
    benefits: [
      'Leadership role with growth potential',
      'Health benefits',
      'Paid time off',
      'Team building activities'
    ]
  },
  {
    title: 'Web Developer (Full-Stack)',
    department: 'Technology',
    type: 'Full-Time',
    location: 'Remote',
    experience: '2-4 years',
    salary: '$70,000 - $90,000',
    description: 'Build custom websites and applications for our business build clients.',
    responsibilities: [
      'Develop custom WordPress/Next.js sites',
      'Integrate booking and payment systems',
      'Optimize for performance and SEO',
      'Provide technical support'
    ],
    requirements: [
      'Strong full-stack development skills',
      'Experience with modern frameworks',
      'Understanding of SEO best practices',
      'Problem-solving mindset'
    ],
    benefits: [
      'Fully remote position',
      'Latest tech equipment',
      'Conference budget',
      'Flexible hours'
    ]
  }
];

const companyBenefits = [
  {
    icon: DollarSign,
    title: 'Competitive Compensation',
    description: 'Above-market salaries with performance bonuses and commission opportunities'
  },
  {
    icon: Clock,
    title: 'Work-Life Balance',
    description: 'Flexible schedules, remote options, and generous PTO policy'
  },
  {
    icon: Users,
    title: 'Team Culture',
    description: 'Collaborative environment with regular team events and activities'
  },
  {
    icon: Target,
    title: 'Growth Opportunities',
    description: 'Professional development budget and clear career advancement paths'
  },
  {
    icon: Award,
    title: 'Recognition Program',
    description: 'Monthly awards, spot bonuses, and public recognition for achievements'
  },
  {
    icon: Heart,
    title: 'Health & Wellness',
    description: 'Health insurance stipend, mental health support, and wellness programs'
  }
];

export default function CareersPage() {
  return (
    <div className="bg-[#ffffff]">

      <PageHero
        label="Join Our Team"
        title="Build Your Career While Building Businesses"
        subtitle="Join a team that's transforming local businesses in Northwest Florida. Grow your skills, make an impact, and build your future with us."
      />

      {/* Why Join Us */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="headline-font text-4xl font-black text-[#f22f46] md:text-6xl mb-4">
              Why Work With Us
            </h2>
            <p className="text-xl text-[#1a1a1a]/80 max-w-3xl mx-auto">
              We're not just building businesses - we're building careers. Join a team 
              that values growth, innovation, and making a real difference.
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {companyBenefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#f22f46]/10 rounded-full mb-4">
                  <benefit.icon className="w-8 h-8 text-[#f22f46]" />
                </div>
                <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">{benefit.title}</h3>
                <p className="text-[#1a1a1a]/70">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <h2 className="headline-font text-4xl font-black text-[#f22f46] md:text-6xl mb-4">
              Open Positions
            </h2>
            <p className="text-xl text-[#1a1a1a]/80">
              We're always looking for talented people to join our team.
            </p>
          </div>
          
          <div className="grid gap-8">
            {openPositions.map((position, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-lg">
                <div className="flex flex-wrap items-start gap-4 mb-6">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#1a1a1a] mb-2">{position.title}</h3>
                    <p className="text-[#1a1a1a]/70 mb-4">{position.description}</p>
                    
                    <div className="flex flex-wrap gap-3 mb-4">
                      <span className="px-3 py-1 bg-[#f22f46]/10 text-[#f22f46] text-sm font-semibold rounded-full">
                        {position.type}
                      </span>
                      <span className="px-3 py-1 bg-[#d4af37]/10 text-[#d4af37] text-sm font-semibold rounded-full">
                        {position.department}
                      </span>
                      <span className="px-3 py-1 bg-[#1a1a1a]/10 text-[#1a1a1a] text-sm font-semibold rounded-full flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {position.location}
                      </span>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full flex items-center gap-1">
                        <DollarSign className="w-3 h-3" />
                        {position.salary}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="font-semibold text-[#1a1a1a] mb-3">What You'll Do:</h4>
                    <ul className="space-y-2">
                      {position.responsibilities.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-[#1a1a1a]/70">
                          <div className="w-1 h-1 bg-[#d4af37] rounded-full mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-[#1a1a1a] mb-3">What You'll Bring:</h4>
                    <ul className="space-y-2">
                      {position.requirements.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-[#1a1a1a]/70">
                          <div className="w-1 h-1 bg-[#d4af37] rounded-full mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="border-t mt-6 pt-6">
                  <h4 className="font-semibold text-[#1a1a1a] mb-3">Benefits:</h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {position.benefits.map((benefit, i) => (
                      <span key={i} className="text-sm px-3 py-1 bg-[#ffffff] text-[#1a1a1a] rounded-full">
                        {benefit}
                      </span>
                    ))}
                  </div>
                  
                  <button className="btn-lift inline-flex items-center gap-2 px-6 py-3 bg-[#f22f46] text-white font-semibold rounded-full hover:bg-[#f22f46]/90 transition">
                    Apply Now
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Culture */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="headline-font text-4xl font-black text-[#f22f46] md:text-6xl mb-6">
                Our Culture
              </h2>
              <p className="text-xl text-[#1a1a1a]/80 mb-8">
                We're a team of builders, innovators, and problem-solvers who are passionate 
                about helping local businesses succeed. Our culture is built on trust, 
                transparency, and continuous growth.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center text-white font-bold">
                    !
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a] mb-2">No Ghosting Culture</h3>
                    <p className="text-[#1a1a1a]/70">We communicate openly, honestly, and consistently. No surprises, no disappearing acts.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center text-white font-bold">
                    ⚡
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a] mb-2">Bias for Action</h3>
                    <p className="text-[#1a1a1a]/70">We move fast, learn quickly, and aren't afraid to try new things. Progress over perfection.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center text-white font-bold">
                    🎯
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a] mb-2">Client Obsessed</h3>
                    <p className="text-[#1a1a1a]/70">Our clients' success is our success. We go above and beyond to deliver exceptional results.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-[#ffffff] p-8 rounded-3xl">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-4xl font-black text-[#f22f46] mb-2">15+</div>
                  <p className="text-sm text-[#1a1a1a]/70">Team Members</p>
                </div>
                <div>
                  <div className="text-4xl font-black text-[#f22f46] mb-2">4.9★</div>
                  <p className="text-sm text-[#1a1a1a]/70">Team Satisfaction</p>
                </div>
                <div>
                  <div className="text-4xl font-black text-[#f22f46] mb-2">85%</div>
                  <p className="text-sm text-[#1a1a1a]/70">Internal Promotions</p>
                </div>
                <div>
                  <div className="text-4xl font-black text-[#f22f46] mb-2">100%</div>
                  <p className="text-sm text-[#1a1a1a]/70">Remote-Friendly</p>
                </div>
              </div>
              
              <div className="mt-8 p-6 bg-white rounded-2xl">
                <h3 className="font-bold text-[#1a1a1a] mb-4">Team Perks</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full" />
                    Monthly team lunches and events
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full" />
                    Professional development budget
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full" />
                    Flexible work arrangements
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#d4af37] rounded-full" />
                    Health and wellness programs
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Growth & Development */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-12">
            <TrendingUp className="w-16 h-16 text-[#f22f46] mx-auto mb-6" />
            <h2 className="headline-font text-4xl font-black text-[#f22f46] md:text-6xl mb-4">
              Grow With Us
            </h2>
            <p className="text-xl text-[#1a1a1a]/80">
              We invest in our team's growth. Your success is our success.
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2">
            <div className="bg-white p-6 rounded-2xl">
              <Briefcase className="w-8 h-8 text-[#d4af37] mb-4" />
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Career Pathways</h3>
              <p className="text-[#1a1a1a]/70 mb-4">
                Clear advancement paths from specialist to leadership roles. 
                85% of our leadership team started in entry positions.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Quarterly performance reviews
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Personalized development plans
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Mentorship programs
                </li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-2xl">
              <Award className="w-8 h-8 text-[#d4af37] mb-4" />
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Learning & Development</h3>
              <p className="text-[#1a1a1a]/70 mb-4">
                Annual budget for courses, certifications, conferences, and training. 
                We pay for your growth because it benefits everyone.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  $2,000 annual training budget
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Access to online learning platforms
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Regular skill-sharing workshops
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20 bg-[#f22f46]">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="headline-font text-4xl font-black text-white md:text-6xl mb-6">
            Ready to Join Us?
          </h2>
          <p className="text-xl text-white/85 mb-12">
            Our application process is simple and transparent. No ghosting, no endless waiting.
          </p>
          
          <div className="grid gap-6 md:grid-cols-4 mb-12">
            <div>
              <div className="w-12 h-12 bg-white text-[#f22f46] rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                1
              </div>
              <h3 className="font-bold text-white mb-2">Apply</h3>
              <p className="text-white/70 text-sm">Submit your resume and cover letter</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white text-[#f22f46] rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                2
              </div>
              <h3 className="font-bold text-white mb-2">Screening Call</h3>
              <p className="text-white/70 text-sm">30-minute video interview</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white text-[#f22f46] rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                3
              </div>
              <h3 className="font-bold text-white mb-2">Team Interview</h3>
              <p className="text-white/70 text-sm">Meet the team and discuss role</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-white text-[#f22f46] rounded-full flex items-center justify-center font-bold mx-auto mb-3">
                4
              </div>
              <h3 className="font-bold text-white mb-2">Offer</h3>
              <p className="text-white/70 text-sm">Receive decision within 48 hours</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-lift inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#f22f46] font-bold hover:bg-white/90 transition">
              View Open Positions
              <Briefcase className="w-5 h-5" />
            </button>
            <Link href="/contact" className="btn-lift inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-white text-white font-bold hover:bg-white hover:text-[#f22f46] transition">
              Ask Questions
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
