export const profile = {
  name: "Bibek Jaiswal",
  title: "Laravel Developer",
  positioning: "Product-minded Engineer · UI/UX-conscious Builder",
  eyebrow: "LARAVEL DEVELOPER · PRODUCT-MINDED ENGINEER",
  heroHeadline: "I build products that work well — and feel even better.",
  heroSupporting:
    "I’m a Laravel developer who builds SaaS products. I’ve integrated 18 payment gateways across two products, and I care as much about how a product feels as how it works.",
  location: "Kathmandu, Nepal · Open to remote roles",
  heroCtaPrimary: { label: "View My Work", href: "#work" },
  heroCtaSecondary: { label: "Let's Connect", href: "#contact" },
  email: "bibekjaiswalpersonal045@gmail.com",
  socials: {
    github: "https://github.com/bibek-jaiswal045",
    linkedin: "https://www.linkedin.com/in/bibek-jaiswal-463289271",
    instagram: "https://www.instagram.com/bibek_jaiswal45",
  },
};

export const heroVisualSteps = [
  "Idea",
  "Product",
  "Backend",
  "Integrations",
  "Interface",
  "User",
];

export const about = {
  heading: "More than just the code.",
  paragraphs: [
    "I enjoy building software, but I’m equally interested in understanding the product behind it.",
    "My work sits at the intersection of backend engineering, frontend development and product experience. I like understanding why a feature exists, how users interact with it, and what can be improved once it is actually in their hands.",
    "Whether I'm working on a booking flow, payment integration, dashboard or a small UI interaction, I try to leave the product better than I found it.",
    "Over time, my role in projects has grown from implementing features to thinking about the product, working with designers, refining user experiences and helping other engineers build better solutions.",
  ],
  principles: [
    {
      title: "Understand",
      body: "Understand the problem before solving the implementation.",
    },
    {
      title: "Build",
      body: "Create reliable, maintainable software.",
    },
    {
      title: "Refine",
      body: "Improve the interface, interaction and usability.",
    },
    {
      title: "Improve",
      body: "Look beyond the immediate requirement and make the overall product better.",
    },
  ],
};

export const experience = {
  company: "Codewing Solutions",
  role: "Laravel Developer",
  period: "Dec 2022 – Present",
  note: "Joined as a frontend developer in December 2022, moved to PHP in January 2023, and have been a Laravel developer since February 2023.",
  description:
    "Working on real-world SaaS products across backend development, frontend development, integrations, payment systems, analytics, UI/UX and product improvements.",
};

export const education = {
  school: "Medhavi College",
  degree: "BCSIT, Information Technology",
  period: "Nov 2023 – Present",
  note: "Studying alongside my work at Codewing.",
};

