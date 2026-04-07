export const SITE = {
  name: 'Jwils Strategy Consult',
  tagline: 'Full-Service Marketing & Growth Agency',
  email: 'info@jwilsstrategy.com',
  phone: '+233 500 860 750',
  whatsapp: '233500860750',
  location: 'Accra, Ghana',
  domain: 'https://jwilsstrategy.com',
  instagram: 'https://www.instagram.com/miss_abena_wilson',
  linkedin: 'https://www.linkedin.com/in/miss-abena-wilson-190b02354/',
  youtube: 'https://www.youtube.com/@missabenawilson',
  facebook: '#',
  tiktok: '#',
};

export const NAV_LINKS = [
  { label: 'Home',         path: '/' },
  { label: 'About',        path: '/about' },
  { label: 'Services',     path: '/services' },
  { label: 'Portfolio',    path: '/portfolio' },
  { label: 'Membership',   path: '/membership' },
  { label: 'Contact',      path: '/contact' },
];

export const SERVICES = [
  {
    id: 'strategy',
    icon: 'fa-chess',
    title: 'Marketing Strategy',
    short: 'Custom roadmaps for measurable business growth.',
    description: 'We develop data-driven marketing strategies tailored to your business goals — helping you reach the right audience, at the right time, with the right message.',
    features: ['Market research & analysis', 'Competitor benchmarking', 'Go-to-market planning', 'KPI tracking & reporting'],
    category: 'Strategy',
  },
  {
    id: 'social',
    icon: 'fa-share-nodes',
    title: 'Social Media Management',
    short: 'Consistent, engaging presence across all platforms.',
    description: 'We manage your social media from end to end — content creation, scheduling, community management, and performance reporting.',
    features: ['Content calendar creation', 'Daily posting & scheduling', 'Community engagement', 'Monthly performance reports'],
    category: 'Social',
  },
  {
    id: 'ads',
    icon: 'fa-bullseye',
    title: 'Paid Advertising',
    short: 'Targeted Meta & Google campaigns that convert.',
    description: 'We create and manage high-converting paid ad campaigns on Meta (Facebook & Instagram) and Google that drive traffic, leads, and sales.',
    features: ['Google Ads setup & management', 'Meta Ads (Facebook & Instagram)', 'Retargeting campaigns', 'A/B testing & optimization'],
    category: 'Ads',
  },
  {
    id: 'content',
    icon: 'fa-film',
    title: 'Content Creation & Production',
    short: 'High-quality visuals and video for your brand.',
    description: 'From photo shoots to reels, we produce compelling brand content that tells your story and attracts your ideal customer.',
    features: ['Brand photography direction', 'Reels & short-form video', 'Graphic design & visuals', 'Content strategy & planning'],
    category: 'Content',
  },
  {
    id: 'branding',
    icon: 'fa-palette',
    title: 'Branding & Brand Positioning',
    short: 'Build a brand identity that stands out and sells.',
    description: 'We craft distinctive brand identities — from visual identity to brand messaging — that position your business as the premium choice.',
    features: ['Logo & visual identity', 'Brand guidelines', 'Brand messaging & tone', 'Positioning strategy'],
    category: 'Branding',
  },
  {
    id: 'growth',
    icon: 'fa-chart-line',
    title: 'Business Growth Consulting',
    short: 'Strategic guidance to scale your business.',
    description: 'One-on-one consulting to help you identify growth opportunities, optimize systems, and scale sustainably.',
    features: ['Business audit', 'Revenue growth strategy', 'Systems & process optimization', 'Quarterly growth planning'],
    category: 'Strategy',
  },
];

export const PROCESS_STEPS = [
  { step: '01', title: 'Consultation', desc: 'We start by understanding your business goals, challenges, and current marketing position.' },
  { step: '02', title: 'Strategy', desc: 'We develop a custom marketing strategy tailored to your business, audience, and budget.' },
  { step: '03', title: 'Implementation', desc: 'We execute and manage campaigns, content, and ads with precision and consistency.' },
  { step: '04', title: 'Growth', desc: 'We monitor performance, report results, and continuously optimize for better outcomes.' },
];

export const WHY_CHOOSE = [
  { icon: 'fa-chart-line',   title: 'Results-Driven',       desc: 'Every strategy is built around measurable outcomes — not vanity metrics.' },
  { icon: 'fa-gem',          title: 'Premium Positioning',  desc: 'We help brands communicate value and stand out in competitive markets.' },
  { icon: 'fa-users',        title: 'Professional Team',    desc: 'A dedicated team of marketing specialists with cross-industry expertise.' },
  { icon: 'fa-layer-group',  title: 'Full-Service',         desc: 'From strategy to execution — everything you need under one roof.' },
  { icon: 'fa-database',     title: 'Data-Driven',          desc: 'Decisions backed by data, analytics, and continuous performance tracking.' },
  { icon: 'fa-globe',        title: 'Local & International', desc: 'We work with clients across Ghana and internationally.' },
];

