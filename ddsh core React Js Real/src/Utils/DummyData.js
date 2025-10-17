import { IMAGES } from "./images";

export const nav_items = [
  // {
  //   name: "Home",
  //   path: "/",
  // },
  // {
  //   name: "Services",
  //   path: "/services",
  // },
  // {
  //   name: "Work",
  //   path: "/work",
  // },
  // {
  //   name: "About",
  //   path: "/about",
  // },
  // {
  //   name: "Careers",
  //   path: "/careers",
  // },
  // {
  //   name: "Blogs",
  //   path: "/blogs",
  // },
  // {
  //   name: "Contact",
  //   path: "/contact",
  // },
];

export const home_banner = [
  IMAGES.BANNERONE,
  IMAGES.BANNERTWO,
  IMAGES.BANNERTHREE,
  IMAGES.BANNERFOUR,
];

export const footerData = [
  {
    title: "Contact Us",
    items: [
      // {
      //   icon: IMAGES.PHONE,
      //   label: "+92 21 334 83781",
      //   path: "tel:+922133483781", // for direct phone call
      // },
      {
        icon: IMAGES.CALENDAR,
        label: "+92 323 255 3402",
        path: "https://wa.me/923232553402", // WhatsApp chat
      },
      {
        icon: IMAGES.MAIL,
        label: "info@devdesignstudiohub.com",
        path: "mailto:info@devdesignstudiohub.com", // for mail client
      },
      {
        icon: IMAGES.LOCATION,
        label: "Suite 904, 9th Floor, Park Avenue, Shahrah-e-Faisal Block 6 P.E.C.H.S., Karachi, 74400",
        path: "https://www.google.com/maps/search/?api=1&query=Floor+9th,+room+no.+904,+park+avenue+building,+Shahr+e+faisal", // Google Maps
      },
     
    ],
  },
  {
    title: "Our Services",
    items: [
      {
        label: "Website Development",
        path: "/service-detail/website-development",
      },
      {
        label: "App Development",
        path: "/service-detail/app-development",
      },
      {
        label: "Digital Marketing",
        path: "/service-detail/digital-marketing",
      },
      { label: "UI/UX", path: "/service-detail/ui-ux" },
      {
        label: "Motion Design",
        path: "/service-detail/motion-design",
      },
    ],
  },
  // {
  //   title: "Quick Links",
  //   items: [
  //     { label: "Work", path: "/work" },
  //     { label: "About Us", path: "/about" },
  //     { label: "Careers", path: "/careers" },
  //     { label: "Blogs", path: "/blogs" },
  //     { label: "Contact Us", path: "/contact" },
  //   ],
  // },
];

export const services_data = [
  {
    slug: "website-development",
    title: "Website Development",
    image: "/assets/images/devicon.gif",
    description:
      "We create responsive, fast, and scalable websites tailored to your business needs. From landing pages to full-scale platforms, our sites are built to engage and convert.",
  },
  {
    slug: "app-development",
    title: "App Development",
    image: "/assets/images/appicon.gif",
    description:
      "Our team builds cross-platform mobile apps with sleek design and powerful functionality. Whether Android or iOS, we deliver apps that users love to interact with.",
  },
  {
    slug: "quality-assurance",
    title: "Quality Assurance",
    image: "/assets/images/qualityicon.gif",
    description:
      "We ensure your product works flawlessly across all devices and scenarios. With rigorous testing and debugging, we eliminate errors before they reach your users.",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    image: "/assets/images/marketingicon.gif",
    description:
      "Grow your brand with our strategic digital marketing services. From SEO to social media and paid ads, we help you reach the right audience at the right time.",
  },
  {
    slug: "graphic-design",
    title: "Graphic Design",
    image: "/assets/images/graphicsicon.gif",
    description:
      "Visual storytelling that leaves a mark. We design logos, brand kits, and graphics that capture your identity and communicate with clarity and style.",
  },
  {
    slug: "ui-ux-design",
    title: "UI UX Design",
    image: "/assets/images/uiuxicon.gif",
    description:
      "We craft intuitive interfaces and seamless user journeys. Our design approach blends aesthetics with usability to deliver memorable digital experiences.",
  },
  {
    slug: "motion-design",
    title: "Motion Design",
    image: "/images/motion.gif",
    description:
      "Engage your audience with smooth, professional animations and motion graphics that bring your content to life.",
  },
  {
    slug: "front-end-development",
    title: "Front-end Development",
    image: "/images/frontend.gif",
    description:
      "We build interactive and responsive user interfaces using modern technologies like React, Vue, and Angular.",
  },
  {
    slug: "back-end-development",
    title: "Back-end Development",
    image: "/images/backend.gif",
    description:
      "Secure and scalable server-side development using Node.js, Express, Python, and databases like MongoDB or MySQL.",
  },
  {
    slug: "shopify-development",
    title: "Shopify Development",
    image: "/images/shopify.gif",
    description:
      "Custom Shopify solutions, including theme customization, app integration, and scalable e-commerce store setup.",
  },
  {
    slug: "website-support",
    title: "Website Support",
    image: "/images/support.gif",
    description:
      "Ongoing maintenance, updates, backups, and issue resolution to keep your website running smoothly.",
  },
  {
    slug: "paid-search-advertising",
    title: "Paid Search Advertising",
    image: "/images/paid.gif",
    description:
      "Maximize ROI with targeted Google Ads and PPC campaigns that reach the right customers at the right time.",
  },
  {
    slug: "social-media-advertising",
    title: "Social Media Advertising",
    image: "/images/media.gif",
    description:
      "Reach your audience across Facebook, Instagram, LinkedIn and more with strategic ad campaigns and content.",
  },
  {
    slug: "email-marketing",
    title: "Email Marketing",
    image: "/images/mail.gif",
    description:
      "Engage your audience with personalized email campaigns designed to convert and retain customers.",
  },
  {
    slug: "seo",
    title: "SEO",
    image: "/images/seo.gif",
    description:
      "Improve your website's visibility on search engines through keyword optimization, content strategy, and technical SEO.",
  },
];