export const projects = [
  {
    id: "tripcart",
    index: "01",
    name: "Tripcart",
    category: "SaaS · Travel Technology · Booking Platform",
    summary:
      "A SaaS platform for tour operators. In version 1, I built the checkout and booking flow, seven payment gateways, analytics and email notifications.",
    tags: ["Laravel", "PHP", "MySQL", "Vue", "Livewire", "Alpine.js", "Payments", "GA4", "GTM"],
    cardCta: { label: "View Case Study", href: "/work/tripcart" },
    visitCta: { label: "Visit Tripcart", href: "https://tripcart.com/" },
    priority: 1,
  },
  {
    id: "paylexer",
    index: "02",
    name: "PayLexer",
    category: "SaaS · Payments",
    summary:
      "Integrated 11 payment gateways, and improved the interface details and user emails that make the product feel consistent.",
    tags: ["TypeScript", "NestJS", "Next.js", "React", "PHP", "Payments", "UI/UX"],
    cardCta: { label: "View Case Study", href: "/work/paylexer" },
    visitCta: { label: "Visit PayLexer", href: "https://paylexer.com/" },
    priority: 2,
  },
  {
    id: "coachpodium",
    index: "03",
    name: "CoachPodium",
    category: "SaaS · Coaching Technology",
    summary:
      "A platform for coaches to run assessments and capture leads. I integrated email verification and built the weekly coach reports.",
    tags: ["Laravel", "PHP", "Vue", "Email", "Integrations"],
    cardCta: { label: "View Case Study", href: "/work/coachpodium" },
    visitCta: { label: "Visit CoachPodium", href: "https://coachpodium.com/" },
    priority: 3,
  },
  {
    id: "creativelaya",
    index: "04",
    name: "Creativelaya",
    category: "Creative Agency · Technical Leadership",
    summary:
      "Led the development team for a production website, collaborating with designers, mentoring fresher frontend engineers and driving technical refinements.",
    tags: [
      "Technical Leadership",
      "Frontend",
      "UI/UX",
      "Mentoring",
      "Team Collaboration",
      "Web Development",
    ],
    cardCta: { label: "View Case Study", href: "/work/creativelaya" },
    visitCta: { label: "Visit Creativelaya", href: "https://creativelaya.com.np/" },
    priority: 4,
  },
  {
    id: "toastmasters",
    index: "05",
    name: "Founders Toastmasters Club",
    category: "Community · Leadership · Independent Build",
    summary:
      "Designed and built the club's website while serving as Vice President Public Relations.",
    tags: ["UI/UX", "Web Development", "Leadership", "Community"],
    cardCta: { label: "View Case Study", href: "/work/toastmasters" },
    visitCta: { label: "Visit Website", href: "https://founderstoastmasters.com/" },
    priority: 5,
  },
];