export const PORTFOLIO_ITEMS = [
  { id: 1, client: 'Treasure Corner Beauty', service: 'Social Media Management', category: 'Social', result: 'Increased engagement by 70%', description: 'Full social media management including content creation, posting, and community engagement.', image: null },
  { id: 2, client: 'Skin Zone Spa', service: 'Branding & Content', category: 'Branding', result: 'Complete brand refresh', description: 'Brand identity redesign with new visual guidelines and content strategy implementation.', image: null },
  { id: 3, client: 'Drivers Link Centre', service: 'Paid Advertising', category: 'Ads', result: 'Increased leads by 85%', description: 'Google and Meta ad campaigns driving qualified traffic and converting leads.', image: null },
  { id: 4, client: 'Sizimi Group (Go Mode)', service: 'Marketing Strategy', category: 'Strategy', result: 'Structured growth plan', description: 'Comprehensive marketing strategy and go-to-market plan for brand expansion.', image: null },
  { id: 5, client: 'Jwils Fashion & Modeling', service: 'Content Production', category: 'Content', result: 'Viral content series', description: 'Full production and execution of content series that drove organic reach and brand awareness.', image: null },
  { id: 6, client: 'Black Star Royal Resort', service: 'Social Media Management', category: 'Social', result: 'Brand visibility growth', description: 'Monthly social media management with targeted campaigns and engagement strategy.', image: null },
  { id: 7, client: 'Beauty by Fela', service: 'Branding', category: 'Branding', result: 'Professional brand identity', description: 'Logo, brand guidelines, and visual identity system for growing beauty brand.', image: null },
  { id: 8, client: 'Relic Casa Ltd', service: 'Marketing Strategy', category: 'Strategy', result: 'Market entry strategy', description: 'Full marketing and business growth strategy for luxury brand market entry.', image: null },
];

export const PORTFOLIO_CATEGORIES = ['All', 'Social', 'Ads', 'Branding', 'Content', 'Strategy'];

export const TESTIMONIALS = [
  { id: 1, name: 'Mrs. Hannah Kuffour', role: 'Owner — Go Mode', image: '/images/Testimonial-1.jpg', text: "Judith's branding strategy transformed our approach. Her insights were invaluable and truly helped us connect with our audience on a deeper level.", stars: 5 },
  { id: 2, name: 'Sir Eyram Abusah Bless', role: 'Manager — Relic Casa Ltd', image: '/images/Testimonial-2.jpg', text: "Working with Judith was a game-changer for our social media. Her professionalism and creativity are second to none.", stars: 5 },
  { id: 3, name: 'Ms Fella Precious Makafui', role: 'CEO — Skin Zone Spa', image: '/images/Testimonial-3.jpg', text: "The clarity and structure Judith brought to our marketing was exactly what we needed. We saw results within the first month.", stars: 5 },
];

export const FAQS = [
  { q: 'How do I get started?', a: 'Book a free consultation call and we will walk you through everything — your goals, our process, and the best package for your business.' },
  { q: 'Do you work with international clients?', a: 'Yes. We work with clients locally in Ghana and internationally. All our services can be delivered remotely.' },
  { q: 'Do you offer monthly packages?', a: 'Yes, we offer flexible monthly retainer packages for ongoing services like social media management and paid advertising.' },
  { q: 'How long does it take to see results?', a: 'It depends on the service. Paid advertising can show results in days. Brand building and organic growth typically take 2–3 months of consistent effort.' },
  { q: 'What industries do you specialize in?', a: 'We have worked across beauty, lifestyle, hospitality, fashion, real estate, and professional services — both for startups and established businesses.' },
  { q: 'Can I book a one-time strategy session?', a: 'Absolutely. We offer one-time 45-minute strategy sessions for businesses that want focused direction without committing to a monthly package.' },
];

export const MEMBERSHIP_PLAN = {
  price: 'GHS 150',
  period: 'per month',
  includes: [
    'Monthly content calendars',
    'Plug-and-play marketing templates',
    'Ready-to-use caption ideas & hooks',
    'Monthly strategy guides',
    'AI prompt library for marketing',
    'Exclusive marketing resources',
    'Members-only community access',
  ],
};

export const CONSULTATION_PLAN = {
  title: 'Strategy Session',
  price: 'GHS 500',
  usd: '$40',
  duration: '45 minutes',
  includes: [
    'Full business & marketing audit',
    'Custom marketing strategy',
    'Actionable growth recommendations',
    'Live Q&A with our strategist',
  ],
};