export const reviews_data = [
  {
    name: "Gwen Stacy",
    review:
      "Ultricies amet vulputate nulla in elit elit orci vitae tortor. Nunc ut pretium lectus aliquet varius pretium. Nec convallis morbi sapien aliquet augue. Nulla nulla integer pellentes neque cum amet, turpis lacus, massa. Eu velit nunc adipiscing tincidunt blandi.",
    image: IMAGES.REVIEWONE,
    rating: 4,
  },
  {
    name: "Gwen Stacy",
    review:
      "Ultricies amet vulputate nulla in elit elit orci vitae tortor. Nunc ut pretium lectus aliquet varius pretium. Nec convallis morbi sapien aliquet augue. Nulla nulla integer pellentes neque cum amet, turpis lacus, massa. Eu velit nunc adipiscing tincidunt blandi.",
    image: IMAGES.REVIEWTWO,
    rating: 3,
  },
  {
    name: "Gwen Stacy",
    review:
      "Ultricies amet vulputate nulla in elit elit orci vitae tortor. Nunc ut pretium lectus aliquet varius pretium. Nec convallis morbi sapien aliquet augue. Nulla nulla integer pellentes neque cum amet, turpis lacus, massa. Eu velit nunc adipiscing tincidunt blandi.",
    image: IMAGES.REVIEWTHREE,
    rating: 5,
  },
  {
    name: "Gwen Stacy",
    review:
      "Ultricies amet vulputate nulla in elit elit orci vitae tortor. Nunc ut pretium lectus aliquet varius pretium. Nec convallis morbi sapien aliquet augue. Nulla nulla integer pellentes neque cum amet, turpis lacus, massa. Eu velit nunc adipiscing tincidunt blandi.",
    image: IMAGES.REVIEWFOUR,
    rating: 2,
  },
  {
    name: "Gwen Stacy",
    review:
      "Ultricies amet vulputate nulla in elit elit orci vitae tortor. Nunc ut pretium lectus aliquet varius pretium. Nec convallis morbi sapien aliquet augue. Nulla nulla integer pellentes neque cum amet, turpis lacus, massa. Eu velit nunc adipiscing tincidunt blandi.",
    image: IMAGES.REVIEWFIVE,
    rating: 1,
  },
  {
    name: "Gwen Stacy",
    review:
      "Ultricies amet vulputate nulla in elit elit orci vitae tortor. Nunc ut pretium lectus aliquet varius pretium. Nec convallis morbi sapien aliquet augue. Nulla nulla integer pellentes neque cum amet, turpis lacus, massa. Eu velit nunc adipiscing tincidunt blandi.",
    image: IMAGES.REVIEWSIX,
    rating: 5,
  },
  {
    name: "Gwen Stacy",
    review:
      "Ultricies amet vulputate nulla in elit elit orci vitae tortor. Nunc ut pretium lectus aliquet varius pretium. Nec convallis morbi sapien aliquet augue. Nulla nulla integer pellentes neque cum amet, turpis lacus, massa. Eu velit nunc adipiscing tincidunt blandi.",
    image: IMAGES.REVIEWSEVEN,
    rating: 4,
  },
];
export const team_data = [
  {
    name: "Hassan Soomro",
    role: "Creative Lead",
    image: IMAGES.TEAMONE,
    facebook: IMAGES.FB,
    instagram: IMAGES.INSTA,
    linkedin: IMAGES.LINK,
  },
  {
    name: "Maya Ali",
    role: "Marketing",
    image: IMAGES.TEAMTWO,
    facebook: IMAGES.FB,
    instagram: IMAGES.INSTA,
    linkedin: IMAGES.LINK,
  },
  {
    name: "Mahira Khan",
    role: "Sales Head",
    image: IMAGES.TEAMTHREE,
    facebook: IMAGES.FB,
    instagram: IMAGES.INSTA,
    linkedin: IMAGES.LINK,
  },
  {
    name: "Dev Team Lead",
    role: "Ahad Raza Mir",
    image: IMAGES.TEAMFOUR,
    facebook: IMAGES.FB,
    instagram: IMAGES.INSTA,
    linkedin: IMAGES.LINK,
  },
];

export const gridData = [
  {
    type: "image",
    content: "/images/discoverone.png",
    hoverImage: "/images/discoveronehover.gif",
  },
  {
    type: "image",
    content: "/images/discovertwo.png",
    hoverImage: "/images/discovertwohover.gif",
  },

  {
    type: "text",
    content: {
      title: "See What We've Built",
      description:
        "We don't just talk results, we build them. Explore our portfolio of websites, apps, and digital solutions that showcase creativity, functionality, and impact.",
    },
  },
  {
    type: "image",
    content: "/images/discoverthree.png",
    hoverImage: "/images/discoverthreehover.png",
  },
  {
    type: "image",
    content: "/images/discoverfour.png",
    hoverImage: "/images/discoverfourhover.png",
  },
  {
    type: "image",
    content: "/images/discoverfive.png",
    hoverImage: "/images/discoverfivehover.png",
  },

  {
    type: "text",
    content: {
      title: "Projects That Speak for Themselves",
      description:
        "Each project is a reflection of our commitment to quality, innovation, and client success. From bold designs to seamless functionality, our work delivers real-world results.",
    },
  },
  {
    type: "image",
    content: "/images/discoversix.png",
    hoverImage: "/images/discoversixhover.png",
  },
  {
    type: "image",
    content: "/images/discoverseven.png",
    hoverImage: "/images/discoversevenhover.png",
  },
];

export const OurProcessData = [
  {
    title: "Projects That Speak for Themselves",
    description:
      "Each project is a reflection of our commitment to quality, innovation, and client success. From bold designs to seamless functionality, our work delivers real-world results.",
    image: IMAGES.PROCESSONE,
  },
  {
    title: "Projects That Speak for Themselves",
    description:
      "Each project is a reflection of our commitment to quality, innovation, and client success. From bold designs to seamless functionality, our work delivers real-world results.",
    image: IMAGES.PROCESSTHREE,
  },
  {
    title: "Projects That Speak for Themselves",
    description:
      "Each project is a reflection of our commitment to quality, innovation, and client success. From bold designs to seamless functionality, our work delivers real-world results.",
    image: IMAGES.PROCESSTWO,
  },
  {
    title: "Projects That Speak for Themselves",
    description:
      "Each project is a reflection of our commitment to quality, innovation, and client success. From bold designs to seamless functionality, our work delivers real-world results.",
    image: IMAGES.PROCESSFOUR,
  },
];

export const why_choose_us = [
  {
    title: "Tailored Solutions",
    icon: "/images/serviceicon.gif",
    description:
      "Every project is custom-built to fit your brand, goals, and audience.",
  },
  {
    title: "End to End Expertise",
    icon: "/images/platte.gif",
    description:
      "From design to deployment, we handle it all with precision and care.",
  },
  {
    title: "Client-First Approach",
    icon: "/images/best.gif",
    description:
      "Your satisfaction drives our process - clear communication, real results.",
  },
];

export const tab_data = [
  "UI/UX Design",
  "Website Development",
  "Graphic Design",
  "App Development",
];

export const our_blogs_data = [
  {
    id: 1,
    title: "The Future of Web Development: Trends You Can’t Ignore",
    description:
      "Explore how modern frameworks, AI, and automation are reshaping web development for the future.",
    image: IMAGES.BLOGONE,
    category: "Web Development",
    details: `
      Web development is constantly evolving with new frameworks, tools, and practices. 
      In 2025, developers are focusing more on performance, accessibility, and security. 
      Popular frameworks like Next.js, Remix, and Astro are providing lightning-fast SSR/SSG 
      options, while AI tools are helping automate repetitive coding tasks.
      
      Progressive Web Apps (PWAs) and serverless architectures are becoming mainstream, 
      offering better scalability and lower costs. Security is also a top priority with 
      stricter compliance requirements like GDPR and PCI DSS.

      For businesses, investing in modern web technologies ensures faster websites, 
      better SEO, and improved user experience. 
    `,
  },
  {
    id: 2,
    title: "Mobile App Development in 2025: What’s Next?",
    description:
      "From Flutter to SwiftUI, discover the latest innovations in mobile app development.",
    image: IMAGES.BLOGTWO,
    category: "Mobile App Development",
    details: `
      Mobile app development is witnessing rapid changes with cross-platform 
      frameworks like Flutter and React Native dominating the market. 
      In 2025, companies are adopting hybrid approaches to save time and cost 
      without compromising performance.
      
      SwiftUI and Jetpack Compose have made native development much faster, 
      reducing boilerplate code. AI-powered chatbots, AR/VR integrations, 
      and blockchain security are trending in mobile apps.

      The demand for mobile-first solutions continues to rise, with 
      mobile commerce and fintech apps taking the lead. 
      Developers need to focus on security, seamless UX, and cloud integration.
    `,
  },
  {
    id: 3,
    title: "UI/UX Design Principles: Creating Impactful Digital Products",
    description:
      "A closer look at modern UI/UX strategies that elevate user experience.",
    image: IMAGES.BLOGTHREE,
    category: "UI/UX Design",
    details: `
      UI/UX design is no longer just about aesthetics—it’s about solving real 
      user problems. In 2025, the focus is on human-centered design, accessibility, 
      and personalization.
      
      Designers are using AI to generate wireframes and prototypes faster, 
      while tools like Figma and Framer are enabling real-time collaboration. 
      Micro-interactions and motion design are now considered essential to guide 
      users smoothly through digital products.
      
      Dark mode, neumorphism, and glassmorphism have trended in recent years, 
      but now minimalism combined with bold typography is taking over. 
      Businesses that invest in great UI/UX see higher engagement and conversions.
    `,
  },
];

