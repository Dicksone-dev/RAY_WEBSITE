import {
  EnquiryItem,
  MarketplaceItem,
  PackageItem,
  ServiceItem,
  SiteContent,
} from '../types';

export const STITCH_IMAGES = {
  heroShowcase:
    'https://lh3.googleusercontent.com/aida/ALJJyrAYFnFQTS_PEbBjElbG0byxZjWubhnsUFguxWaWrtewZY4jPcU3n3dj_eGuc_X89-Tc7y2AcyskivwlJbTVWerJAkRv9jCYcovsdGtvGEnccBw84NwbgwYHX-0GzRnrNH5oCJeKG8uZiVabdXMqA9iP8uzfN3C9p65jXryKDQhATsVDRVq0sIu1GDdekNQlaLVdXJ-AAx14zgL9RYW-6AElQA-1ttEcWlR7Wl5MRzMuVu7KcY5EIcIqSIy705cSsA',
  solutionsCampaign:
    'https://lh3.googleusercontent.com/aida/ALJJyrCUE-5A2mGvmKfGVja-0lFJIU0E03bnraJcvz5qm9upzzI_IU6yDlzwhv_-AVESh9Sm2sEqNzV5dotbtMgqX1Rv82NJr6ujfl7_iOEeW_VZqB377ksfocQwk3srez0F3FtOwg_7fdpq6pDya_nz1bWFpUjZfGZEx9anf5F5lxC2gNQNB-ONlYnxGYy77b5ulM0WHyeLD6dg3PvyTyozuhYNIZ_TPsgJ2XRB77BKFVAX7pRcQP5Hh89SqicswozovXh-',
  aiVideoCinemaReel:
    'https://lh3.googleusercontent.com/aida/ALJJyrCBJzGlft-RdTvOh5bIRMH4Hh0GubWT7dg23MKpyQBJvCudc1DY8O3tRs13zi3StFUEO1xRO-lOfQuw1hmg3ax-nYV7m0aZvCPa-NYO-e3uubsPU0K17EfguuwdSpkhv296u8Lw9bv89Fr6M9AzsBKa6MSQHGdSmYMT3-EcttQ_nFWJ2Db_D9uVACRVecQWOfUDXXByTrvqvj7G8EgV-yxPb_r_MIK0qieazS7wavhPQyPAxSil1e3MPjMmOXpjdQ',
  marketplacePreview:
    'https://lh3.googleusercontent.com/aida/ALJJyrCCTK7jwfrWj8D7VlrmWMETaGCgFIgfqUkQbDIdDI_KJw5i4rwxGkEhH-kfHdNHUf4Afea9rV6caFjsAThjQqWZmWdmZDNpzrvxzOQK8mEFaH5Ca4mxBLnPsH7kDx6I4kUPr2hBbHqhcmmzZ7w3i4be8yoDWePrBocnCTMms2aCcrYLZv-8PjlFW6Qz8J_Uv4kJR1CqnK4DKZd1UYydZE_nvh788zqK2rkT50ZvBvIoyRUEzFOHw1UH-43UJYEh9hm4O2gb',
  aboutStudio:
    'https://lh3.googleusercontent.com/aida/ALJJyrDeCTTYjZPhH6TDz8HWgGBi9MEoTAvjHe63rODs7o5IwQmFy1fRllsGOGrxrlcsVV_hJBrIv54iW3YQBkoRSftebk1DeS74s9IweTiUq-_Lwu-B30h8LGsZOktd_t5TZ3NPxopwRb2IEvl86EmSFWSWkodtJqyOJv4qEAN1N2ofUpFMoLiymreoRMGVE0EaoEJIqV99CMOCJVSKB0Hi3zaJIJSatS9mz5Mky8E7J2muzV8O5K_Npig-yT5nTk48',
};

