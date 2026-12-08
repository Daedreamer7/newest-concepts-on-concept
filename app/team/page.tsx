import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Mail, Phone, MapPin, Link as LinkIcon, CheckCircle, Award, Target } from 'lucide-react';
import { PageHero } from '@/components/layout/page-hero';

export const metadata: Metadata = {
  alternates: { canonical: "https://conceptsonconcepts.net/team" },
  robots: { index: false, follow: false },
  title: 'Meet the Team — Business Building',
  description: 'Meet the team behind Concepts On Concepts. Business builders, marketers, and operations experts dedicated to your success in Florida.',
  openGraph: {
    title: 'Meet Our Team | Concepts On Concepts',
    description: 'The experts who turn your business ideas into profitable realities.',
    images: ['/concepts-on-concepts-social-card.jpg'],
  },
};

const teamMembers = [
  {
    name: 'Alex Thompson',
    title: 'Founder & Lead Strategist',
    bio: '10+ years building businesses from scratch. Specializes in turning ideas into cash-flowing companies. Built and sold 3 businesses before starting Concepts On Concepts.',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    expertise: [
      'Business Strategy & Planning',
      'Brand Development',
      'Marketing Systems',
      'Operations Design'
    ],
    certifications: [
      'Google Business Profile Certified',
      'HubSpot Inbound Marketing',
      'Facebook Blueprint Certified'
    ],
    achievements: [
      'Built 3 profitable businesses',
      'Generated $2M+ for clients',
      '50+ successful launches'
    ],
    contact: {
      email: 'alex@conceptsonconcepts.net',
      phone: '+1-850-555-0123',
      linkedin: 'linkedin.com/in/alexthompson'
    },
    location: 'Florida'
  },
  {
    name: 'Sarah Chen',
    title: 'Marketing Director',
    bio: 'Digital marketing expert with 8+ years driving growth for local businesses. Masters in Digital Marketing from FSU. Passionate about helping small businesses compete with big players.',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    expertise: [
      'Local SEO & Google Maps',
      'Social Media Marketing',
      'Content Strategy',
      'PPC & Advertising'
    ],
    certifications: [
      'Google Ads Certified',
      'Facebook Marketing Expert',
      'SEO Specialist Certified'
    ],
    achievements: [
      '100+ page one rankings',
      '500% ROI for clients',
      '10K+ social media followers managed'
    ],
    contact: {
      email: 'sarah@conceptsonconcepts.net',
      phone: '+1-850-555-0124',
      linkedin: 'linkedin.com/in/sarahchen',
    },
    location: 'Pensacola, FL'
  },
  {
    name: 'Marcus Rodriguez',
    title: 'Operations Manager',
    bio: 'Operations expert who turns chaos into systems. 12+ years optimizing business processes. Specializes in building scalable operations for service businesses.',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    expertise: [
      'Process Optimization',
      'CRM Implementation',
      'Team Management',
      'Quality Assurance'
    ],
    certifications: [
      'Six Sigma Green Belt',
      'Project Management Professional',
      'Scrum Master Certified'
    ],
    achievements: [
      'Reduced costs by 40% for clients',
      'Implemented 20+ CRM systems',
      'Managed teams of 50+ people'
    ],
    contact: {
      email: 'marcus@conceptsonconcepts.net',
      phone: '+1-850-555-0125',
      linkedin: 'linkedin.com/in/marcusrodriguez'
    },
    location: 'Florida'
  },
  {
    name: 'Jennifer Foster',
    title: 'Lead Designer & Brand Strategist',
    bio: 'Creative director with 9+ years building memorable brands. BA in Graphic Design from UWF. Expert in creating brand identities that convert and scale.',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    expertise: [
      'Brand Identity Design',
      'UI/UX Design',
      'Logo Development',
      'Marketing Materials'
    ],
    certifications: [
      'Adobe Certified Expert',
      'Google UX Design Certificate',
      'Brand Strategy Certified'
    ],
    achievements: [
      'Designed 100+ logos',
      'Increased conversion rates by 300%',
      'Won 3 design awards'
    ],
    contact: {
      email: 'jennifer@conceptsonconcepts.net',
      phone: '+1-850-555-0126',
      linkedin: 'linkedin.com/in/jenniferfoster',
      twitter: '@jenniferfoster'
    },
    location: 'Gulf Breeze, FL'
  },
  {
    name: 'David Williams',
    title: 'Senior Developer',
    bio: 'Full-stack developer with 8+ years building custom websites and applications. Expert in creating high-converting, fast-loading websites that rank well.',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    expertise: [
      'Web Development',
      'E-commerce Solutions',
      'Database Design',
      'API Integration'
    ],
    certifications: [
      'AWS Certified Developer',
      'Google Mobile Sites Certified',
      'React Developer Certified'
    ],
    achievements: [
      'Built 200+ websites',
      '99.9% uptime record',
      'Page speed scores 95+'
    ],
    contact: {
      email: 'david@conceptsonconcepts.net',
      phone: '+1-850-555-0127',
      linkedin: 'linkedin.com/in/davidwilliams'
    },
    location: 'Milton, FL'
  },
  {
    name: 'Amanda Mitchell',
    title: 'Client Success Manager',
    bio: 'Dedicated to ensuring every client achieves their goals. 6+ years in client relations and project management. The glue that holds everything together.',
    image: '/concepts-on-concepts-founder-portrait.jpg',
    expertise: [
      'Client Relationship Management',
      'Project Coordination',
      'Quality Control',
      'Communication Strategy'
    ],
    certifications: [
      'PMP Certified',
      'Customer Success Certified',
      'Agile Practitioner'
    ],
    achievements: [
      '98% client satisfaction rate',
      'Managed 100+ projects',
      'Zero missed deadlines'
    ],
    contact: {
      email: 'amanda@conceptsonconcepts.net',
      phone: '+1-850-555-0128',
      linkedin: 'linkedin.com/in/amandamitchell'
    },
    location: 'Florida'
  }
];

