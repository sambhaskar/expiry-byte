export type ServiceSection = {
  id?: string
  eyebrow: string
  title: string
  text?: string
  items?: string[]
  numbered?: boolean
  cta?: { label: string; to: string }
}

export type ServiceDetail = {
  slug: string
  seoTitle: string
  seoDescription: string
  eyebrow: string
  title: string
  intro: string
  heroCta: string
  visual: "browser" | "scroll" | "app" | "chat" | "booking"
  sections: ServiceSection[]
  marquee?: string
  closing: { eyebrow?: string; title: string; text: string; cta: string }
}

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "website-development",
    seoTitle: "Website Development | Experibyte",
    seoDescription: "Custom, responsive website development for startups and growing businesses. Build a clear, fast and effective online presence.",
    eyebrow: "WEBSITE DEVELOPMENT",
    title: "Your business deserves more than an online brochure.",
    intro: "We create custom websites that communicate clearly, load efficiently and help people take the next step. Every website is designed for your content, audience and goals—not just for a desktop mockup.",
    heroCta: "Start Your Website Project",
    visual: "browser",
    sections: [
      {
        id: "what-we-build",
        eyebrow: "DIGITAL FOUNDATIONS",
        title: "The right website for the way you work.",
        text: "Whether you are introducing a new business or refreshing an established brand, we plan an experience around the information your customers need and the actions you want them to take.",
        items: [
          "Business websites — Introduce your company, services and credibility.",
          "Landing pages — Focus attention on one campaign, product or action.",
          "Corporate websites — Organise complex services, teams and information.",
          "Content-driven websites — Publish articles, resources and updates.",
          "Design-to-code development — Bring approved Figma, XD or PSD layouts to life.",
        ],
      },
      {
        id: "capabilities",
        eyebrow: "MADE TO WORK",
        title: "Thoughtful details. Reliable fundamentals.",
        text: "A strong website should feel polished on every device and remain straightforward to operate after launch.",
        items: [
          "Responsive layouts for mobile, tablet and desktop.",
          "Purposeful interactions and animation.",
          "Content architecture and clear navigation.",
          "Basic on-page SEO and semantic page structure.",
          "Contact forms and integration options based on scope.",
          "CMS or content dashboard when included in the proposal.",
        ],
      },
      {
        id: "our-method",
        eyebrow: "FROM BRIEF TO BROWSER",
        title: "A clear process from first idea to live website.",
        text: "We begin with your business goals, map the pages and user journeys, design the visual experience, develop the approved direction and test before launch. Scope, revisions and deliverables are defined in writing.",
        cta: { label: "View Our Process", to: "/process" },
      },
    ],
    closing: {
      title: "Let’s build a website that works for your business.",
      text: "Send us a short description of your business, the pages you need and any references you like. We will help shape a practical scope and quote.",
      cta: "Request a Website Quote",
    },
  },
  {
    slug: "animated-websites",
    seoTitle: "Animated & Scroll Websites | Experibyte",
    seoDescription: "Interactive, scroll-driven websites and digital storytelling experiences designed for visual impact, usability and performance.",
    eyebrow: "INTERACTIVE EXPERIENCES",
    title: "Don’t just show your story. Let people experience it.",
    intro: "We create animated websites where scrolling, motion and interaction work together to reveal your content with clarity and impact. Every movement serves the story, the user journey or the product—not motion for its own sake.",
    heroCta: "Build an Interactive Experience",
    visual: "scroll",
    sections: [
      {
        eyebrow: "STORYTELLING IN MOTION",
        title: "Web experiences that unfold with every interaction.",
        text: "Some products need more than a traditional page layout. Through pacing, layered transitions, animation and immersive visual sequences, we give complex ideas a more engaging digital form.",
        items: [
          "Scroll-driven brand storytelling.",
          "Interactive product and feature presentations.",
          "Animated landing pages and launch experiences.",
          "Motion-rich portfolio and campaign websites.",
          "Responsive transitions, micro-interactions and dynamic sections.",
        ],
      },
      {
        id: "principles",
        eyebrow: "VISUAL IMPACT WITH PURPOSE",
        title: "Cinematic doesn’t have to mean complicated.",
        text: "We design motion to guide attention, explain ideas and make interaction feel natural. Performance and usability remain part of the creative process, including appropriate mobile adaptations and reduced-motion preferences.",
        items: [
          "A narrative planned before animation begins.",
          "Transitions tied to content and interaction.",
          "Performance-aware assets and animation techniques.",
          "Mobile and accessibility considerations.",
        ],
      },
      {
        id: "concept-to-build",
        eyebrow: "OUR APPROACH",
        title: "Every experience starts with a sequence.",
        text: "We structure the story into key scenes, design the visual system, prototype the motion, develop the interactions and test across screen sizes. Complex 3D, video or bespoke assets are scoped separately when required.",
        cta: { label: "See How We Work", to: "/process" },
      },
    ],
    marquee: "MAKE THE EXPERIENCE MEMORABLE",
    closing: {
      title: "Have a product or story worth exploring?",
      text: "Let’s translate it into a digital experience that feels distinctive and remains easy to use.",
      cta: "Discuss an Animated Website",
    },
  },
  {
    slug: "web-applications",
    seoTitle: "Custom Web Applications | Experibyte",
    seoDescription: "Custom web applications, portals, dashboards and workflows designed around your business and users.",
    eyebrow: "CUSTOM WEB APPLICATIONS",
    title: "Software built around the way your business works.",
    intro: "Your processes are unique. Your software can be too. We plan and develop web applications that bring users, information and tasks together in one accessible, thoughtfully designed platform.",
    heroCta: "Discuss Your Application",
    visual: "app",
    sections: [
      {
        id: "applications",
        eyebrow: "PRODUCTS & PLATFORMS",
        title: "From essential tools to connected business systems.",
        text: "We develop applications for customers, administrators and internal teams, defining the right level of complexity around a clear use case.",
        items: [
          "Customer and partner portals.",
          "Booking and scheduling platforms.",
          "Admin dashboards and reporting interfaces.",
          "Membership and subscription applications.",
          "Course platforms and learning portals.",
          "Workflow and operations tools.",
          "Startup MVPs for validating a product concept.",
        ],
      },
      {
        id: "capabilities",
        eyebrow: "ENGINEERING FOR REAL USE",
        title: "Functionality that goes beyond the interface.",
        text: "Depending on the approved requirements, a custom application may include account management, role-based permissions, databases, dashboards, integrations and cloud deployment.",
        numbered: true,
        items: [
          "Structured user journeys and interface design.",
          "User authentication and access levels.",
          "Database-backed functionality.",
          "APIs and third-party integrations where feasible.",
          "Payment and subscription integration where required.",
          "Testing, deployment and agreed post-launch support.",
        ],
      },
      {
        id: "product-thinking",
        eyebrow: "START WITH THE ESSENTIALS",
        title: "Build what matters first. Expand with confidence.",
        text: "A well-defined first version helps you validate the idea before investing in every possible feature. We work with you to prioritise key journeys, agree deliverables and plan later enhancements.",
        cta: { label: "Plan Your MVP", to: "/contact" },
      },
    ],
    closing: {
      eyebrow: "FROM IDEA TO WORKING PRODUCT",
      title: "Let’s turn your workflow into a web application.",
      text: "Tell us who will use the product, what they need to accomplish and which systems must connect. We can help translate the requirements into a clear technical scope.",
      cta: "Request a Web App Quote",
    },
  },
  {
    slug: "ai-integration",
    seoTitle: "AI Integration & Automation | Experibyte",
    seoDescription: "Explore practical AI integration and business automation for customer support, information access and repetitive tasks.",
    eyebrow: "AI & AUTOMATION",
    title: "Put intelligent tools to work where they actually help.",
    intro: "AI is most useful when it solves a clear problem. We integrate assistants and automated workflows into websites and applications to reduce repetitive tasks, improve access to information and support better customer experiences.",
    heroCta: "Explore an AI Use Case",
    visual: "chat",
    sections: [
      {
        id: "what-we-build",
        eyebrow: "PRACTICAL APPLICATIONS",
        title: "Useful AI, connected to your workflows.",
        text: "We evaluate the task before proposing the technology. The aim is to build a workflow that serves customers or employees while keeping clear boundaries, approvals and human oversight.",
        items: [
          "Website assistants for frequently asked questions.",
          "Lead qualification and enquiry routing.",
          "Document or knowledge-base search experiences.",
          "Assisted content or data workflows with review steps.",
          "Workflow automation between approved systems.",
          "AI-enabled features within custom web applications.",
        ],
      },
      {
        id: "implementation",
        eyebrow: "INTEGRATED, NOT ADDED FOR SHOW",
        title: "Designed for your real business environment.",
        text: "We review existing tools, define what information an AI feature may access, identify necessary permissions and design fallback paths when automated answers are uncertain.",
        numbered: true,
        items: [
          "Discovery of current tasks and systems.",
          "Use-case definition and prototype planning.",
          "API or platform integrations subject to access and feasibility.",
          "Human review and error-handling for sensitive tasks.",
          "Testing, monitoring and iterative refinement.",
        ],
      },
      {
        id: "responsible-use",
        eyebrow: "TRUST MATTERS",
        title: "Automation with the right safeguards.",
        text: "AI-generated responses can be inaccurate. Where relevant, we recommend clear disclosures, access controls, escalation to human support and review of privacy and data-handling requirements before launch.",
      },
    ],
    closing: {
      title: "What is taking your team too much time?",
      text: "Describe the repetitive task, customer question or disconnected process. We can explore whether automation is appropriate and what an initial implementation could include.",
      cta: "Discuss AI Integration",
    },
  },
  {
    slug: "ui-ux-design",
    seoTitle: "UI/UX Design | Experibyte",
    seoDescription: "UI/UX design for websites, dashboards and web applications—from user flows and wireframes to responsive interfaces.",
    eyebrow: "UI/UX DESIGN",
    title: "Digital experiences that feel as good as they look.",
    intro: "We design websites and web applications around the people using them. By organising information, simplifying tasks and establishing consistent visual patterns, we create interfaces that make the next step feel obvious.",
    heroCta: "Discuss a Design Project",
    visual: "booking",
    sections: [
      {
        id: "what-we-design",
        eyebrow: "FROM STRUCTURE TO SCREEN",
        title: "Clear journeys. Considered interfaces.",
        text: "Our design work covers the full path from the first concept to a developer-ready interface, with the right level of research and prototyping for the project.",
        items: [
          "Website information architecture and wireframes.",
          "Responsive user interfaces for websites.",
          "Dashboards, portals and application interfaces.",
          "User flows and interactive prototypes.",
          "Reusable components and visual design systems.",
          "Design-to-development handoff assets.",
        ],
      },
      {
        id: "approach",
        eyebrow: "CLARITY FIRST",
        title: "Design decisions grounded in real tasks.",
        text: "We examine what users are trying to accomplish, organise information around those goals and iterate on the experience before development. Visual styling matters, but clarity and consistency come first.",
      },
      {
        id: "working-together",
        eyebrow: "REVIEW BEFORE BUILD",
        title: "Know what the experience will look and feel like.",
        text: "We share designs and prototypes for review, consolidate feedback and align on key flows before implementation. The depth of testing, research and revision is agreed within the project scope.",
        cta: { label: "See Our Process", to: "/process" },
      },
    ],
    marquee: "DESIGN THE RIGHT EXPERIENCE",
    closing: {
      title: "Starting from scratch or improving an existing product?",
      text: "Share your idea, current screens or usability challenge. We can help bring structure and direction to the interface.",
      cta: "Start a UI/UX Project",
    },
  },
  {
    // Copy carried over from the live Experibyte site (/services/seo/) so the URL keeps working.
    slug: "seo",
    seoTitle: "SEO & Website Growth | Experibyte",
    seoDescription: "Technical, on-page and local SEO services to strengthen website foundations and support ongoing organic visibility.",
    eyebrow: "SEO & GROWTH",
    title: "Make it easier for the right people to find you.",
    intro: "A polished website matters most when people can discover and use it. We improve the technical and on-page foundations that support search visibility, while helping businesses plan ongoing optimisation.",
    heroCta: "Discuss SEO Services",
    visual: "browser",
    sections: [
      {
        id: "what-we-cover",
        eyebrow: "SEARCH FOUNDATIONS",
        title: "Better structure. Better discoverability.",
        text: "Our SEO work starts with understanding your audience and reviewing the pages they need to find. Depending on the chosen plan, we can address content organisation, technical issues and local search signals.",
        items: [
          "Technical SEO and crawlability review.",
          "Page titles, descriptions and on-page structure.",
          "Internal linking and website hierarchy.",
          "Speed and mobile usability checks.",
          "Local SEO and Google Business Profile guidance.",
          "Measurement and reporting within the agreed plan.",
        ],
      },
      {
        id: "local-seo",
        eyebrow: "HELP CUSTOMERS FIND YOU",
        title: "Be visible when nearby customers are searching.",
        text: "For location-based businesses, we can review location information, relevant service pages and Google Business Profile elements to build a more consistent local presence.",
        cta: { label: "Explore Local SEO", to: "/contact" },
      },
      {
        id: "ongoing-optimisation",
        eyebrow: "IMPROVEMENT OVER TIME",
        title: "SEO is a process, not a one-time switch.",
        text: "Search demand, competitors and your business evolve. Our ongoing plans focus on defined tasks, regular reviews and practical improvements. Exact activities and reporting are agreed before work begins.",
      },
    ],
    marquee: "BE FOUND BY THE RIGHT PEOPLE",
    closing: {
      eyebrow: "MEASURE WHAT MATTERS",
      title: "No shortcuts. No unrealistic guarantees.",
      text: "Search rankings, traffic, leads and revenue depend on many factors beyond any single website change. We do not promise specific rankings or sales; instead, we define transparent deliverables and track the work completed.",
      cta: "Get an SEO Quote",
    },
  },
]