export const GENERATED_IMAGES = {
  founderPortrait: '/src/assets/images/founder_raymond_portrait_1796394638718.jpg',
  aiCommercial: '/src/assets/images/ai_video_commercial_1796394638371.jpg',
  aiProduct: '/src/assets/images/ai_video_product_1796394638457.jpg',
  aiSocialReel: '/src/assets/images/ai_video_social_reel_1796394638118.jpg',
  aiBrandStory: '/src/assets/images/ai_video_brand_story_1796394638024.jpg',
  marketplaceFlatlay: '/src/assets/images/marketplace_social_assets_1796394639606.jpg',
};

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-whatsapp',
    title: 'WhatsApp Advertising',
    category: 'Messaging Promotion',
    description:
      'Direct-to-consumer promotions across active WhatsApp status networks and curated broadcast channels.',
    pricing: 'From ₦25,000 / Campaign',
    visibility: 'Published',
    iconKey: 'chat',
    learnMoreRoute: '/packages',
  },
  {
    id: 'srv-telegram',
    title: 'Telegram Advertising',
    category: 'Messaging Promotion',
    description:
      'Targeted placements inside high-activity Telegram channels and niche community groups.',
    pricing: 'From ₦30,000 / Campaign',
    visibility: 'Published',
    iconKey: 'send',
    learnMoreRoute: '/packages',
  },
  {
    id: 'srv-tiktok',
    title: 'TikTok Promotion',
    category: 'Social Media',
    description:
      'Short-form video campaigns designed for high-velocity discovery, engagement, and creator amplification.',
    pricing: 'From ₦45,000 / Campaign',
    visibility: 'Published',
    iconKey: 'music',
    learnMoreRoute: '/packages',
  },
  {
    id: 'srv-instagram',
    title: 'Instagram Promotion',
    category: 'Social Media',
    description:
      'Visual storytelling across Reels, Stories, and curated feed placements for lifestyle and commercial brands.',
    pricing: 'From ₦40,000 / Campaign',
    visibility: 'Published',
    iconKey: 'camera',
    learnMoreRoute: '/packages',
  },
  {
    id: 'srv-facebook',
    title: 'Facebook Advertising',
    category: 'Social Media',
    description:
      'Structured audience targeting and community promotions to drive brand awareness and enquiries.',
    pricing: 'From ₦35,000 / Campaign',
    visibility: 'Published',
    iconKey: 'globe',
    learnMoreRoute: '/packages',
  },
  {
    id: 'srv-youtube',
    title: 'YouTube Promotion',
    category: 'Social Media',
    description:
      'Video campaign distribution and channel visibility strategies for creators and commercial releases.',
    pricing: 'From ₦60,000 / Campaign',
    visibility: 'Published',
    iconKey: 'play',
    learnMoreRoute: '/packages',
  },
  {
    id: 'srv-twitter',
    title: 'X (Twitter) Advertising',
    category: 'Social Media',
    description:
      'Real-time conversation placements, brand announcements, and trend-aligned promotional threads.',
    pricing: 'From ₦35,000 / Campaign',
    visibility: 'Published',
    iconKey: 'hash',
    learnMoreRoute: '/packages',
  },
  {
    id: 'srv-growth',
    title: 'Social Media Growth',
    category: 'Social Media',
    description:
      'Consistent audience-building programs focused on organic positioning and sustained brand presence.',
    pricing: 'From ₦55,000 / Month',
    visibility: 'Published',
    iconKey: 'trending',
    learnMoreRoute: '/packages',
  },
  {
    id: 'srv-wa-channels',
    title: 'WhatsApp Channels & Groups',
    category: 'Messaging Promotion',
    description:
      'Community placement, channel growth support, and direct audience engagement networks.',
    pricing: 'From ₦20,000 / Placement',
    visibility: 'Published',
    iconKey: 'forum',
    learnMoreRoute: '/packages',
  },
  {
    id: 'srv-marketplace',
    title: 'Digital Accounts Marketplace',
    category: 'Marketplace',
    description:
      'Access curated digital properties and accounts through our guided enquiry-to-purchase marketplace.',
    pricing: 'Custom Listing Price',
    visibility: 'Published',
    iconKey: 'store',
    learnMoreRoute: '/marketplace',
  },
  {
    id: 'srv-ai-video',
    title: 'AI Video Creation',
    category: 'Creative Production',
    description:
      'High-craft AI commercial production, product showcases, and brand storytelling videos.',
    pricing: 'Custom Production Quote',
    visibility: 'Published',
    iconKey: 'film',
    learnMoreRoute: '/ai-video',
  },
  {
    id: 'srv-brand',
    title: 'Business & Brand Advertising',
    category: 'Brand Advertising',
    description:
      'Comprehensive multi-channel brand campaigns built for commercial visibility and customer acquisition.',
    pricing: 'From ₦150,000 / Rollout',
    visibility: 'Published',
    iconKey: 'briefcase',
    learnMoreRoute: '/packages',
  },
];