export default function TeamPage() {
  return (
    <div className="bg-[#ffffff]">

      <PageHero
        label="The Experts"
        title="Meet Your Dream Team"
        subtitle="Business builders, marketers, designers, and operations experts dedicated to turning your ideas into profitable realities. Based right here in Florida."
      />

      {/* Team Stats */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-[#f22f46]">6</div>
              <div className="text-sm text-[#1a1a1a]/70">Core Team Members</div>
            </div>
            <div>
              <div className="text-4xl font-black text-[#f22f46]">50+</div>
              <div className="text-sm text-[#1a1a1a]/70">Years Combined Experience</div>
            </div>
            <div>
              <div className="text-4xl font-black text-[#f22f46]">15+</div>
              <div className="text-sm text-[#1a1a1a]/70">Certifications</div>
            </div>
            <div>
              <div className="text-4xl font-black text-[#f22f46]">100%</div>
              <div className="text-sm text-[#1a1a1a]/70">Local to Northwest Florida</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members Grid */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-lg">
                <div className="text-center mb-6">
                  <div className="relative inline-block mb-4">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={120}
                      height={120}
                      className="rounded-full mx-auto"
                    />
                    <div className="absolute bottom-0 right-0 bg-[#d4af37] rounded-full p-2">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#1a1a1a]">{member.name}</h3>
                  <p className="text-[#f22f46] font-semibold">{member.title}</p>
                  <div className="flex items-center justify-center gap-1 text-sm text-[#1a1a1a]/70 mt-1">
                    <MapPin className="w-3 h-3" />
                    {member.location}
                  </div>
                </div>

                <p className="text-[#1a1a1a]/80 mb-6 text-sm">{member.bio}</p>

                <div className="mb-6">
                  <h4 className="font-semibold text-[#1a1a1a] mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4 text-[#f22f46]" />
                    Expertise
                  </h4>
                  <ul className="space-y-1">
                    {member.expertise.map((skill, i) => (
                      <li key={i} className="text-sm text-[#1a1a1a]/70 flex items-center gap-2">
                        <div className="w-1 h-1 bg-[#d4af37] rounded-full" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-[#1a1a1a] mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#f22f46]" />
                    Achievements
                  </h4>
                  <ul className="space-y-1">
                    {member.achievements.map((achievement, i) => (
                      <li key={i} className="text-sm text-[#1a1a1a]/70 flex items-center gap-2">
                        <div className="w-1 h-1 bg-[#d4af37] rounded-full" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t pt-4">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {member.certifications.slice(0, 2).map((cert, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-[#f22f46]/10 text-[#f22f46] rounded-full">
                        {cert}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <a
                      href={`mailto:${member.contact.email}`}
                      aria-label={`Email ${member.name}`}
                      className="flex-1 text-center p-2 bg-[#f22f46] text-white rounded-lg hover:bg-[#f22f46]/80 transition text-sm"
                    >
                      <Mail className="w-4 h-4 mx-auto" />
                    </a>
                    <a
                      href={`tel:${member.contact.phone}`}
                      aria-label={`Call ${member.name}`}
                      className="flex-1 text-center p-2 bg-[#d4af37] text-white rounded-lg hover:bg-[#d4af37]/80 transition text-sm"
                    >
                      <Phone className="w-4 h-4 mx-auto" />
                    </a>
                    {member.contact.linkedin && (
                      <a
                        href={`https://${member.contact.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name}'s LinkedIn`}
                        className="flex-1 text-center p-2 bg-[#1a1a1a] text-white rounded-lg hover:bg-[#1a1a1a]/80 transition text-sm"
                      >
                        <LinkIcon className="w-4 h-4 mx-auto" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="headline-font text-4xl font-black text-[#f22f46] md:text-6xl mb-6">
                Our Values
              </h2>
              <p className="text-xl text-[#1a1a1a]/80 mb-8">
                We're not just another agency. We're business builders who live and breathe 
                entrepreneurship. Our values guide everything we do.
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#f22f46] rounded-full flex items-center justify-center text-white font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a] mb-2">No Ghosting Guaranteed</h3>
                    <p className="text-[#1a1a1a]/70">We show up, we communicate, we deliver. No disappearing acts.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#f22f46] rounded-full flex items-center justify-center text-white font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a] mb-2">Obsessed with Results</h3>
                    <p className="text-[#1a1a1a]/70">Your success is our success. We measure everything by outcomes.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#f22f46] rounded-full flex items-center justify-center text-white font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a] mb-2">Local First, Always</h3>
                    <p className="text-[#1a1a1a]/70">We're part of the Northwest Florida community. We invest in local success.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-[#ffffff] p-8 rounded-3xl">
              <h3 className="text-2xl font-bold text-[#f22f46] mb-6">Why Work With Us?</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-[#1a1a1a]">Real team, not freelancers</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-[#1a1a1a]">Local experts who understand your market</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-[#1a1a1a]">Proven track record with real results</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-[#1a1a1a]">Full-service under one roof</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-[#1a1a1a]">Transparent communication and pricing</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#f22f46]">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="headline-font text-4xl font-black text-white md:text-6xl mb-6">
            Ready to Meet Your Team?
          </h2>
          <p className="text-xl text-white/85 mb-8">
            Schedule a free discovery call and see how we can help build your business.
          </p>
          <Link href="/book" className="btn-lift inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-[#f22f46] font-bold hover:bg-white/90 transition">
            Book a Consultation
            <Target className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