export const whyChoseUSIcon = [
  {
    icon: IMAGES.VISION,
    title: "Our Vision",
  },
  {
    icon: IMAGES.MISSION,
    title: "Our Mission",
  },
  {
    icon: IMAGES.TARGET,
    title: "Target Audience",
  },
];

export const whyChoseUSTexts = [
  {
    // title: "Company Experience",
    description: `To empower brands with innovative, user-focused digital solutions that drive real results.
From wireframing to prototyping, our creative.`,
  },
  {
    // title: "Company Experience",
    description: `To be a trusted global partner for businesses seeking impactful digital transformation.`,
  },
  {
    // title: "Company Experience",
    description: `With custom-built solutions, creative thinking, and a client-first approach, we don’t just deliver projects, we build partnerships.`,
  },
];

export const company_experiance = [
  {
    icon: IMAGES.CHECK,
    text: "Over 15yeras of eperince in the industry",
  },
  {
    icon: IMAGES.CHECK,
    text: "Over 15yeras of eperince in the industry",
  },
  {
    icon: IMAGES.CHECK,
    text: "Over 15yeras of eperince in the industry",
  },
];

export const hearFromYou = [
  {
    icon: IMAGES.CLOCK,
    title: "Boost Growth",
  },
  {
    icon: IMAGES.ENERGY,
    title: "Achieve Success",
  },
  {
    icon: IMAGES.STARS,
    title: "Innovate Digitally",
  },
];

export const contact_us_data = [
  {
    title: "You can email us here",
    des: "info@devdesignstudiohub.com",
    path: "mailto:info@devdesignstudiohub.com",
    icon: IMAGES.ARROWRIGHT,
  },
  {
    title: "Give us a call on",
    des: "+92 323 2553402",
    path: "https://wa.me/923232553402",
    icon: IMAGES.ARROWRIGHT,
  },
  {
    title: "Location",
    des: "Suite 904, 9th Floor, Park Avenue, Shahrah-e-Faisal Block 6 P.E.C.H.S., Karachi, 74400",
    path: "https://www.google.com/maps/search/?api=1&query=Floor+9th,+room+no.+904,+park+avenue+building,+Shahr+e+faisal",
    icon: IMAGES.ARROWRIGHT,
  },
];

export const checkBox = [
  "Website Design",
  "App Development ",
  "Collaboration",
  "Other",
];

export const jobs_data = [
  // Design Department
  {
    title: "Graphic Designer",
    description:
      "Create visual content including logos, banners, and social media assets.",
    time: "Part-Time",
    location: "Remote",
    keyword: "design",
  },
  {
    title: "Product Designer",
    description:
      "Work with cross-functional teams to design seamless digital products.",
    time: "Full-Time",
    location: "Hybrid",
    keyword: "design",
  },
  {
    title: "Visual Designer",
    description:
      "Develop high-fidelity visual designs and maintain brand consistency.",
    time: "Contract",
    location: "Remote",
    keyword: "design",
  },
  {
    title: "Creative Lead",
    description:
      "Lead the design team and oversee creative projects from concept to execution.",
    time: "Full-Time",
    location: "On-Site",
    keyword: "design",
  },

  // HR & Operations
  {
    title: "HR Manager",
    description:
      "Manage recruitment, employee relations, and organizational policies.",
    time: "Full-Time",
    location: "On-Site",
    keyword: "hr & operations",
  },
  {
    title: "Talent Acquisition Specialist",
    description:
      "Handle end-to-end recruitment processes and candidate sourcing.",
    time: "Full-Time",
    location: "Remote",
    keyword: "hr & operations",
  },
  {
    title: "Operations Executive",
    description:
      "Coordinate internal processes to ensure operational efficiency.",
    time: "Full-Time",
    location: "Hybrid",
    keyword: "hr & operations",
  },
  {
    title: "Office Administrator",
    description:
      "Oversee daily administrative operations and office management tasks.",
    time: "Part-Time",
    location: "On-Site",
    keyword: "hr & operations",
  },
  {
    title: "HR Assistant",
    description:
      "Support the HR department in maintaining employee records and onboarding.",
    time: "Full-Time",
    location: "On-Site",
    keyword: "hr & operations",
  },

  // Website & App Development
  {
    title: "Frontend Developer",
    description:
      "Develop responsive UI components using React.js and modern frameworks.",
    time: "Full-Time",
    location: "Remote",
    keyword: "website & app development",
  },
  {
    title: "Backend Developer",
    description:
      "Build and maintain APIs and backend logic using Node.js and databases.",
    time: "Full-Time",
    location: "Hybrid",
    keyword: "website & app development",
  },
  {
    title: "Full Stack Developer",
    description: "Handle both frontend and backend tasks for web applications.",
    time: "Full-Time",
    location: "Remote",
    keyword: "website & app development",
  },
  {
    title: "React Native Developer",
    description: "Develop cross-platform mobile apps with React Native.",
    time: "Full-Time",
    location: "Remote",
    keyword: "website & app development",
  },
  {
    title: "DevOps Engineer",
    description: "Implement CI/CD pipelines and manage cloud infrastructure.",
    time: "Full-Time",
    location: "On-Site",
    keyword: "website & app development",
  },

  // Software Quality Assurance
  {
    title: "QA Engineer",
    description: "Design and execute test plans to ensure product quality.",
    time: "Full-Time",
    location: "Remote",
    keyword: "software quality assurance",
  },
  {
    title: "Automation Tester",
    description: "Develop automated test scripts using Selenium or Cypress.",
    time: "Full-Time",
    location: "Hybrid",
    keyword: "software quality assurance",
  },
  {
    title: "Manual Tester",
    description: "Perform manual testing of websites and mobile applications.",
    time: "Contract",
    location: "Remote",
    keyword: "software quality assurance",
  },
  {
    title: "QA Lead",
    description:
      "Manage QA team and ensure testing best practices are followed.",
    time: "Full-Time",
    location: "On-Site",
    keyword: "software quality assurance",
  },
  {
    title: "Performance Tester",
    description: "Conduct load and stress testing using tools like JMeter.",
    time: "Full-Time",
    location: "Remote",
    keyword: "software quality assurance",
  },
];

export const ApplyPopupDeatils = [
  {
    contentHeading: " ",
    content: " ",
    title: "Requirements",
    points: [
      "Should have 2-3 years of professional experience.",
      "Proven working experience in software development.",
      "Can speak English fluently.",
      "Proficient understanding of code versioning tools.",
      "Experience with third-party libraries and APIs",
      "Have published one or more mobile apps in Google Play or App Store.",
    ],
  },
  {
    contentHeading: "Responsibilities",
    content:
      "As a Flutter Developer, you'll design and implement app modules, maintain codebases, and integrate UI elements and APIs. Collaborating with UI/UX designers and other developers, you'll ensure seamless user experiences. Debugging, adhering to standards.",
    title: "Benefits",
    points: [
      "Flexible Working Hours",
      "Health Insurance",
      "Annual Increments ",
      "Performance-based Increments",
      "In-house lunch facility",
      "Paid leaves",
      "Career Growth Opportunities",
    ],
  },
];

export const reviewCrousal = [
  IMAGES.REVIEWEIGHT,
  IMAGES.REVIEWEIGHTEEN,
  IMAGES.REVIEWELEVEN,
  IMAGES.REVIEWFIFTEEN,
  IMAGES.REVIEWFIVE,
  IMAGES.REVIEWFOUR,
  IMAGES.REVIEWFOURTEEN,
  IMAGES.REVIEWNINE,
  IMAGES.REVIEWNINETEEN,
  IMAGES.REVIEWONE,
  IMAGES.REVIEWSEVEN,
  IMAGES.REVIEWSEVENTEEN,
  IMAGES.REVIEWSIX,
  IMAGES.REVIEWSIXTEEN,
  IMAGES.REVIEWTEN,
  IMAGES.REVIEWTHIRTEEN,
  IMAGES.REVIEWTHIRTY,
  IMAGES.REVIEWTWELVE,
  IMAGES.REVIEWTWENTY,
  IMAGES.REVIEWTWENTYFOUR,
  IMAGES.REVIEWTWENTYFIVE,
  IMAGES.REVIEWTWENTYEIGHT,
  IMAGES.REVIEWTWENTYNINE,
  IMAGES.REVIEWTWENTYONE,
  IMAGES.REVIEWTWENTYSEVEN,
  IMAGES.REVIEWTWENTYSIX,
  IMAGES.REVIEWTWENTYTHREE,
  IMAGES.REVIEWTWENTYTWO,
  IMAGES.REVIEWTWO,
];

