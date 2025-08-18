export const projects = [
  {
    id: 1,
    slug: "subscription-storefront",
    title: "Subscription Storefront",
    description: "Customer-facing subscription management platform designed to provide a seamless experience for users to manage their subscriptions.",
    image: "/images/subscription-storefront.jpg",
    category: "Product Design",
    technologies: ["Figma", "User Research", "Prototyping", "Design Systems"],
    year: "2022",
    link: "https://peruse.com",
    github: null,
    details: {
      challenge: "Design a user-friendly customer-facing storefront that allows users to easily browse, select, and manage their subscription plans while maintaining trust and clarity.",
      solution: "Created an intuitive interface with clear pricing information, easy plan comparison, and streamlined checkout flow. Focused on transparency and user confidence throughout the subscription journey.",
      outcome: "Delivered a modern, accessible storefront that improved customer conversion rates and reduced support inquiries related to subscription management.",
      gallery: [
        "/images/subscription-storefront-1.jpg",
        "/images/subscription-storefront-2.jpg",
        "/images/subscription-storefront-3.jpg"
      ]
    }
  },
  {
    id: 2,
    slug: "subscription-plans-backoffice",
    title: "Subscription Plans",
    description: "Back office interface for managing subscription plans, pricing, and customer data with complex administrative functionality.",
    image: "/images/subscription-plans.jpg",
    category: "Product Design",
    technologies: ["Figma", "Information Architecture", "Data Visualization", "Admin Interfaces"],
    year: "2022",
    link: "https://peruse.com",
    github: null,
    details: {
      challenge: "Design a comprehensive back office system that handles complex subscription management while keeping the interface clean and efficient for administrators.",
      solution: "Developed a hierarchical information architecture with clear data organization, efficient workflows, and powerful search and filtering capabilities. Prioritized data visibility and quick actions for common tasks.",
      outcome: "Created an efficient administrative tool that reduced time spent on subscription management tasks and improved operational efficiency for the support team.",
      gallery: [
        "/images/subscription-plans-1.jpg",
        "/images/subscription-plans-2.jpg",
        "/images/subscription-plans-3.jpg"
      ]
    }
  },
  {
    id: 3,
    slug: "kamion-onboarding",
    title: "Kamion Onboarding",
    description: "User onboarding experience designed to guide new users through the platform setup and introduce key features effectively.",
    image: "/images/kamion-onboarding.jpg",
    category: "UX Design",
    technologies: ["Figma", "User Journey Mapping", "Onboarding Design", "User Testing"],
    year: "2021",
    link: null,
    github: null,
    details: {
      challenge: "Create an engaging onboarding flow that effectively introduces users to a complex platform while maintaining engagement and reducing drop-off rates.",
      solution: "Designed a progressive disclosure onboarding experience with interactive elements, clear value propositions at each step, and optional deep-dive sections for advanced users.",
      outcome: "Significantly improved user activation rates and reduced time-to-first-value for new platform users.",
      gallery: [
        "/images/kamion-onboarding-1.jpg",
        "/images/kamion-onboarding-2.jpg",
        "/images/kamion-onboarding-3.jpg"
      ]
    }
  }
];

export const getProjectBySlug = (slug) => {
  return projects.find(project => project.slug === slug);
};