export const tripcart = {
  website: "https://tripcart.com/",
  category: "SaaS · Travel Technology · Booking Platform",
  role: "Laravel Developer",
  involvement: "Version 1, from the beginning",
  productBlurb:
    "Tripcart is a SaaS platform where tour operators build their website, manage tours and take bookings. I worked on version 1 from the beginning, and these are the parts I built and owned.",
  technologies: ["Laravel", "PHP", "MySQL", "Vue", "Livewire", "Alpine.js"],
  outcomeStat: {
    value: "100+ travel agencies",
    note: "Publicly reported by Tripcart.",
  },
  image: {
    src: "/images/tripcart/v1-checkout.webp",
    width: 1800,
    height: 1274,
    alt: "Tripcart version 1 checkout: number of travelers, room selection, tour details, and a price breakdown with add-ons, bank charge and total",
    caption: "Checkout in Tripcart version 1, on a demo site.",
  },
  stories: [
    {
      title: "Checkout and booking flow",
      paragraphs: [
        "This is the part of Tripcart I know best. A booking has to be stored accurately and then shown correctly everywhere it appears, so I treated the data and the interface as one problem.",
        "I worked on the whole path, from how a booking is saved to what the customer sees at checkout. That included finding and fixing bugs in how booking amounts were calculated.",
      ],
      options: [
        {
          title: "Closing the tab doesn’t lose the booking",
          body: "If a customer pays and never returns to the site, the payment provider’s webhook still completes the booking.",
        },
        {
          title: "A booking keeps its original price",
          body: "If a tour’s price changes later, existing bookings stay at the price they were booked at, so the record always matches what was agreed.",
        },
      ],
    },
    {
      title: "Analytics agencies can set up themselves",
      paragraphs: [
        "Agencies wanted different things from tracking. Some only need the basics, while others want full control. My idea was to support both without making either one complicated.",
      ],
      options: [
        {
          title: "The simple way: GA4",
          body: "The agency adds its GA4 measurement ID, and Tripcart’s standard events start tracking.",
        },
        {
          title: "The full-control way: GTM",
          body: "The agency adds its GTM container ID in Tripcart, imports the ready-made setup, and puts its GA4 ID in one variable. It gets the same events and can add its own tracking in GTM.",
        },
      ],
      tags: ["view_item", "begin_checkout", "purchase"],
      images: [
        {
          src: "/images/tripcart/v1-analytics-ga4.webp",
          width: 1400,
          height: 432,
          alt: "Tripcart analytics settings with Measurement ID selected as the connection method and one field for the GA4 ID",
          caption: "The simple way: one GA4 measurement ID.",
        },
        {
          src: "/images/tripcart/v1-analytics-gtm.webp",
          width: 1400,
          height: 432,
          alt: "Tripcart analytics settings with GTM Container selected as the connection method and one field for the container ID",
          caption: "The full-control way: a GTM container.",
        },
      ],
    },
    {
      title: "Email notifications",
      paragraphs: [
        "Booking emails are critical: if one goes wrong, a customer or an agency misses something important. I owned this flow end to end, including configuration, header and footer settings, and email logs.",
        "I kept it optimized and safe, from the code itself to how agencies use it.",
      ],
      images: [
        {
          src: "/images/tripcart/v1-email-settings.webp",
          width: 1400,
          height: 764,
          alt: "Tripcart email settings with tabs for notifications, settings, header and footer, and email logs, showing the booking confirmation template",
          caption: "Email notifications in Tripcart version 1, with tabs for settings, header and footer, and logs.",
        },
      ],
    },
  ],
  paymentGateways: [
    "Himalayan Bank Limited",
    "Global IME Bank",
    "Midtrans",
    "Xendit",
    "Revolut",
    "Getnet — Chile",
    "Razorpay",
  ],
  paymentsHeadline: "One product. Seven payment gateways.",
  paymentsBlurb:
    "I built these integrations from scratch in version 1. Each provider has its own API, authentication, payment states, currencies and refund behavior, and checkout had to work the same way for the customer whichever one is used.",
  featuresHeadline: "Also built and owned",
  features: [
    {
      title: "Nested pages and posts",
      body: "Multi-level parent pages for the blog and website. It had been left out earlier, so I took responsibility for it and shipped it.",
    },
    {
      title: "Redirects",
      body: "Redirect management for agency websites. When a page’s URL changes, the old address redirects to the new one automatically.",
    },
    {
      title: "Blocked dates",
      body: "Lets operators block dates so they can’t be booked.",
    },
    {
      title: "Global website settings",
      body: "Brand colors, typography and scroll-to-top, across both backend and frontend.",
    },
    {
      title: "SEO",
      body: "Permalinks and metadata, built with an understanding of how each part affects search.",
    },
    {
      title: "Performance",
      body: "Faster dashboard APIs and a lighter website frontend: icons and fonts hosted locally, optimized images and fewer unnecessary scripts.",
    },
  ],
};

