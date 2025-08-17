export const projects = [
  {
    id: 1,
    slug: "project-one",
    title: "Project One",
    description: "A brief description of your first project showcasing your design skills.",
    image: "/images/project-1.jpg",
    category: "Web Design",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    year: "2024",
    link: "https://example.com",
    github: "https://github.com/bolsonidesign/project-one",
    details: {
      challenge: "Describe the main challenge or problem this project solved.",
      solution: "Explain your approach and solution to the challenge.",
      outcome: "Share the results and impact of your work.",
      gallery: [
        "/images/project-1-1.jpg",
        "/images/project-1-2.jpg",
        "/images/project-1-3.jpg"
      ]
    }
  },
  {
    id: 2,
    slug: "project-two",
    title: "Project Two",
    description: "A brief description of your second project highlighting different skills.",
    image: "/images/project-2.jpg",
    category: "UI/UX Design",
    technologies: ["Figma", "Adobe XD", "Prototyping"],
    year: "2024",
    link: "https://example.com",
    github: "https://github.com/bolsonidesign/project-two",
    details: {
      challenge: "Describe the main challenge or problem this project solved.",
      solution: "Explain your approach and solution to the challenge.",
      outcome: "Share the results and impact of your work.",
      gallery: [
        "/images/project-2-1.jpg",
        "/images/project-2-2.jpg",
        "/images/project-2-3.jpg"
      ]
    }
  },
  {
    id: 3,
    slug: "project-three",
    title: "Project Three",
    description: "A brief description of your third project demonstrating your versatility.",
    image: "/images/project-3.jpg",
    category: "Brand Identity",
    technologies: ["Illustrator", "Photoshop", "InDesign"],
    year: "2023",
    link: "https://example.com",
    github: "https://github.com/bolsonidesign/project-three",
    details: {
      challenge: "Describe the main challenge or problem this project solved.",
      solution: "Explain your approach and solution to the challenge.",
      outcome: "Share the results and impact of your work.",
      gallery: [
        "/images/project-3-1.jpg",
        "/images/project-3-2.jpg",
        "/images/project-3-3.jpg"
      ]
    }
  }
];

export const getProjectBySlug = (slug) => {
  return projects.find(project => project.slug === slug);
};