export const INITIAL_PACKAGES: PackageItem[] = [
  {
    id: 'pkg-social',
    tag: 'Multi-Platform',
    title: 'Social Media Promotion Packages',
    pricing: 'From ₦75,000 / Campaign',
    deliverables: [
      'Coordinated Instagram, Facebook & X campaign rollout',
      'Audience targeting & creative copywriting optimization',
      'Weekly reach & engagement summary report',
    ],
    iconKey: 'share',
  },
  {
    id: 'pkg-whatsapp',
    tag: 'Direct Messaging',
    title: 'WhatsApp Advertising Packages',
    pricing: 'From ₦25,000 / Campaign',
    deliverables: [
      'Verified high-view WhatsApp TV & status network placements',
      'Curated WhatsApp community & channel broadcasts',
      'Direct click-to-WhatsApp enquiry routing',
    ],
    iconKey: 'chat',
  },
  {
    id: 'pkg-telegram',
    tag: 'Community Broadcast',
    title: 'Telegram Advertising Packages',
    pricing: 'From ₦30,000 / Campaign',
    deliverables: [
      'Pinned & sponsored posts in niche Telegram channels',
      'Formatted multimedia promotional cards & CTA links',
      'Post-campaign view count verification',
    ],
    iconKey: 'send',
  },
  {
    id: 'pkg-tiktok',
    tag: 'Short-Form Video',
    title: 'TikTok Promotion Packages',
    pricing: 'From ₦45,000 / Campaign',
    deliverables: [
      'Algorithm-paced vertical short-form ad placement',
      'Creator sound & trend alignment strategy',
      'Cross-posting compatibility for Reels & Shorts',
    ],
    iconKey: 'music',
  },
  {
    id: 'pkg-brand',
    tag: 'Full-Scale Flagship',
    title: 'Brand Advertising Packages',
    pricing: 'Custom Enterprise Pricing',
    deliverables: [
      '360-degree rollout across WhatsApp, Telegram, TikTok, IG & YouTube',
      'Bespoke AI commercial video production included',
      'Dedicated account strategist in Ibadan & global coordination',
      'Full creative direction, ad scheduling & conversion tracking',
    ],
    featured: true,
    iconKey: 'award',
  },
];