export const paylexer = {
  website: "https://paylexer.com/",
  category: "SaaS · Payments",
  role: "Laravel Developer",
  involvement: "Through Codewing Solutions, ongoing",
  technologies: ["TypeScript", "NestJS", "Next.js", "React", "PHP"],
  blurb:
    "PayLexer lets businesses connect payment gateways to their website and manage them from one dashboard, without needing a developer.",
  stat: {
    value: "146+ payment gateways",
    note: "Publicly reported by PayLexer. I integrated 11 of them.",
  },
  productImage: {
    src: "/images/paylexer/homepage.webp",
    width: 2112,
    height: 1189,
    alt: "PayLexer homepage with the headline Payment Integration Solution for WordPress above a preview of the dashboard",
    caption: "The product: PayLexer’s homepage, with a preview of the dashboard.",
  },
  gatewaysHeadline: "Eleven payment gateways",
  gatewaysBlurb:
    "I integrated these providers into PayLexer. They serve different markets and each works in its own way, but connecting one should feel the same as connecting any other.",
  gateways: [
    "Datatrans",
    "PostFinance Checkout",
    "PayVector",
    "Redsys",
    "Shift4",
    "Billplz",
    "PayU Africa",
    "WooshPay",
    "2C2P",
    "Paynecta",
    "Beam Checkout",
  ],
  configureImage: {
    src: "/images/paylexer/configure-2c2p-2.webp",
    width: 2112,
    height: 1189,
    alt: "PayLexer’s setup page for 2C2P, with empty merchant ID, secret key and private key fields and help text",
    caption: "Setting up 2C2P, one of the gateways I integrated.",
  },
  listingImage: {
    src: "/images/paylexer/gateway-listing-2.webp",
    width: 2112,
    height: 1189,
    alt: "PayLexer’s payment gateways page showing PostFinance, Redsys and 2C2P cards with matching banners",
    caption: "The payment gateways page. PostFinance, Redsys and 2C2P are all gateways I integrated.",
  },
  detailsHeadline: "The small things people forget",
  detailsBlurb:
    "My work wasn’t only integrations. I also improved parts of the core product, mostly the details that are easy to miss but make a product feel finished.",
  details: [
    {
      title: "Page titles",
      body: "Gave attention to the titles that tell people where they are in the product.",
    },
    {
      title: "Search fields",
      body: "Fixed inconsistent placeholder text, so search reads the same way across the product.",
    },
    {
      title: "Gateway listing banners",
      body: "Made the banners on the payment gateways listing page follow one pattern.",
    },
    {
      title: "User emails",
      body: "Gave them a shared layout, a logo header and consistent warnings, using what I learned from building email notifications in Tripcart.",
    },
    {
      title: "WordPress plugins",
      body: "Improved how order amounts, tax and refunds are handled for stores using WooCommerce, Easy Digital Downloads and FluentCart.",
    },
  ],
};

export const coachpodium = {
  website: "https://coachpodium.com/",
  category: "SaaS · Coaching · Assessments",
  role: "Laravel Developer",
  involvement: "Through Codewing Solutions, joining in a later phase",
  technologies: ["Laravel", "PHP", "Vue 3", "Pinia", "Tailwind CSS"],
  blurb:
    "CoachPodium helps coaches run interactive Wheel of Life assessments, capture leads and follow up with them. Most of my work was on email: checking addresses, reporting to coaches and helping build follow-up sequences.",
  productImage: {
    src: "/images/coachpodium/assessment-result-2.webp",
    width: 2112,
    height: 1189,
    alt: "CoachPodium assessment result showing a Wheel of Life chart next to a coach’s profile and call to action",
    caption: "The product: an assessment result next to the coach’s call to action, from CoachPodium’s public demo.",
  },
  submissionImage: {
    src: "/images/coachpodium/submission.webp",
    width: 2112,
    height: 1189,
    alt: "CoachPodium dashboard with a submitted Wheel of Life result open over the list of submissions",
    caption: "A submitted assessment, as a coach sees it in the dashboard.",
  },
  stories: [
    {
      id: "email-verification",
      title: "Checking emails before they become leads",
      paragraphs: [
        "A lead is only useful if the coach can reach them. Rather than build email checking from scratch, we used a third-party service. My part was finding a good way to handle it: I tried more than one service, then integrated the one we chose.",
        "I also worked out how to handle the different results. Disposable addresses are rejected, addresses that can receive mail are accepted, and trusted domains still get through when the service can’t confirm them.",
      ],
    },
    {
      id: "weekly-report",
      title: "A weekly report for coaches",
      paragraphs: [
        "I built a weekly summary email that shows coaches how they’re doing without having to log in. It covers assessments taken, profile views, button clicks and emails sent, with changes from the week before.",
        "It also lists their top-performing assessments, so they can see what is working.",
      ],
    },
    {
      id: "email-sequences",
      title: "Automated email sequences",
      paragraphs: [
        "I worked with the team on the feature that lets coaches send follow-up emails automatically. My part included the settings and editor screens, the email footer, validation and fixes to sending.",
      ],
    },
  ],
  detailsHeadline: "Smaller improvements",
  details: [
    {
      title: "Assessment activity",
      body: "Added logging for when an assessment is started, when contact details are submitted and when the result is reached.",
    },
    {
      title: "Safer forms",
      body: "Added loading states to registration buttons, so a form isn’t submitted twice by accident.",
    },
    {
      title: "Notification control",
      body: "Added a setting that lets coaches turn email notifications on or off.",
    },
  ],
};