export const blogsCard = [
  {
    id: 1,
    image: IMAGES.BLOGSONE,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 2,
    image: IMAGES.BLOGSTWO,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 3,
    image: IMAGES.BLOGSTHREE,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 4,
    image: IMAGES.BLOGSFOUR,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 5,
    image: IMAGES.BLOGSONE,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 6,
    image: IMAGES.BLOGSTWO,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 7,
    image: IMAGES.BLOGSTHREE,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 8,
    image: IMAGES.BLOGSFOUR,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 9,
    image: IMAGES.BLOGSONE,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 10,
    image: IMAGES.BLOGSTWO,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 11,
    image: IMAGES.BLOGSTHREE,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 12,
    image: IMAGES.BLOGSFOUR,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 13,
    image: IMAGES.BLOGSONE,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 14,
    image: IMAGES.BLOGSTWO,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 15,
    image: IMAGES.BLOGSTHREE,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 16,
    image: IMAGES.BLOGSFOUR,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 17,
    image: IMAGES.BLOGSONE,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 18,
    image: IMAGES.BLOGSTWO,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 19,
    image: IMAGES.BLOGSTHREE,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
  {
    id: 20,
    image: IMAGES.BLOGSFOUR,
    postDate: "Jun 24, 2024",
    title: "Ensuring Workplace Safety: Your Rights and Responsibilities",
    description:
      "Workplace safety is a fundamental aspect of any job, and as a union member.",
  },
];

export const blogDetail = {
  introduction: {
    title:
      "Workplace Injury Statistics in the United States: Understanding the Impact",
    description:
      "Workplace injuries represent a significant concern in the United States, affecting millions of workers each year. Understanding the prevalence and impact of workplace injuries is crucial for promoting safety and reducing risks. This article explores key statistics regarding workplace injuries in the U.S., shedding light on their frequency, severity, and costs, while emphasizing the importance of safety measures.",
  },
  overview: {
    title: "Overview of Workplace Injuries",
    keyPoints: {
      key1: "According to data from the U.S. Bureau of Labor Statistics (BLS), approximately 2.8 million nonfatal workplace injuries and illnesses were reported by private industry employers in 2020.",
      key2: "The most common types of workplace injuries in the United States include slips, trips, and falls; musculoskeletal disorders; cuts and lacerations; and sprains and strains.",
      key3: "Certain sectors, including construction, manufacturing, healthcare, and transportation, experience elevated rates of workplace injuries due to the inherent risks associated with their operations.",
    },
    stats: { img1: IMAGES.STATS3, img2: IMAGES.STATS2 },
  },
  frequencySeverity: {
    title: "Frequency and Severity",
    incidents: 846.06,
    fatalities: 382,
    keyPoints: {
      keypoint1:
        "The incidence rate of nonfatal workplace injuries and illnesses in the United States has declined over the years, from 10.9 cases per 100 full-time workers in 2003 to 2.8 cases per 100 full-time workers in 2020",
      keypoint2:
        "While the overall number of workplace injuries has decreased, serious injuries and fatalities still occur, with approximately 5,333 fatal work injuries reported in 2019, according to the BLS Census of Fatal Occupational Injuries (CFOI).",
      keypoint3:
        "Common causes of fatal workplace injuries in the United States include transportation incidents, falls, exposure to harmful substances or environments, and workplace violence",
    },
  },
  costs: {
    title: "Costs of Workplace Injuries",
    keyPoints: {
      key1: "Workplace injuries impose significant financial costs on employers, workers, and society as a whole in the United States.",
      key2: "The National Safety Council (NSC) estimates that workplace injuries and illnesses cost the U.S. economy over $170 billion annually in medical expenses, lost wages, and productivity losses.",
      key3: "Employers bear direct costs related to workers' compensation claims, medical treatment, and disability benefits, as well as indirect costs such as hiring temporary workers and training replacements.",
    },
    img: IMAGES.BLOGDETAIL,
  },
  safetyMeasures: {
    title: "Importance of Workplace Safety Measures",
    points: [
      "Compliance with U.S. Occupational Safety and Health Administration (OSHA) regulations and standards is essential for preventing workplace injuries and ensuring the health and safety of workers.",
      "Employers can reduce the risk of workplace injuries by implementing effective safety programs, conducting regular safety training, providing proper personal protective equipment (PPE), and identifying and addressing workplace hazards.",
      "Investing in workplace safety not only protects employees from harm but also benefits employers by reducing costs associated with workplace injuries, improving productivity, and enhancing employee morale and retention",
    ],
  },
  reasons: {
    title: "Reasons why Workplace Injury Occurs",
    list: [
      "No safety measures were taken during work hours",
      "Injuries resulting from bodily exertions or reactions account for $4.01 billion annually, representing 6.91% of total costs.",
      "Incidents involving being struck by equipment or objects incur compensation costs of $1.87 billion annually, constituting 3.22% of total costs",
      "Non-roadway incidents occurring within factory premises, fields, or parking lots amount to compensation costs of $1.39 billion annually, comprising 2.39% of total costs.",
      "Injuries from being caught in or compressed by objects or equipment result in compensation costs of $2.19 billion annually, accounting for 3.77% of total costs.",
      "Slip or trip incidents without a fall result in compensation costs of $2.52 billion annually, representing 4.34% of total costs.",
      "Falls to lower levels lead to compensation costs of $5.07 billion annually, comprising 8.73% of total costs.",
    ],
  },
  conclusion: {
    title: "Conclusion",
    description:
      "Even in modern times, workplace accidents unfortunately still occur, but there has been a significant improvement. Statistics show a 60% reduction compared to previous years. However, the onus is on both employers and employees to take proactive measures to prevent workplace injuries. While some accidents may be unforeseen, proper planning and risk assessments can help minimize risks. With the rise of remote work, it's important to note that remote workers may also be eligible for compensation in case of injuries, subject to the policies of their respective companies.",
  },
};

// You can store this in a separate file like src/data/servicesData.js
export const servicesData = [
  {
    slug: "website-development",
    cardTitle: "Website Development",
    title: "Website Development",
    description:
      "We craft custom, high-performance websites that truly engage your audience and convert visitors into customers. Your digital success begins here.",
    ctaText: "Build Your Website",
    image: "/images/web1.webp",
    icon: "/images/devicon.gif",
    head2: "Why Trust Us?",
    description2:
      "We blend innovative design with robust development to deliver exceptional web solutions that drive real results for your business.",
    steps: [
      {
        stepNumber: "01",
        title: "Discovery",
        description:
          "We begin by thoroughly understanding your business goals, target audience, and specific requirements. This ensures that your website aligns perfectly with your objectives.",
        image: "/images/stageone.webp",
      },
      {
        stepNumber: "02",
        title: "Strategy",
        description:
          "Next, we develop a comprehensive plan, outlining the website architecture, technology stack, and content strategy. We focus on optimal user experience and SEO.",
        image: "/images/stagetwo.webp",
      },
      {
        stepNumber: "03",
        title: "Design",
        description:
          "Our expert designers create intuitive and visually appealing mockups and prototypes. You'll see your website take shape, ensuring it aligns with your brand identity.",
        image: "/images/stagethree.webp",
      },
      {
        stepNumber: "04",
        title: "Development",
        description:
          "Our skilled developers transform the designs into a fully functional, responsive, and secure website. We use clean code for optimal performance and scalability.",
        image: "/images/stagefour.webp",
      },
      {
        stepNumber: "05",
        title: "Testing",
        description:
          "We conduct rigorous testing across various devices and browsers to ensure flawless functionality, speed, and user experience. Every element is meticulously checked.",
        image: "/images/stagefive.webp",
      },
      {
        stepNumber: "06",
        title: "Launch",
        description:
          "After thorough testing and your final approval, we seamlessly deploy your website. We handle all technical aspects to ensure a smooth and successful launch.",
        image: "/images/stagesix.webp",
      },
      {
        stepNumber: "07",
        title: "Support & Maintenance",
        description:
          "Our commitment extends beyond launch. We provide ongoing support, regular updates, and maintenance to ensure your website remains secure, fast, and up-to-date.",
        image: "/images/stageseven.webp",
      },
    ],
  },
  {
    slug: "app-development",
    cardTitle: "App Development",
    title: "Transform Your Business with [Mobile Apps]",
    description:
      "We build custom mobile applications that drive engagement and deliver seamless user experiences across all devices.",
    ctaText: "Develop Your App",
    image: "/images/app1.webp",
    head2: "Why Go Mobile?",
    icon: "/images/appicon.gif",

    description2:
      "Reach your audience anywhere with powerful, intuitive apps. We craft solutions designed for growth and exceptional user interaction. ",
    steps: [
      {
        stepNumber: "01",
        title: "Concept",
        description:
          "We delve deep into your app idea, identifying core functionalities, target users, and key business objectives to define a clear vision.",
        image: "/images/stageone.webp",
      },
      {
        stepNumber: "02",
        title: "Planning",
        description:
          "Our team outlines the app's architecture, technology stack, and user flow, creating a detailed roadmap for development and future scalability.",
        image: "/images/stagetwo.webp",
      },
      {
        stepNumber: "03",
        title: "UI/UX Design",
        description:
          "We design intuitive interfaces and engaging user experiences, focusing on seamless navigation and visual appeal that captivates your audience.",
        image: "/images/stagethree.webp",
      },
      {
        stepNumber: "04",
        title: "Development",
        description:
          "Our expert developers code your application for both iOS and Android platforms, ensuring high performance, security, and robust functionality.",
        image: "/images/stagefour.webp",
      },
      {
        stepNumber: "05",
        title: "Testing",
        description:
          "Rigorous quality assurance testing is performed across various devices and scenarios to guarantee your app is stable, bug-free, and delivers a flawless experience.",
        image: "/images/stagefive.webp",
      },
      {
        stepNumber: "06",
        title: "Deployment",
        description:
          "We manage the entire app store submission and launch process for you, ensuring your application is successfully published and accessible to users.",
        image: "/images/stagesix.webp",
      },
      {
        stepNumber: "07",
        title: "Support & Maintenance",
        description:
          "Our commitment continues post-launch with ongoing support, performance monitoring, and timely updates to keep your app optimized, secure, and competitive.",
        image: "/images/stageseven.webp",
      },
    ],
  },
  {
    slug: "quality-assurance",
    title: "[Quality Assurance] for Flawless Performance",
    cardTitle: "Quality Assurance",
    description:
      "Guarantee your digital products are perfect. Our rigorous Quality Assurance services eliminate errors, ensuring seamless functionality and user satisfaction.",
    ctaText: "Ensure Quality",
    image: "/images/app1.webp",
    head2: "Why Quality Matters?",
    icon: "/images/qualityicon.gif",
    description2:
      "Flawless performance builds trust. Our meticulous testing ensures your software delivers a smooth, reliable experience every time.",
    steps: [
      {
        stepNumber: "01",
        title: "Planning",
        description:
          "We start by defining clear testing objectives, scope, and strategies based on your project requirements, ensuring comprehensive coverage and efficiency.",
        image: "/images/stageone.webp",
      },
      {
        stepNumber: "02",
        title: "Test Design",
        description:
          "Our team outlines the app's architecture, technologyOur experts design detailed test cases, scenarios, and scripts to cover all functionalities, usability aspects, and potential edge cases for thorough evaluation.",
        image: "/images/stagetwo.webp",
      },
      {
        stepNumber: "03",
        title: "Environment Setup",
        description:
          "We prepare a robust testing environment that mirrors your production setup, ensuring accurate and reliable results during the quality assurance process.",
        image: "/images/stagethree.webp",
      },
      {
        stepNumber: "04",
        title: "Execution",
        description:
          "Our skilled QA engineers execute test cases diligently, performing functional, performance, security, and usability testing across various platforms and devices.",
        image: "/images/stagefour.webp",
      },
      {
        stepNumber: "05",
        title: "Bug Reporting",
        description:
          "Any identified issues are meticulously documented with clear descriptions, steps to reproduce, and severity levels, ensuring efficient communication with development teams.",
        image: "/images/stagefive.webp",
      },
      {
        stepNumber: "06",
        title: "Retesting & Regression",
        description:
          "Once fixes are implemented, we retest the resolved issues and perform regression testing to ensure no new defects were introduced, maintaining overall stability.",
        image: "/images/bug-reporting.webp",
      },
      {
        stepNumber: "07",
        title: "Support & Maintenance",
        description:
          "Our commitment continues post-launch with ongoing support, performance monitoring, and timely updates to keep your app optimized, secure, and competitive.",
        image: "/images/stageseven.webp",
      },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Strategic [Digital Marketing] Solutions",
    cardTitle: "Digital Marketing",
    description:
      "Boost your brand's reach and engagement online. Our strategic digital marketing services drive traffic, generate leads, and maximize your ROI.",
    ctaText: "Ensure Quality",
    image: "/images/market1.webp",
    icon: "/images/marketingicon.gif",
    head2: "Why Digital Marketing?",
    description2:
      "Connect with your audience where they are. Strategic online efforts amplify brand visibility and drive measurable business growth.",
    steps: [
      {
        stepNumber: "01",
        title: "Analysis",
        description:
          "We begin by thoroughly analyzing your current online presence, target audience, competitors, and market trends to identify key opportunities.",
        image: "/images/stageone.webp",
      },
      {
        stepNumber: "02",
        title: "Strategy",
        description:
          "Based on our insights, we develop a tailored digital marketing strategy, defining channels, content themes, and measurable objectives for your campaigns.",
        image: "/images/stagetwo.webp",
      },
      {
        stepNumber: "03",
        title: "Content Creation",
        description:
          "Our team crafts compelling, SEO-optimized content, including website copy, blog posts, social media updates, and ad creatives, to engage your audience.",
        image: "/images/stagethree.webp",
      },
      {
        stepNumber: "04",
        title: "Campaign Launch",
        description:
          "We meticulously set up and launch your digital marketing campaigns across selected platforms, ensuring precise targeting and optimal delivery.",
        image: "/images/stagefour.webp",
      },
      {
        stepNumber: "05",
        title: "Optimization",
        description:
          "We continuously monitor campaign performance, analyze data, and implement real-time optimizations to improve results, enhance ROI, and adapt to trends.",
        image: "/images/optimization.webp",
      },
      {
        stepNumber: "06",
        title: "Reporting",
        description:
          "You receive transparent, detailed reports on campaign performance, insights, and our recommendations for future strategies, ensuring clear communication.",
        image: "/images/reporting.webp",
      },
      {
        stepNumber: "07",
        title: "Support & Maintenance",
        description:
          "Our commitment continues post-launch with ongoing support, performance monitoring, and timely updates to keep your app optimized, secure, and competitive.",
        image: "/images/stageseven.webp",
      },
    ],
  },
  {
    slug: "graphic-design",
    title: "Creative [Graphic Design] Solutions",
    cardTitle: "Graphic Design",
    description:
      "Visually transform your brand identity. Our expert graphic design services create compelling visuals that capture attention and communicate your message effectively.",
    ctaText: "Design Your Brand",
    image: "/images/uiuxicons.webp",
    icon: "/images/graphicsicon.gif",
    head2: "Why Visuals Matter?",
    description2:
      "Powerful visuals cut through noise. We craft unique designs that build a strong brand identity and resonate with your target audience.",
    steps: [
      {
        stepNumber: "01",
        title: "Briefing",
        description:
          "We begin by thoroughly understanding your brand, objectives, target audience, and specific design requirements to capture your vision accurately.",
        image: "/images/stageone.webp",
      },
      {
        stepNumber: "02",
        title: "Research",
        description:
          "Our designers delve into industry trends, competitor analysis, and aesthetic inspirations to inform a unique and impactful creative direction for your project.",
        image: "/images/stagetwo.webp",
      },
      {
        stepNumber: "03",
        title: "Conceptualization",
        description:
          "We explore diverse design concepts, sketching initial ideas and developing preliminary layouts that align with your brand's personality and goals.",
        image: "/images/stagethree.webp",
      },
      {
        stepNumber: "04",
        title: "Design & Refine",
        description:
          "Using industry-leading tools, we bring concepts to life, meticulously refining elements, colors, typography, and imagery based on your feedback.",
        image: "/images/design.webp",
      },
      {
        stepNumber: "05",
        title: "Presentation",
        description:
          "We present the design concepts, explaining our creative choices and how they fulfill your objectives, ensuring full transparency and collaboration.",
        image: "/images/presentation.webp",
      },
      {
        stepNumber: "06",
        title: "Finalization",
        description:
          "Upon your approval, we prepare all final design files in various formats, ensuring they are ready for immediate use across all your platforms.",
        image: "/images/Finalization.webp",
      },
      {
        stepNumber: "07",
        title: "Support & Maintenance",
        description:
          "Our commitment continues post-launch with ongoing support, performance monitoring, and timely updates to keep your app optimized, secure, and competitive.",
        image: "/images/stageseven.webp",
      },
    ],
  },
  {
    slug: "ui-ux",
    cardTitle: "UI UX Design",
    icon: "/images/uiuxicon.gif",
    title: "Intuitive [UI/UX Design] Solutions",
    description:
      "We craft seamless and engaging user experiences. Our UI/UX design expertise transforms complex ideas into intuitive interfaces that delight your audience.",
    ctaText: "Enhance User Experience",
    image: "/images/uiuxicons.webp",
    head2: "Why UI/UX is Crucial?",
    description2:
      "Exceptional user experience drives engagement. Intuitive design ensures your digital product is not just functional, but truly enjoyable to use.",
    steps: [
      {
        stepNumber: "01",
        title: "Research",
        description:
          "We deeply understand your users, business goals, and market trends through research, ensuring our design solutions are truly user-centered and impactful.",
        image: "/images/stageone.webp",
      },
      {
        stepNumber: "02",
        title: "Wireframing",
        description:
          "We create skeletal frameworks to define the structure and flow of your interface, prioritizing usability and information hierarchy before visual design begins.",
        image: "/images/stagetwo.webp",
      },
      {
        stepNumber: "03",
        title: "Prototyping",
        description:
          "Interactive prototypes bring the wireframes to life, allowing us to test user flows and gather valuable feedback early in the design process.",
        image: "/images/Prototyping (2).webp",
      },
      {
        stepNumber: "04",
        title: "UI Design",
        description:
          "Our designers craft visually stunning and consistent user interfaces, focusing on aesthetics, branding, and intuitive elements that enhance user interaction.",
        image: "/images/ui-design.webp",
      },
      {
        stepNumber: "05",
        title: "Usability Testing",
        description:
          "We conduct rigorous usability tests with real users to identify pain points and validate design choices, ensuring an effortlessly smooth and enjoyable experience.",
        image: "/images/Usability Testing.webp",
      },
      {
        stepNumber: "06",
        title: "Handoff",
        description:
          "We provide developers with precise design specifications, assets, and guidelines, ensuring a pixel-perfect implementation of the approved UI/UX design.",
        image: "/images/Handoff.jpg",
      },
    ],
  },
  {
    slug: "motion-design",
    cardTitle: "Motion Design",
    icon: "/images/motion.gif",
    title: "Dynamic [Motion Design] Solutions",
    description:
      "Captivate your audience with compelling visuals. Our motion design services bring your brand stories to life through stunning animation and engaging video.",
    ctaText: "Animate Your Brand",
    image: "/images/threed.png",
    head2: "Why Motion Engages?",
    description2:
      "Motion visuals instantly grab attention. Dynamic design creates memorable brand experiences that simplify complex ideas and drive deeper engagement.",
    steps: [
      {
        stepNumber: "01",
        title: "Concept",
        description:
          "We start by understanding your message, audience, and objectives to develop creative concepts and define the visual style and tone for your motion piece.",
        image: "/images/stageone.webp",
      },
      {
        stepNumber: "02",
        title: "Storyboarding",
        description:
          "We translate the concept into a visual storyboard, outlining each scene, key actions, and transitions to ensure a cohesive and engaging narrative flow.",
        image: "/images/stagetwo.webp",
      },
      {
        stepNumber: "03",
        title: "Animation",
        description:
          "Our skilled animators bring the storyboard to life, meticulously crafting every movement, effect, and timing to create fluid and dynamic visuals.",
        image: "/images/stagethree.webp",
      },
      {
        stepNumber: "04",
        title: "Sound Design",
        description:
          "We integrate professional sound effects, voiceovers, and background music to enhance the emotional impact and overall effectiveness of the motion piece.",
        image: "/images/stagefour.webp",
      },
      {
        stepNumber: "05",
        title: "Review",
        description:
          "We present the animated draft for your review, incorporating feedback to refine details and ensure the final product perfectly aligns with your vision.",
        image: "/images/stagefive.webp",
      },
      {
        stepNumber: "06",
        title: "Final Delivery",
        description:
          "Upon approval, we deliver high-quality video files in various formats optimized for your specific platforms, ready for immediate use.",
        image: "/images/stagesix.webp",
      },
    ],
  },
  {
    slug: "2d-3d-design",
    cardTitle: "2D & 3D Design",
    icon: "/images/motion.gif",
    title: "Innovative [2D & 3D Design] Solutions",
    description:
      "Bring your concepts to life with stunning visuals. Our 2D and 3D design services create immersive experiences that captivate audiences and elevate your brand.",
    ctaText: "Visualize Your Ideas",
    image: "/images/threed.png",
    head2: "Why 2D or 3D Design?",
    description2:
      "Immersive visuals capture attention. 2D and 3D design transforms abstract ideas into tangible, engaging experiences that resonate powerfully with your audience.",
    steps: [
      {
        stepNumber: "01",
        title: "Concept",
        description:
          "We start by understanding your project's goals, audience, and desired aesthetic, defining the scope and creative direction for the design.",
        image: "/images/stageone.webp",
      },
      {
        stepNumber: "02",
        title: "Modeling",
        description:
          "Our designers sculpt detailed 3D models or craft precise 2D illustrations, focusing on accuracy and artistic integrity to match your vision.",
        image: "/images/stagetwo.webp",
      },
      {
        stepNumber: "03",
        title: "Texturing",
        description:
          "We apply realistic or stylized textures and materials to the models, adding depth, detail, and visual richness to the design elements.",
        image: "/images/stagethree.webp",
      },
      {
        stepNumber: "04",
        title: "Lighting",
        description:
          "Expert lighting techniques are used to enhance the mood, focus attention, and bring out the finest details, creating a compelling visual atmosphere.",
        image: "/images/stagefour.webp",
      },
      {
        stepNumber: "05",
        title: "Rendering",
        description:
          "We generate high-resolution images or sequences, meticulously refining every pixel to ensure the final output is visually stunning and polished.",
        image: "/images/stagefive.webp",
      },
      {
        stepNumber: "06",
        title: "Post-Production",
        description:
          "The rendered visuals undergo final enhancements, including color correction, effects, and compositing, to achieve a professional and impactful result.",
        image: "/images/stagesix.webp",
      },
    ],
  },
  {
    slug: "shopify-development",
    cardTitle: "Shopify Development",
    icon: "/images/shopify.gif",
    title: "Expert [Shopify Development] Solutions",
    description:
      "Launch your thriving online store. Our Shopify development services create powerful, user-friendly e-commerce platforms designed for sales and seamless growth.",
    ctaText: "Build Your Store",
    image: "/images/Shopify1.webp",
    head2: "Why Shopify for E-commerce?",
    description2:
      "Shopify offers powerful e-commerce tools. Its intuitive platform provides scalability, secure transactions, and a seamless customer experience for online businesses.",
    steps: [
      {
        stepNumber: "01",
        title: "Discovery",
        description:
          "We begin by understanding your business model, product catalog, target audience, and specific e-commerce goals to tailor our approach effectively.",
        image: "/images/stageone.webp",
      },
      {
        stepNumber: "02",
        title: "Store Setup",
        description:
          "Our experts handle the initial Shopify store setup, including theme installation, basic configurations, and essential app integrations to get you started.",
        image: "/images/stagetwo.webp",
      },
      {
        stepNumber: "03",
        title: "Design Customization",
        description:
          "We customize your chosen Shopify theme to align perfectly with your brand identity, ensuring a unique, visually appealing, and user-friendly online storefront.",
        image: "/images/stagethree.webp",
      },
      {
        stepNumber: "04",
        title: "Product Migration",
        description:
          "We efficiently import and organize your product data, including descriptions, images, pricing, and inventory, ensuring a smooth transition to your new store.",
        image: "/images/Product Migration.webp",
      },
      {
        stepNumber: "05",
        title: "Feature Implementation",
        description:
          "We integrate essential e-commerce functionalities like payment gateways, shipping options, inventory management, and customer relationship tools for comprehensive operation.",
        image: "/images/Feature Implementation.webp",
      },
      {
        stepNumber: "06",
        title: "Testing & Optimization",
        description:
          "Rigorous testing ensures flawless functionality across devices, fast loading speeds, and a seamless checkout process, optimizing your store for conversions.",
        image: "/images/testing.webp",
      },
      {
        stepNumber: "06",
        title: "Support & Maintenance",
        description:
          "Our commitment extends beyond launch with ongoing support, performance monitoring, and timely updates to keep your Shopify store optimized, secure, and competitive.",
        image: "/images/stageseven.webp",
      },
    ],
  },
];


// ... existing code ...

export const allReviews = [
    // First set of reviews
    {
      id: 1,
      project: "After Effects Video Editing",
      amount: "$40 USD",
      review: "A good specialist in working with After Effects. Open to suggestions and changes. Cultured in communication and focused on precise implementation of the goal.",
      technologies: ["After Effects", "Video Editing"],
      client: "Ukasz P. @LukaszPytlak",
      location: "Żyrówek 17P, Poland",
      // timeAgo: "4 months ago",
      rating: 5
    },
    {
      id: 2,
      project: "Data Processing & Virtual Assistant",
      amount: "$1,267.42 USD",
      review: "Always a pleasure working with Aisha and team.",
      technologies: ["Data Processing", "Data Entry", "Excel", "Virtual Assistant", "Web Search"],
      client: "David Kenneth B. @dbohidu",
      location: "Denver, United States",
      // timeAgo: "2 months ago",
      rating: 5
    },
    {
      id: 3,
      project: "Data Processing & Virtual Assistant",
      amount: "$1,001.49 USD",
      review: "Great work, as always, from Aisha and team!",
      technologies: ["Data Processing", "Data Entry", "Excel", "Virtual Assistant", "Web Search"],
      client: "David Kenneth B. @dbohidu",
      location: "Denver, United States",
      // timeAgo: "3 months ago",
      rating: 5
    },
    {
      id: 4,
      project: "WordPress & WooCommerce Development",
      amount: "€240 EUR",
      review: "Good work and on time, really good communication as well.",
      technologies: ["Data Entry", "WordPress", "WooCommerce", "Data Scraping"],
      client: "Ekrem T. @TrendChefNL",
      location: "s-Hertogenbosch, Netherlands",
      // timeAgo: "3 months ago",
      rating: 5
    },
    {
      id: 5,
      project: "Data Processing & Virtual Assistant",
      amount: "$872.67 USD",
      review: "Excellent work from Aisha and team. Always a pleasure working with them.",
      technologies: ["Data Processing", "Data Entry", "Excel", "Virtual Assistant", "Web Search"],
      client: "David Kenneth B. @dbohidu",
      location: "Denver, United States",
      // timeAgo: "3 months ago",
      rating: 5
    },
    {
      id: 6,
      project: "AI Chatbot Development",
      amount: "$3,370.49 USD",
      review: "Very pleased with the results, the chatbot they created works like a charm, very helpful. Very good team, fast communication and they set up our AI bot in no time, very professional.",
      technologies: ["Java", "JavaScript", "Mobile App Development", "iPhone", "Android"],
      client: "Vittorio R. @vruffini",
      location: "Brescia, Italy",
      // timeAgo: "6 days ago",
      rating: 5
    },
    {
      id: 7,
      project: "3D Animation & Rendering",
      amount: "₹8,000 INR",
      review: "It's good experience to work with Faisal.",
      technologies: ["3D Rendering", "Animation", "After Effects", "3D Modelling", "3D Animation"],
      client: "Nirjal R. @Nirjal060",
      location: "Morbi, India",
      // timeAgo: "29 days ago",
      rating: 5
    },
    {
      id: 8,
      project: "Visual Basic & Data Processing",
      amount: "$360 USD",
      review: "Aisha, and team, did an amazing job! Looking forward to working with again!",
      technologies: ["Visual Basic", "Data Processing", "Data Entry", "Excel"],
      client: "Steve C. @ignishun",
      location: "Urbandale, United States",
      // timeAgo: "3 months ago",
      rating: 5
    },
    {
      id: 9,
      project: "Shopify Development",
      amount: "$55 USD",
      review: "Aisha is a professional 'can do' developer. With a team behind her and an impressive list of skills/project types, she can be an invaluable asset to any organization operating online.",
      technologies: ["Shopify Templates", "Shopify"],
      client: "Mark L. @Prof10019",
      location: "University Heights, United States",
      // timeAgo: "2 months ago",
      rating: 5
    },
    {
      id: 10,
      project: "Data Processing & Virtual Assistant",
      amount: "$80 USD",
      review: "Aisha was a pleasure to work with, She delivered the work quickly as promised and within budget. I definitely recommend her and am looking forward to working with her again.",
      technologies: ["Data Processing", "Data Entry", "Excel", "Virtual Assistant", "Web Search"],
      client: "Alfonso D. @admstudio",
      location: "Miami, United States",
      // timeAgo: "3 months ago",
      rating: 5
    },
    // Second set of reviews
    {
      id: 11,
      project: "Mobile App for Environmental Sound Analysis",
      amount: "$2,944.17 USD",
      review: "Highly competent and reliable service at a very reasonable cost.",
      technologies: ["Mobile App Development", "iPhone", "Android", "Objective C", "iPad"],
      client: "Robert L. @robertzolo",
      location: "Cary, United States",
      // timeAgo: "1 month ago",
      rating: 5
    },
    {
      id: 12,
      project: "Export Data from Adobe Portfolio Forms",
      amount: "$120 USD",
      review: "Aisha was most helpful with a project I had struggled with. She was prompt in communicating and delivered the product two days earlier than my deadline.",
      technologies: ["Visual Basic", "Data Processing", "Data Entry", "Excel", "PDF"],
      client: "Kevin B. @kevinb258",
      location: "Edgewood, United States",
      // timeAgo: "2 months ago",
      rating: 5
    },
    {
      id: 13,
      project: "Mixed Data Entry into Excel",
      amount: "€150 EUR",
      review: "She is fast and efficient. I always go to her when it comes to data entry needs.",
      technologies: ["Data Processing", "Data Entry", "Excel", "Word"],
      client: "Uccello D. @BeatrixUccello",
      location: "Athlone, Ireland",
      // timeAgo: "3 months ago",
      rating: 5
    },
    {
      id: 14,
      project: "Custom Sensor Monitoring Android App",
      amount: "$1,365 USD",
      review: "Thank you to your team for a job well done.",
      technologies: ["Java", "Graphic Design", "Mobile App Development", "Android", "User Interface / IA"],
      client: "Jake B. @jakeb56",
      location: "Cape Town, South Africa",
      // timeAgo: "9 days ago",
      rating: 5
    },
    {
      id: 15,
      project: "YouTube Video Research",
      amount: "$270 USD",
      review: "This freelancer does Excellent, Accurate, and Fast Work! Thanks!",
      technologies: ["Internet Marketing", "Data Entry", "Research", "YouTube", "Internet Research"],
      client: "Nicholas O. @valleyview",
      location: "Cordova, United States",
      // timeAgo: "3 months ago",
      rating: 5
    },
    {
      id: 16,
      project: "Excel Spreadsheet Update",
      amount: "$200 USD",
      review: "Aisha was very professional and helpful. We will work with her again.",
      technologies: ["Data Processing", "Data Entry", "Excel", "Virtual Assistant", "Web Search"],
      client: "Onur A. @onur43",
      location: "Köln (Cologne), Germany",
      // timeAgo: "2 months ago",
      rating: 5
    },
    {
      id: 17,
      project: "WooCommerce Physical Goods Shop Setup",
      amount: "€405 EUR",
      review: "Great work, just took few days longer. HAppy to work with AISHA again in future!",
      technologies: ["Data Entry", "WordPress", "eCommerce", "Product Descriptions", "WooCommerce"],
      client: "Roy V. @royZeroOne",
      location: "De Haan, Belgium",
      // timeAgo: "3 months ago",
      rating: 5
    },
    {
      id: 18,
      project: "Image Review and Annotation",
      amount: "$1,020.34 USD",
      review: "Always a pleasure working with Aisha and team!",
      technologies: ["Data Processing", "Data Entry", "Excel", "Virtual Assistant", "Web Search"],
      client: "David Kenneth B. @dbohldu",
      location: "Denver, United States",
      // timeAgo: "28 days ago",
      rating: 5
    },
    {
      id: 19,
      project: "Live Streaming App Development",
      amount: "$100 USD",
      review: "Muhammad Faisal bhai very helpful person",
      technologies: ["Mobile App Development", "iPhone", "Android", "MySQL", "Software Development"],
      client: "Rahi A. @rahi345",
      location: "Bogra, Bangladesh",
      // timeAgo: "20 days ago",
      rating: 5
    },
    {
      id: 20,
      project: "Data Accuracy Verification from PDF to Excel",
      amount: "$390 USD",
      review: "Very professional. Excellent accuracy and detail oriented.",
      technologies: ["Data Processing", "Data Entry", "Excel"],
      client: "Ivy M. @imunoko",
      location: "Jersey City, United States",
      // timeAgo: "3 months ago",
      rating: 5
    },
    // Third set of reviews
    {
      id: 21,
      project: "Real-Time Collaborative Web Application Development",
      amount: "₹10,000 INR",
      review: "I received my project on time, and I really appreciate that it was completed promptly and met all my requirements.",
      technologies: ["JavaScript", "NoSQL Couch & Mongo", "Node.js", "Express JS", "Tailwind CSS"],
      client: "Aman Kumar S. @amankumars20",
      location: "Bhubaneswar, India",
      // timeAgo: "1 month ago",
      rating: 5
    },
    {
      id: 22,
      project: "Image Review and Annotation",
      amount: "$940.99 USD",
      review: "As always, great work from Aisha and team!",
      technologies: ["Data Processing", "Data Entry", "Excel", "Virtual Assistant", "Web Search"],
      client: "David Kenneth B. @dbohldu",
      location: "Denver, United States",
      // timeAgo: "16 days ago",
      rating: 5
    },
    {
      id: 23,
      project: "AI-Driven Database of Australian Design Firms",
      amount: "$450 AUD",
      review: "Excellent work",
      technologies: ["Data Entry", "Email Marketing", "Database Development", "Data Extraction", "Google Search"],
      client: "Phil J. @Brandindustry",
      location: "Welshpool, Australia",
      // timeAgo: "2 months ago",
      rating: 5
    },
    {
      id: 24,
      project: "Commission Data Conversion & Analysis",
      amount: "£280 GBP",
      review: "Great to deal with and good communication",
      technologies: ["Visual Basic", "Data Processing", "Data Entry", "Excel", "PDF"],
      client: "Tennielle M. @tennielle",
      location: "Belfast, United Kingdom",
      // timeAgo: "2 months ago",
      rating: 5
    },
    {
      id: 25,
      project: "Image Review and Annotation",
      amount: "$916.77 USD",
      review: "Always a great experience working with Aisha and team!",
      technologies: ["Data Processing", "Data Entry", "Excel", "Virtual Assistant", "Web Search"],
      client: "David Kenneth B. @dbohldu",
      location: "Denver, United States",
      // timeAgo: "21 days ago",
      rating: 5
    },
    {
      id: 26,
      project: "Project for B-X Technologies",
      amount: "$19,838.30 USD",
      review: "Was 100% the best choice when deciding to create my website, will be using them again for future projects and will be referring to my friends for their projects.",
      technologies: ["Java", "JavaScript", "Mobile App Development", "iPhone", "Android"],
      client: "Richard A. @Vividora",
      location: "Miami, United States",
      // timeAgo: "1 month ago",
      rating: 5
    },
    {
      id: 27,
      project: "Image Review and Annotation",
      amount: "$956.43 USD",
      review: "Always great working with Aisha and team!",
      technologies: ["Data Processing", "Data Entry", "Excel", "Virtual Assistant", "Web Search"],
      client: "David Kenneth B. @dbohldu",
      location: "Denver, United States",
      // timeAgo: "3 days ago",
      rating: 5
    },
    {
      id: 28,
      project: "Web Scraper for Vehicle Data Extraction",
      amount: "$500 NZD",
      review: "Excellent freelancer will definitely work with in the future.",
      technologies: ["PHP", "Data Entry", "Excel", "Web Scraping", "Data Mining"],
      client: "Nyc W. @NYCWheels",
      location: "Auckland, New Zealand",
      // timeAgo: "2 months ago",
      rating: 5
    },
    {
      id: 29,
      project: "Pull List Project",
      amount: "$6,976.50 USD",
      review: "Great experience. Good communication.",
      technologies: ["JavaScript", "Python", "Android", "AWS Lambda", "Flutter"],
      client: "Peter S. @peterqshelton",
      location: "Portland, United States",
      // timeAgo: "2 months ago",
      rating: 5
    },
    {
      id: 30,
      project: "TouchBase - Personalized Messaging App",
      amount: "$3,000 USD",
      review: "This team is very professional. They know how to build software and understand how to create a quality user interface with documented flows. Since this project required a strong understanding of Artificial Intelligence specifically with voice agents, I would have liked them to have had a deeper understanding of this as a lot of time was spent specifically on R&D (more R than D) as this was the core requirement in duplicating our current software with more features.",
      technologies: ["Mobile App Development", "Node.js", "PostgreSQL", "UX / User Experience", "UI / User Interface"],
      client: "Michael K. @luciddream",
      location: "Las Vegas, United States",
      // timeAgo: "2 months ago",
      rating: 4
    }
  ];