export const INITIAL_MARKETPLACE: MarketplaceItem[] = [
  {
    id: 'mkt-01',
    title: 'Aged Instagram Brand Account (48K Followers)',
    category: 'Social Accounts',
    description:
      'Established lifestyle and commerce-ready Instagram page with organic Nigerian and diaspora audience engagement.',
    specs: ['48,200+ Organic Followers', 'Original Email Included', 'Clean Account Standing'],
    price: '₦320,000',
    status: 'Available',
    imageUrl: GENERATED_IMAGES.marketplaceFlatlay,
  },
  {
    id: 'mkt-02',
    title: 'Active Business WhatsApp TV Network (20K Views)',
    category: 'Messaging Channels',
    description:
      'High-retention WhatsApp Status media property with daily commerce viewers across Lagos, Ibadan, and Abuja.',
    specs: ['20,000+ Daily Status Views', 'Verified Business Line Transfer', 'Active Ad Client Base'],
    price: '₦450,000',
    status: 'Available',
    imageUrl: STITCH_IMAGES.marketplacePreview,
  },
  {
    id: 'mkt-03',
    title: 'Monetized YouTube Creator Channel (14K Subs)',
    category: 'Creator Properties',
    description:
      'Full AdSense-enabled tech and commentary YouTube channel ready for brand media or creator expansion.',
    specs: ['14,400 Subscribers', 'Monetization Enabled', 'Zero Copyright Strikes'],
    price: '₦580,000',
    status: 'Available',
    imageUrl: STITCH_IMAGES.solutionsCampaign,
  },
  {
    id: 'mkt-04',
    title: 'Telegram Tech & Deals Broadcast Channel (32K)',
    category: 'Messaging Channels',
    description:
      'High-activity Telegram community focused on digital products, fintech alerts, and verified vendor offers.',
    specs: ['32,000+ Active Members', 'Full Admin Ownership Transfer', 'Consistent Daily Reach'],
    price: '₦275,000',
    status: 'Reserved',
    imageUrl: GENERATED_IMAGES.aiBrandStory,
  },
  {
    id: 'mkt-05',
    title: 'TikTok Viral Commerce Page (65K Followers)',
    category: 'Social Accounts',
    description:
      'Niche product discovery TikTok account with live-stream access and strong short-form video traction.',
    specs: ['65,000+ Followers', 'TikTok Live Enabled', 'High Engagement Rate'],
    price: '₦290,000',
    status: 'Available',
    imageUrl: GENERATED_IMAGES.aiSocialReel,
  },
  {
    id: 'mkt-06',
    title: 'Verified X (Twitter) Brand Handle (19K)',
    category: 'Social Accounts',
    description:
      'Clean-history X account tailored for startup announcements, media publishing, and community threads.',
    specs: ['19,500+ Followers', '2019 Account Creation', 'Full Credential Handover'],
    price: '₦185,000',
    status: 'Draft',
    imageUrl: GENERATED_IMAGES.aiCommercial,
  },
];

export const INITIAL_ENQUIRIES: EnquiryItem[] = [
  {
    id: 'enq-101',
    clientName: 'Tunde Adeyemi',
    email: 'tunde@velourlounge.ng',
    phone: '+234 803 412 8890',
    service: 'WhatsApp Advertising',
    message:
      'Looking to launch a 2-week WhatsApp status and channel campaign for our new Ibadan & Lagos hospitality opening.',
    status: 'New',
    createdAt: '2026-12-04 09:15',
  },
  {
    id: 'enq-102',
    clientName: 'Chidinma Okafor',
    email: 'chidinma@aurabotanicals.com',
    phone: '+234 812 904 3311',
    service: 'AI Video Creation',
    message:
      'We need a 30-second cinema-grade AI product commercial for our upcoming Amber Noir serum launch on Instagram Reels and TikTok.',
    status: 'In Review',
    createdAt: '2026-12-03 16:40',
    adminNote: 'Sent initial creative brief questions via WhatsApp.',
  },
  {
    id: 'enq-103',
    clientName: 'Samuel Balogun',
    email: 's.balogun@finbridge.io',
    phone: '+234 708 551 2044',
    service: 'Digital Accounts Marketplace',
    message:
      'Interested in acquiring the Aged Instagram Brand Account (48K Followers). Please confirm handover timeline and escrow steps.',
    status: 'Responded',
    createdAt: '2026-12-02 11:20',
    adminNote: 'Verification walkthrough scheduled.',
  },
  {
    id: 'enq-104',
    clientName: 'Kemi Adebayo',
    email: 'kemi@studiokemi.com',
    phone: '+234 902 118 7765',
    service: 'AI Video Creation',
    message:
      'Requesting custom quote for 3 vertical AI promotional videos for our December retail campaign.',
    status: 'New',
    createdAt: '2026-12-04 08:02',
  },
];