export const creativelaya = {
  website: "https://creativelaya.com.np/",
  homepageImage: {
    src: "/images/creativelaya/homepage-2.webp",
    width: 2112,
    height: 1195,
    alt: "Creativelaya homepage with the headline Build Your Brand With Creativelaya",
    caption: "The live homepage. I led the development team that built the site.",
  },
  category: "Creative Agency · Web Development · Technical Leadership",
  subtitle: "Leading engineers. Collaborating with designers. Shipping a real product.",
  role: "Lead Engineer",
  involvement: "Independent project, outside my role at Codewing",
  shortDescription:
    "Led the development team for Creativelaya's production website, working closely with the design team on UI/UX decisions while mentoring and guiding fresher frontend engineers and contributing technical refinements throughout the project.",
  myRole: {
    title: "Lead Engineer",
    intro: "Led the development team throughout the project.",
    responsibilities: [
      "Leading the development team",
      "Guiding fresher frontend engineers",
      "Reviewing and improving implementation",
      "Providing technical direction",
      "Collaborating with the design team",
      "Discussing UI/UX changes",
      "Translating designs into functional interfaces",
      "Identifying technical refinements",
      "Maintaining implementation quality",
      "Helping the team resolve technical issues",
      "Contributing hands-on engineering work",
    ],
    distinction: "I led the engineers while staying hands-on in the code.",
  },
  story: {
    narrative:
      "Creativelaya gave me an opportunity to take responsibility beyond my own code. I led the development team, worked directly with the design team on UI/UX changes, guided fresher frontend engineers and remained involved in the technical implementation and refinement of the project.",
  },
  collaboration: {
    heading: "Where design meets engineering",
    blurb:
      "Building a creative agency's website required more than translating static designs into code. I worked closely with the design team to discuss UI/UX changes, understand the intent behind designs and determine how those ideas should be implemented effectively.",
    flow: [
      "Design Team",
      "UI/UX discussion",
      "Engineering Decisions",
      "Frontend implementation",
      "Refinement",
      "Production",
    ],
  },
  leading: {
    heading: "My first real experience leading engineers",
    blurb:
      "One of the biggest learning experiences from Creativelaya was leading fresher frontend engineers through a real production project.",
    highlights: [
      "Breaking work into manageable tasks",
      "Explaining implementation approaches",
      "Helping engineers understand requirements",
      "Reviewing implementation",
      "Identifying technical issues",
      "Suggesting improvements",
      "Helping engineers make better frontend decisions",
      "Maintaining consistency across the project",
      "Balancing delivery with code quality",
    ],
  },
  refinement: {
    heading: "Lead from the front",
    blurb:
      "Leading the team didn't mean stepping away from the code. I remained hands-on, identifying technical refinements, improving implementation decisions and helping ensure the final product matched both the design intent and engineering standards.",
    visual: ["Lead", "Review", "Refine", "Implement", "Mentor"],
  },
  delivery: {
    blurb:
      "The project gave me experience leading development on software that would actually be used by a real organization — where design decisions, technical decisions and delivery quality all mattered.",
    note: "A live production website for a creative agency.",
  },
  lessons: [
    {
      index: "01",
      title: "Leadership is clarity",
      body: "Leading engineers often means making the problem clearer rather than simply giving instructions.",
    },
    {
      index: "02",
      title: "Good implementation starts with communication",
      body: "Working with designers taught me that understanding the intent behind a UI is just as important as implementing the pixels.",
    },
    {
      index: "03",
      title: "Mentoring is part of engineering",
      body: "Helping fresher engineers understand why something should be built a certain way can be more valuable than simply fixing their code.",
    },
    {
      index: "04",
      title: "Ownership changes how you build",
      body: "When you're responsible for the team's output, you start thinking about consistency, maintainability and delivery at a much broader level.",
    },
  ],
  visitCta: { label: "Visit Creativelaya ↗", href: "https://creativelaya.com.np/" },
};

