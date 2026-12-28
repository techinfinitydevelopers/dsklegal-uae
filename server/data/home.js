export const home = {
  ticker: {
    label: 'Read:',
    text: 'Law Meets AI',
  },
  email: 'Contactus@dsklegal.com',
  nav: [['About Us','/about'],['Practice Areas','/practice'],['Sectors & Industries','/sectors'],['Knowledge Centre','/knowledge'],['Leadership','/people'],['Careers','/careers']],
  hero: {
    eyebrow: 'Full Service Law Firm · India & UAE',
    title: 'Legal excellence,',
    accent: 'commercial insights,',
    titleTail: 'beyond borders.',
    body: 'Delivering strategic, business-focused legal solutions across borders.',
    stats: [
      { value: '2001', label: 'Established' },
      { value: '350', label: 'Lawyers' },
      { value: '83', label: 'Partners' },
    ],
    caption: { title: 'DSK Legal Services Practice', sub: 'Dubai · Abu Dhabi' },
  },
  values: [
    { n: '01', title: 'Experience', text: 'DSK Legal is committed to excellence in the quality of its work and in meeting client expectations.' },
    { n: '02', title: 'Fairness & Integrity', text: 'DSK Legal is committed to fairness and integrity.' },
    { n: '03', title: 'People', text: 'DSK Legal is committed to assist its people in achieving their professional aspirations.' },
  ],
  profile: {
    eyebrow: 'Firm Overview',
    title: 'A full service law firm with',
    accent: 'solution oriented',
    titleTail: 'and globally minded lawyers',
    paras: [
      'Founded in 2001, DSK Legal has grown into a 350-lawyer firm with offices in Mumbai, New Delhi, Bengaluru, Pune, Abu Dhabi and Dubai. We are consistently recognized by leading global directories such as Chambers & Partners, Legal 500, and IFLR1000 for our quality of service and client-focused approach.',
      'Our UAE practice combines deep commercial insight with strategic legal expertise, advising clients on complex business, corporate and regulatory matters across UAE and UK legal frameworks. We bring a commercially focused and pragmatic approach to cross-border transactions, corporate structuring, governance, risk management and dispute resolution, enabling clients to navigate evolving legal and regulatory landscapes with confidence. DSK Legal’s presence in the UAE further strengthens our ability to serve as a strategic bridge between India and the Middle East and Africa region, facilitating cross-border investment, business expansion and sustainable growth.',
    ],
    link: 'Explore Our Presence',
    imgCaption: 'Dubai · Abu Dhabi',
    imgNote: 'Offices in the UAE',
  },
  recognition: {
    eyebrow: 'Recent Recognitions',
    quote: 'Ranked as an Outstanding Firm by Asialaw Profiles rankings.',
    source: 'Consistently Tier 1, Mumbai & Delhi, Asia-Pacific Legal 500',
    cta: 'View all accolades',
  },
  strengths: {
    eyebrow: 'Our Strengths',
    paras: [
      'DSK Legal’s strength lies in the quality of its lawyers. Their depth of specialization is combined with breadth of experience and a keen commercial focus.',
      'We pride ourselves in having achieved proficiency across diverse service lines, including being recognized by legal journals for aviation, banking and finance, capital markets (debt and equity), corporate & commercial, dispute resolution, environment.',
    ],
    link: 'About DSK Legal',
  },
  testimonials: [
    { quote: 'DSK understand the practicalities of market conditions and provide excellent services. The team have a good understanding about the transactions and requirements of the clients. Based on this, they are able to revert with good inputs on complex structures and provide appropriate documents.', who: 'Chambers and Partners', role: 'Asia-Pacific' },
    { quote: 'The service levels are outstanding and we really appreciate their prompt responsiveness.', who: 'Chambers and Partners', role: 'Asia-Pacific' },
    { quote: 'The technical ability and practical approach of the team sets them apart.', who: 'Legal500', role: 'Asia-Pacific' },
    { quote: 'Precise legal opinions, proactive responses, reasonable fees, responses any hour of the day and good behaviour.', who: 'Asialaw Profiles', role: 'Client feedback' },
    { quote: 'Extremely client focused, quick turnaround, quality delivery, reliable, deep rooted knowledge.', who: 'Legal500', role: 'Asia-Pacific' },
  ],
  practice: {
    eyebrow: 'Our Expertise',
    title: 'Practice Areas',
    sub: 'Delivering strategic, business-focused legal solutions across borders.',
    items: [
      'Banking & Finance', 'Corporate & M&A and Cross-Border Structuring', 'Dispute Resolution & Arbitration', 'Infrastructure & Projects',
      'Private Wealth & Family Businesses', 'Real Estate', 'Regulatory & Compliance', 'Technology',
    ],
  },
  leadership: {
    eyebrow: 'The Firm',
    title: 'Our Leadership',
    slugs: ['anand-desai', 'sajit-suvarna', 'vinodh-kumar'],
    cta: 'Meet our team',
  },
  awards: {
    eyebrow: 'Independent Industry Endorsement',
    title: 'Awards and Recognition',
    logos: Array.from({ length: 13 }, (_, i) => `logos/award${i + 1}.png`), // transparent, trimmed, 500x200 (shown at 250x100)
    ranks: ['Top Tier Firm — IFLR1000 2024','Top Ranked — Chambers 2025 Asia-Pacific','Outstanding Firm — Asialaw Profiles 2024','Top Tier — Legal500 Asia-Pacific 2025','Top 15 ESG Law Firm in Asia — ALB 2024'],
    cta: 'View all awards & rankings',
  },
  knowledge: {
    eyebrow: 'Thought Leadership',
    title: 'Knowledge Centre',
    sub: 'Timely regulatory analyses, case studies, updates, and knowledge briefings authored by DSK Legal practitioners.',
    cards: [
      { tag: 'Periodic Publication', title: 'Monthly Newsletters', text: 'Complete month-by-month digest covering legislative amendments, judicial pronouncements of the Supreme Court of UAE, related statutory changes.', cta: 'Read latest newsletters' },
      { tag: 'Specialised Briefings', title: 'Practice Area Newsletters', text: 'Domain-specific advisories across Banking, Competition, Corporate M&A, Renewable Energy, and Real Estate and more.', cta: 'See practice-area archive' },
    ],
  },
  offices: {
    eyebrow: 'Strategic Locations',
    title: 'Our Offices',
    sub: 'Offices in Dubai and Abu Dhabi, alongside our offices across India.',
    cities: [
      { img: 'office-6.jpg', city: 'Dubai', note: '+971 50 450 4026' },
      { img: 'office-7.jpg', city: 'Abu Dhabi', note: '+971 50 450 4026' },
      { img: 'office-1.jpg', city: 'Mumbai', note: '+91-22-6658-8000' },
      { img: 'office-2.jpg', city: 'New Delhi', note: '+91-11-4661-6666' },
      { img: 'office-3.jpg', city: 'Bengaluru', note: '+91-80-6954-8770' },
      { img: 'office-4.jpg', city: 'Pune', note: '020-44230233' },
      { img: 'office-5.jpg', city: 'Chennai', note: '044-4793 0801' },
    ],
  },
  footer: {
    offices: ['Abu Dhabi', 'Dubai', 'Mumbai Office', 'Mumbai - Litigation Office', 'New Delhi Office', 'Bengaluru Office', 'Chennai', 'Pune Office'],
    links: [{ label: 'Home', href: '/' }, { label: 'Leadership', href: '/people' }, { label: 'Careers', href: '/careers' }, { label: 'Contact Us', href: '/contact' }],
    firm: ['Home', 'Leadership', 'Careers', 'Contact Us'],
    mailing: 'Receive monthly knowledge insights, legal briefings and firm updates directly to your inbox.',
    social: { linkedin: 'https://www.linkedin.com/company/dsk-legal/', instagram: 'https://www.instagram.com/dsklegal/' },
    disclaimer: 'We hereby declare that the information given on this website about DSK Legal is true.',
    copyright: '© 2026 DSK Legal. All rights reserved.',
  },
};
