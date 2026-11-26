export const portfolioData = {
  personal: {
    name: 'Priyanshi Sisodia',
    firstName: 'Priyanshi',
    roleTag: 'web & marketing',
    location: 'Mathura, 281004',
    email: 'priyanshi.sisodia_bca24@gla.ac.in',
    phone: '+91 7302392105',
    phoneHref: '+917302392105',
    linkedinDisplay: 'linkedin.com/in/priyanshi-sisodia-51a123295',
    linkedinUrl: 'https://www.linkedin.com/in/priyanshi-sisodia-51a123295',
    greeting: "hi, i'm priyanshi —",
    heroHeadline: 'Blending web tech & digital marketing with creative storytelling.',
    heroTags: ['HTML/CSS', 'JS', 'SEO', 'CANVA', 'AI TOOLS'],
    splitFlapRows: ['BUILDING', 'BRANDS & WEB'],
    summary:
      'Motivated and enthusiastic BCA student with a strong foundation in web technologies and digital marketing. Learning Public Speaking skills for hosting, content creation and audience engagement. Looking for a role to gain practical experience and contribute while maintaining brand voice and professionalism.',
    declaration:
      'I hereby declare that all the above mentioned information is true and correct to the best of my knowledge.',
  },

  navLinks: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'work', label: 'Works', href: '#work', hasDropdown: true },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'about', label: 'About', href: '#about' },
  ],

  heroStickyLeft: {
    title: 'edu & experience',
    items: [
      {
        heading: 'Digital Marketing Intern',
        sub: '@ RiseUPP (Educorn)',
      },
      {
        heading: 'BCA (Currently 82.2%)',
        sub: '@ GLA University, Mathura',
      },
      {
        heading: 'HTML & CSS Certified',
        sub: '@ Cisco thingQbator',
      },
    ],
  },

  heroCoreStrengths: {
    title: 'my core strengths include:',
    items: [
      'frontend web development',
      'digital marketing & SEO',
      'canva & visual brand assets',
      'public speaking & leadership',
    ],
  },

  experience: [
    {
      id: 'riseupp-internship',
      role: 'Digital Marketing Intern',
      company: 'RiseUPP (Educorn Learning Pvt. Ltd)',
      period: 'Internship',
      category: 'Digital Marketing • Visual Design',
      summary:
        'Collaborated across design and marketing teams to craft brand-aligned social graphics, website visuals, and creative concepts across digital channels.',
      highlights: [
        'Collaborated with cross-functional teams to understand design and marketing.',
        'Assisted the design team in developing visual assets for digital platforms.',
        'Created social media graphics aligned with brand guidelines.',
        'Supported the development of marketing materials and website visuals.',
        'Contributed creative concepts to enhance brand presence across digital channels.',
      ],
    },
  ],

  // Mapped onto the 4 taped pastel cards in the Selected Work section
  highlights: [
    {
      id: 'riseupp',
      tabLabel: 'RiseUPP Intern',
      year: 'Internship',
      tag: 'Marketing • Brand Visuals',
      title: 'RiseUPP',
      subtitle: 'Digital Marketing Intern at Educorn Learning Pvt. Ltd',
      cardBg: '#C4E5FF',
      rotate: '-2deg',
      visualType: 'riseupp',
      overviewTitle: 'RiseUPP: Enhancing Brand Presence Across Digital Channels',
      overviewSubtitle:
        'Hands-on digital marketing internship bridging cross-functional design collaboration, social media graphics, and website visual assets.',
      mockupTitle: 'Brand & Social Campaign Kit',
      mockupBadge: 'Educorn Learning Pvt. Ltd',
      mockupMetrics: [
        { label: 'Focus', value: 'Brand Guidelines' },
        { label: 'Assets', value: 'Social & Web Visuals' },
        { label: 'Workflow', value: 'Cross-Functional' },
      ],
      mockupPreviewLines: [
        'Social media graphics aligned with brand voice',
        'Marketing collaterals & digital platform visuals',
        'Creative concepts for stronger channel presence',
      ],
      steps: [
        {
          step: 'STEP 1',
          subtitle: 'Cross-Functional Alignment',
          heading: 'Bridging Design & Marketing Strategy',
          body: 'Collaborated closely with cross-functional teams at RiseUPP (Educorn Learning Pvt. Ltd) to understand design goals and marketing objectives before producing campaign assets.',
        },
        {
          step: 'STEP 2',
          subtitle: 'Visual Asset Creation',
          heading: 'Brand-Consistent Graphics & Website Visuals',
          body: 'Assisted the design team in developing visual assets for digital platforms, creating social media graphics aligned with brand guidelines and supporting website visual development.',
        },
        {
          step: 'STEP 3',
          subtitle: 'Creative Contribution',
          heading: 'Elevating Digital Brand Presence',
          body: 'Contributed fresh creative concepts and marketing materials to strengthen brand voice, consistency, and engagement across digital channels.',
        },
      ],
    },
    {
      id: 'frontend-cisco',
      tabLabel: 'Web & Cisco',
      year: 'Frontend',
      tag: 'HTML • CSS • JS • Java • Python',
      title: 'Web & Coding',
      subtitle: 'Frontend foundations, Cisco thingQbator & Java Iterators',
      cardBg: '#FFC8E2',
      rotate: '1.5deg',
      visualType: 'web',
      overviewTitle: 'Web Technologies: Responsive Frontend & Programming Foundations',
      overviewSubtitle:
        'Combining HTML, CSS, and JavaScript with Java, Python, and NASSCOM Foundation’s Cisco thingQbator certification.',
      mockupTitle: 'Frontend & Code Foundations',
      mockupBadge: 'Cisco thingQbator • NASSCOM',
      mockupMetrics: [
        { label: 'Frontend', value: 'HTML, CSS, JS' },
        { label: 'Languages', value: 'Java & Python' },
        { label: 'Contest', value: 'Java Iterators' },
      ],
      mockupPreviewLines: [
        'Cisco thingQbator HTML & CSS certification',
        'Java Iterators Coding Competition (BCA-O-CRATES)',
        'Clean structure & interactive web fundamentals',
      ],
      steps: [
        {
          step: 'STEP 1',
          subtitle: 'Certified Frontend Core',
          heading: 'HTML & CSS via Cisco thingQbator',
          body: 'Completed the HTML & CSS course certification as part of the Cisco thingQbator program by NASSCOM Foundation, building structured, semantic, and responsive web layouts.',
        },
        {
          step: 'STEP 2',
          subtitle: 'Interactive Scripting & Logic',
          heading: 'JavaScript, Java & Python',
          body: 'Built a technical base across JavaScript for interactive frontend behaviors alongside Java and Python for algorithmic problem solving.',
        },
        {
          step: 'STEP 3',
          subtitle: 'Competitive Coding',
          heading: 'Java Iterators Coding Competition',
          body: 'Earned participation certification in the JAVA ITERATORS Coding Competition organized by BCA-O-CRATES, applying core programming logic under timed constraints.',
        },
      ],
    },
    {
      id: 'hackspace-ai',
      tabLabel: 'AI & Hackathons',
      year: 'AI & Events',
      tag: 'Generative AI • Hackathon',
      title: 'Hackspace & AI',
      subtitle: 'GLA Hackspace Hackathon & Prompt Engineering certification',
      cardBg: '#FFD4A3',
      rotate: '-1.2deg',
      visualType: 'ai',
      overviewTitle: 'AI & Hackathons: Prompt Engineering & Rapid Collaboration',
      overviewSubtitle:
        'Exploring Generative AI workflows alongside campus hackathons, team problem solving, and technical quiz competitions.',
      mockupTitle: 'Generative AI & Campus Innovation',
      mockupBadge: 'LinkedIn Learning • GLA',
      mockupMetrics: [
        { label: 'AI Cert', value: 'Prompt Engineering' },
        { label: 'Hackathon', value: 'Hackspace @ GLA' },
        { label: 'Tools', value: 'Excel & AI Suite' },
      ],
      mockupPreviewLines: [
        'Intro to Prompt Engineering for Generative AI',
        'Hackspace Hackathon at GLA University',
        'BCA-O-CRATES Quiz & Udemy Excel Certification',
      ],
      steps: [
        {
          step: 'STEP 1',
          subtitle: 'Generative AI Workflows',
          heading: 'Prompt Engineering Certification',
          body: 'Completed Introduction to Prompt Engineering for Generative AI by LinkedIn Learning, applying structured prompting across AI tools for ideation, research, and content workflows.',
        },
        {
          step: 'STEP 2',
          subtitle: 'Team Ideation Under Pressure',
          heading: 'Hackspace Hackathon at GLA University',
          body: 'Participated in the Hackspace Hackathon organized at GLA University, practicing rapid team collaboration, adaptability, and solution pitching.',
        },
        {
          step: 'STEP 3',
          subtitle: 'Analytical & Quiz Foundations',
          heading: 'Excel Certification & Tech Quizzes',
          body: 'Earned Excel Completion Certification by Udemy and participated in the Quiz Competition organized by BCA-O-CRATES to sharpen analytical and technical breadth.',
        },
      ],
    },
    {
      id: 'brand-speaking',
      tabLabel: 'Content & SEO',
      year: 'Growth & Voice',
      tag: 'SEO • Canva • Public Speaking',
      title: 'Brand & Voice',
      subtitle: 'SEO, social campaigns, Canva visuals & audience engagement',
      cardBg: '#D7F28B',
      rotate: '2deg',
      visualType: 'marketing',
      overviewTitle: 'Brand Voice & Content: SEO, Canva & Public Speaking',
      overviewSubtitle:
        'Pairing digital marketing fundamentals with active public speaking growth for hosting, content creation, and audience engagement.',
      mockupTitle: 'Content, SEO & Audience Engagement',
      mockupBadge: 'Digital Growth Toolkit',
      mockupMetrics: [
        { label: 'Search', value: 'SEO & Keywords' },
        { label: 'Channels', value: 'Social & Email' },
        { label: 'Voice', value: 'Public Speaking' },
      ],
      mockupPreviewLines: [
        'SEO, Keyword Research & Email Marketing',
        'Canva graphic design & MS Office workflows',
        'Public speaking for hosting & audience engagement',
      ],
      steps: [
        {
          step: 'STEP 1',
          subtitle: 'Discoverability & Reach',
          heading: 'SEO, Keyword Research & Email Marketing',
          body: 'Grounded in core digital marketing fundamentals including SEO, keyword research, social media marketing, email marketing, and structured content creation.',
        },
        {
          step: 'STEP 2',
          subtitle: 'Visual Communication',
          heading: 'Canva Design & Productivity Tools',
          body: 'Hands-on familiarity with Canva for graphic designs alongside MS Excel / MS Office and modern AI tools to produce clean visual and written deliverables.',
        },
        {
          step: 'STEP 3',
          subtitle: 'Audience Connection',
          heading: 'Public Speaking & Presentation Skills',
          body: 'Actively developing public speaking skills for hosting, content creation, and audience engagement—maintaining a clear brand voice and professionalism.',
        },
      ],
    },
  ],

  skills: {
    technical: [
      {
        category: 'Programming Languages',
        items: ['Java', 'Python'],
        accent: '#DFC5FE',
      },
      {
        category: 'Frontend Technologies',
        items: ['HTML', 'CSS', 'JavaScript'],
        accent: '#C4E5FF',
      },
      {
        category: 'Digital Marketing Fundamentals',
        items: [
          'SEO',
          'Keyword Research',
          'Social Media Marketing',
          'Email Marketing',
          'Content Creation',
        ],
        accent: '#FCE073',
      },
      {
        category: 'Design & Productivity Tools',
        items: ['Canva (Graphic Design)', 'MS Excel', 'MS Office', 'AI Tools'],
        accent: '#C4F4C7',
      },
    ],
    professional: [
      {
        name: 'Communication Skills',
        note: 'Clear written & verbal articulation across teams and audiences',
      },
      {
        name: 'Presentation & Public Speaking',
        note: 'Learning hosting, content creation & audience engagement',
      },
      {
        name: 'Adaptable',
        note: 'Quick to pick up new platforms, tools, and creative briefs',
      },
      {
        name: 'Team Collaboration & Leadership Potential',
        note: 'Cross-functional teamwork across design, marketing & hackathons',
      },
    ],
  },

  certifications: [
    {
      title: 'HTML & CSS Course Completion',
      issuer: 'Cisco thingQbator Program — NASSCOM Foundation',
      type: 'Certification',
      color: '#C4E5FF',
    },
    {
      title: 'Introduction to Prompt Engineering for Generative AI',
      issuer: 'LinkedIn Learning',
      type: 'Certification',
      color: '#DFC5FE',
    },
    {
      title: 'Excel Completion Certification',
      issuer: 'Udemy',
      type: 'Certification',
      color: '#C4F4C7',
    },
    {
      title: 'JAVA ITERATORS — Coding Competition',
      issuer: 'Organized by BCA-O-CRATES',
      type: 'Participation Certificate',
      color: '#FCE073',
    },
    {
      title: 'Hackspace Hackathon',
      issuer: 'Organized at GLA University',
      type: 'Hackathon',
      color: '#FFD4A3',
    },
    {
      title: 'Quiz Competition',
      issuer: 'Organized by BCA-O-CRATES',
      type: 'Co-Curricular',
      color: '#FFC8E2',
    },
  ],

  education: [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'GLA University, Mathura',
      score: 'Currently 82.2%',
      period: 'May 2023 – 2026',
      current: true,
    },
    {
      degree: 'Intermediate',
      institution: 'Parvati Radhakishen Fomra School, Mathura',
      score: '82.2%',
      period: 'Mar 2020',
      current: false,
    },
    {
      degree: 'Higher Secondary',
      institution: 'Parvati Radhakishen Fomra School, Mathura',
      score: '85%',
      period: 'Mar 2018',
      current: false,
    },
  ],
};