export const toastmasters = {
  website: "https://founderstoastmasters.com/",
  homepageImage: {
    src: "/images/toastmasters/homepage-2.webp",
    width: 2112,
    height: 1358,
    alt: "Founders Toastmasters Club homepage with a headline, a group photo, club numbers and meeting details",
    caption: "The homepage I designed and built. When and where the club meets is on the first screen.",
  },
  meetingImage: {
    src: "/images/toastmasters/meeting-flow-2.webp",
    width: 1374,
    height: 1090,
    alt: "Timeline of a typical club meeting, from welcome to evaluations, with the time of each part",
    caption: "The meeting timeline, so guests know what to expect before they visit.",
  },
  category: "Community · Leadership · Independent Build",
  label: "Designed & Built Independently",
  narrative:
    "As Vice President Public Relations of Founders Toastmasters Club, I identified the opportunity to strengthen the club's digital presence and built the website myself.",
  communicates: [
    "Club identity",
    "Meetings",
    "Leadership development",
    "Public speaking",
    "Events",
    "Community",
    "Guest experience",
    "Club history",
    "Photos",
    "Contact information",
  ],
  context:
    "Founders Toastmasters is a Kathmandu-based club, established in 2019, with 200+ meetings completed.",
  whyHeadline: "A leadership role that became a product.",
  whyBlurb:
    "As VPPR, I wasn't only responsible for communications. I saw a practical problem: the club needed a stronger digital presence to make it easier for people to discover the club, understand what we do and take the next step toward joining a meeting. So I built the website.",
  steps: [
    { title: "Identify", body: "Digital presence opportunity" },
    { title: "Design", body: "Information architecture + UI/UX" },
    { title: "Build", body: "Developed the site myself" },
    { title: "Launch", body: "Production website" },
    { title: "Improve", body: "Continue refining the experience" },
  ],
  emphasizes: [
    "Independent ownership",
    "UI/UX",
    "Development",
    "Content structure",
    "Product thinking",
    "Leadership",
    "Community impact",
  ],
};

export const leadership = {
  heading: "Leadership beyond code.",
  progression: [
    { role: "Sergeant at Arms", note: "Operational foundation" },
    { role: "Vice President Public Relations", note: "Communication + digital presence" },
    { role: "Vice President Education", note: "Education + member development (current)" },
  ],
  blurb:
    "My involvement with Toastmasters has evolved from supporting club operations to leading communications and now helping coordinate education and member development.",
  connection:
    "The public relations role also gave me the opportunity to combine communication, leadership and engineering by designing and building the club's website.",
  skills: [
    "Leadership",
    "Public speaking",
    "Communication",
    "Meeting facilitation",
    "Member development",
    "Coordination",
    "Public relations",
    "Community building",
  ],
};

export const stack = {
  core: ["PHP", "Laravel", "MySQL", "TypeScript", "NestJS"],
  frontend: ["Vue.js", "Livewire", "Alpine.js", "React", "Next.js"],
  infrastructure: [
    { name: "Git", note: "" },
    { name: "Linux", note: "" },
    { name: "Nginx", note: "" },
    { name: "Backblaze B2", note: "" },
    { name: "Cloudflare", note: "" },
  ],
  integrations: [
    "Himalayan Bank Limited",
    "Global IME Bank",
    "Midtrans",
    "Xendit",
    "Revolut",
    "Getnet — Chile",
    "Razorpay",
    ...paylexer.gateways,
  ],
  serverWork: [
    {
      title: "Off-server backups",
      body: "Wrote a nightly backup script that encrypts a live product’s database and uploaded files, then stores them on Backblaze B2 with 30 days of history.",
    },
    {
      title: "Server migrations",
      body: "Worked on moving applications from one server to another.",
    },
    {
      title: "Deployments",
      body: "Documented the manual release steps for a live SaaS product and removed its old, unused deployment pipeline.",
    },
    {
      title: "Domains and Cloudflare",
      body: "Worked on custom domains for a multi-tenant product, including cleaning up Cloudflare and old cached pages when a domain is removed.",
    },
  ],
};

