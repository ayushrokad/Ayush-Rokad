export interface NavItem {
  label: string;
  href: string;
  download?: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  description: string;
  logoSrc?: string;
}

export interface ProjectEntry {
  number: string;
  title: string;
  company: string;
  category: string;
  period: string;
  description: string;
  contribution: string;
  status?: string;
}

export interface ToolItem {
  name: string;
  iconSrc: string;
  iconWidth: number;
  iconHeight: number;
  darkBacking?: boolean;
}

export interface ToolCategory {
  category: string;
  items: ToolItem[];
}

export interface FooterLink {
  label: string;
  href: string;
  isExternal?: boolean;
  download?: string;
}

export const portfolioData = {
  meta: {
    title: 'Ayush Rokad — UI/UX & Product Designer',
    description:
      'UI/UX and Product Designer with 3+ years of experience designing mobile and web products. Based in Surat, India and open to remote opportunities.',
    author: 'Ayush Rokad',
    role: 'UI/UX & Product Designer',
    siteUrl: 'https://ayush-rokad.vercel.app',
    canonicalUrl: 'https://ayush-rokad.vercel.app/',
  },
  links: {
    email: 'ayushrokad@gmail.com',
    github: 'https://github.com/ayushrokad',
    linkedin: 'https://www.linkedin.com/in/ayushrokad/',
    resume: '/Ayush_Rokad_Resume.pdf',
    resumeFileName: 'Ayush_Rokad_Resume.pdf',
  },
  navigation: {
    brand: 'AYUSH ROKAD',
    items: [
      { label: 'Overview', href: '#overview' },
      { label: 'Experience', href: '#experience' },
      { label: 'Projects', href: '#projects' },
      { label: 'Tools', href: '#tools' },
      { label: 'Contact', href: '#contact' },
      {
        label: 'Download Resume',
        href: '/Ayush_Rokad_Resume.pdf',
        download: 'Ayush_Rokad_Resume.pdf',
      },
    ] as NavItem[],
  },
  intro: {
    heading: "Hi, I'm Ayush 👋",
    paragraphs: [
      "I'm a UI/UX & Product Designer with 3+ years of experience designing mobile and web products. I work across user flows, interface systems and prototypes, helping turn business requirements into clear, usable experiences.",
      'Most recently, I worked at Letmegrab on seller and customer experiences for a local-commerce platform. Before that, I designed 150+ mobile applications at Code Infosys across utility, tutorial, guide and lightweight game categories.',
      'Based in Surat, Gujarat, India. Open to full-time and part-time opportunities, including remote work worldwide.',
    ],
  },
  experience: {
    title: 'Experience',
    entries: [
      {
        company: 'Letmegrab E-Commerce Platform Pvt. Ltd.',
        role: 'UI/UX Designer',
        period: 'December 2024 – October 2026',
        description:
          'Worked across seller and customer products for a local-commerce platform, collaborating with the founder and development team.',
        logoSrc: '/companies/letmegrab.png',
      },
      {
        company: 'Code Infosys',
        role: 'UI/UX Designer',
        period: 'July 2023 – October 2024',
        description:
          'Designed mobile interfaces across utility, tutorial, guide and lightweight game applications.',
        logoSrc: '/companies/code-infosys.png',
      },
    ] as ExperienceEntry[],
  },
  projects: {
    title: 'Selected Product Experience',
    intro:
      "Product experiences I've contributed to across local commerce and mobile applications.",
    entries: [
      {
        number: '01',
        title: 'Local Commerce Seller App',
        company: 'Letmegrab',
        category: 'Mobile Product Design',
        period: '2024–2026',
        description:
          'A mobile platform helping local merchants manage products, inventory, orders, verification and store information.',
        contribution:
          'Redesigned existing modules and designed new UX flows across product catalog, inventory, orders, verification and store management. Also designed Store Highlights and an Alerts experience.',
        status: 'Testing / pre-launch when my work concluded.',
      },
      {
        number: '02',
        title: 'Local Commerce Customer App',
        company: 'Letmegrab',
        category: 'Mobile Product Design',
        period: '2024–2026',
        description:
          'A shopping experience helping customers discover nearby local stores and order from multiple merchants.',
        contribution:
          'Designed store discovery, customer journeys, multi-store checkout and order experiences, including in-store pickup and doorstep delivery options.',
        status: 'Testing / pre-launch when my work concluded.',
      },
      {
        number: '03',
        title: '150+ Mobile Applications',
        company: 'Code Infosys',
        category: 'Mobile UI/UX Design',
        period: '2023–2024',
        description:
          'Designed more than 150 utility, tutorial, guide and lightweight game application interfaces.',
        contribution:
          'Worked on high-fidelity interfaces, reusable UI patterns, prototypes and basic interaction design.',
      },
    ] as ProjectEntry[],
  },
  capabilities: {
    title: 'What I work on',
    items: [
      'Product & UX Design',
      'User Flows & Information Architecture',
      'Mobile & Web Interface Design',
      'Design Systems & Figma Components',
      'Interactive Prototyping',
      'Motion & Micro-interactions',
      'Developer Handoff & Collaboration',
    ],
  },
  tools: {
    title: 'Tools I use.',
    categories: [
      {
        category: 'Product Design',
        items: [
          { name: 'Figma', iconSrc: '/tools/figma.svg', iconWidth: 12, iconHeight: 18 },
          { name: 'Adobe XD', iconSrc: '/tools/adobe-xd.svg', iconWidth: 18, iconHeight: 18 },
        ],
      },
      {
        category: 'Visual Production',
        items: [
          { name: 'Photoshop', iconSrc: '/tools/photoshop.svg', iconWidth: 18, iconHeight: 18 },
          { name: 'Illustrator', iconSrc: '/tools/illustrator.svg', iconWidth: 18, iconHeight: 18 },
          { name: 'Premiere Pro', iconSrc: '/tools/premiere-pro.svg', iconWidth: 18, iconHeight: 18 },
        ],
      },
      {
        category: 'Motion',
        items: [
          {
            name: 'Rive',
            iconSrc: '/tools/rive.svg',
            iconWidth: 12,
            iconHeight: 12,
            darkBacking: true,
          },
          { name: 'LottieFiles', iconSrc: '/tools/lottiefiles.svg', iconWidth: 18, iconHeight: 18 },
        ],
      },
      {
        category: 'AI-assisted Workflow',
        items: [
          { name: 'ChatGPT', iconSrc: '/tools/chatgpt.svg', iconWidth: 18, iconHeight: 18 },
          { name: 'Claude', iconSrc: '/tools/claude.svg', iconWidth: 18, iconHeight: 18 },
          {
            name: 'Gemini Antigravity IDE',
            iconSrc: '/tools/antigravity-icon__full-color.svg',
            iconWidth: 18,
            iconHeight: 18,
          },
          { name: 'Codex', iconSrc: '/tools/codex.png', iconWidth: 18, iconHeight: 18 },
        ],
      },
    ] as ToolCategory[],
  },
  education: {
    title: 'Education',
    degree: 'B.Sc. in Information Technology',
    institution: 'Uka Tarsadia University.',
  },
  contact: {
    title: 'Contact',
    supportingText:
      'For product design opportunities, freelance enquiries or collaboration, feel free to email me.',
  },
  footer: {
    location: 'Surat, Gujarat, India',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/ayushrokad/',
        isExternal: true,
      },
      {
        label: 'GitHub',
        href: 'https://github.com/ayushrokad',
        isExternal: true,
      },
      {
        label: 'Download Resume',
        href: '/Ayush_Rokad_Resume.pdf',
        download: 'Ayush_Rokad_Resume.pdf',
      },
      {
        label: 'Back to top',
        href: '#overview',
      },
    ] as FooterLink[],
  },
};