export const INITIAL_SITE_CONTENT: SiteContent = {
  brandSlogan: 'THE BIGGEST ADVERTISING AGENCY PLUG.',
  heroHeadline: 'YOUR BRAND DESERVES TO BE SEEN.',
  heroSupportingText:
    'We connect businesses, brands and creators with the audiences that matter through strategic digital advertising, social media promotion and creative video production.',
  founderName: 'Raymond',
  founderRole: 'Founder & Advertising Manager',
  founderStatement:
    'At RAYMOND ADS, visibility is never left to chance. From our headquarters in Ibadan to clients worldwide, we pair high-trust promotional networks with modern AI commercial production so ambitious brands command attention from day one.',
  founderPortraitUrl: GENERATED_IMAGES.founderPortrait,
  showreelTitle: '2026 RAYMOND ADS Master AI Commercial Reel (16:9)',
  showreelUrl: 'https://raymondads.com/showreel-2026',
  testimonials: [
    {
      id: 'test-1',
      quote:
        'RAYMOND ADS coordinated our WhatsApp and Instagram launch across Southwest Nigeria with remarkable precision. Enquiries doubled within the first 72 hours of campaign go-live.',
      clientName: 'Adebayo Ogunlesi',
      brandRole: 'Managing Partner, Crestline Retail',
    },
    {
      id: 'test-2',
      quote:
        'The AI commercial video produced by Raymond’s studio looked like a full-scale television spot. Our product reels gained immediate traction on TikTok and Reels.',
      clientName: 'Zainab Bello',
      brandRole: 'Founder, ZB Luxury Scents',
    },
    {
      id: 'test-3',
      quote:
        'Transparent communication from first brief to final handover. Their Digital Marketplace team guided our channel acquisition smoothly and professionally.',
      clientName: 'Daniel Eze',
      brandRole: 'Growth Lead, NovaPay Africa',
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'How do I start an advertising campaign with RAYMOND ADS?',
      answer:
        'Reach out via our Contact page or WhatsApp (+234 706 189 6345) with your selected service or package, and our team will guide you through campaign setup and scheduling.',
    },
    {
      id: 'faq-2',
      question: 'Can I request a custom quote for AI video production?',
      answer:
        'Yes. Every AI commercial and promotional video is quoted based on creative scope, duration, voiceover/sound design requirements, and delivery aspect ratios.',
    },
    {
      id: 'faq-3',
      question: 'What advertising services does RAYMOND ADS offer?',
      answer:
        'We provide WhatsApp Advertising, Telegram Advertising, TikTok, Instagram, Facebook, YouTube, and X (Twitter) promotion, Social Media Growth, WhatsApp Channels & Groups placements, AI Video Creation, Business & Brand Advertising, and our Digital Accounts Marketplace.',
    },
    {
      id: 'faq-4',
      question: 'How are advertising packages priced and customized?',
      answer:
        'Each package tier has a clear starting benchmark and can be tailored to your campaign duration, target geography, and preferred platform mix before invoicing.',
    },
    {
      id: 'faq-5',
      question: 'What payment methods and terms do you accept?',
      answer:
        'We accept Nigerian bank transfers, verified corporate invoices, and international digital settlements. Campaigns are scheduled immediately upon payment confirmation.',
    },
    {
      id: 'faq-6',
      question: 'How do I enquire about or purchase items in the Digital Marketplace?',
      answer:
        'Click "View Details" or "Contact to Purchase" on any available listing to open a guided enquiry or message our desk directly on WhatsApp to confirm availability and complete secure asset handover.',
    },
  ],
};