export const contact = {
  heading: "Let's build something better.",
  copy:
    "Have a product problem, a technical challenge, or simply want to talk about software? I'd be happy to connect.",
  buttons: {
    linkedin: "LinkedIn",
    github: "GitHub",
    instagram: "Instagram",
    email: "Email",
  },
};

export const nav = {
  brand: "Bibek Jaiswal",
  links: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Leadership", href: "/#leadership" },
    { label: "Stack", href: "/#stack" },
    { label: "Contact", href: "/#contact" },
  ],
  cta: { label: "Let's Connect", href: "/#contact" },
};

export type BrandId = "signal" | "vermilion" | "apricot";

export const brandOrder: BrandId[] = ["signal", "vermilion", "apricot"];

export const brands: Record<
  BrandId,
  {
    id: BrandId;
    name: string;
    label: string;
    tagline: string;
    personality: string[];
    accentHex: string;
    description: string;
    featured: string;
    hero: {
      label: string;
      highlight: string;
      emphasizeStyle: "accent" | "serif";
      visual: "diagram" | "editorial" | "journey";
      steps: string[];
      direction: "down" | "across";
      emphasize?: string[];
    };
  }
> = {
  signal: {
    id: "signal",
    name: "SIGNAL",
    label: "Signal",
    tagline: "Technical precision with personality.",
    personality: ["Intelligent", "Technical", "Distinctive", "Energetic", "Experimental", "Precise"],
    accentHex: "#C7F36B",
    description: "An engineer/product builder with personality.",
    featured: "01",
    hero: {
      label: "PRODUCT ENGINEERING / UI/UX / BUILDING",
      highlight: "feel even better",
      emphasizeStyle: "accent",
      visual: "diagram",
      steps: ["Idea", "Product", "Engineering", "Experience", "Improvement"],
      direction: "down",
    },
  },
  vermilion: {
    id: "vermilion",
    name: "VERMILION",
    label: "Vermilion",
    tagline: "An engineer who understands creativity and people.",
    personality: ["Bold", "Creative", "Confident", "Human", "Expressive", "Leadership-oriented"],
    accentHex: "#FF6B4A",
    description: "A creative technical leader.",
    featured: "03",
    hero: {
      label: "PRODUCT · LEADERSHIP · CREATIVE",
      highlight: "feel even better",
      emphasizeStyle: "serif",
      visual: "editorial",
      steps: ["Build", "Lead", "Refine"],
      direction: "down",
    },
  },
  apricot: {
    id: "apricot",
    name: "APRICOT",
    label: "Apricot",
    tagline: "An engineer who cares about people as much as systems.",
    personality: ["Warm", "Human", "Sophisticated", "Approachable", "Thoughtful", "Mature"],
    accentHex: "#FFB86B",
    description: "A thoughtful, human-centered product engineer.",
    featured: "01",
    hero: {
      label: "PROBLEM → PRODUCT → PEOPLE",
      highlight: "work well",
      emphasizeStyle: "accent",
      visual: "journey",
      steps: ["Problem", "Product", "People", "Experience", "Better"],
      direction: "across",
      emphasize: ["People", "Experience"],
    },
  },
};

export const seo = {
  title: "Bibek Jaiswal — Laravel Developer & Product-minded Engineer",
  description:
    "Portfolio of Bibek Jaiswal, a Laravel developer building SaaS products with a focus on engineering, UI/UX, integrations and product improvement.",
  canonical: "https://bibekkumarjaiswal.com.np/",
  ogImage: "/og.png?v=2",
};
