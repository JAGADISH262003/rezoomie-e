import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';

export const portfolioProjectSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  imageUrl: z.string().url().optional().or(z.literal('')),
  projectUrl: z.string().url().optional().or(z.literal('')),
});

export const portfolioSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Portfolio title is required"),
  slug: z.string().min(1, "URL slug is required"),
  status: z.enum(['Draft', 'Published']),
  tags: z.string().optional(),
  intro: z.object({
    name: z.string().min(1, "Name is required"),
    headline: z.string().min(1, "Headline is required"),
    bio: z.string().optional(),
    profilePictureUrl: z.string().url().optional().or(z.literal('')),
  }),
  about: z.string().optional(),
  projects: z.array(portfolioProjectSchema),
  skills: z.array(z.string()).optional(),
});

export type Portfolio = z.infer<typeof portfolioSchema>;
export type PortfolioProject = z.infer<typeof portfolioProjectSchema>;

export const dummyPortfolio: Portfolio = {
  id: "a1b2c3d4-e5f6-a1b2-c3d4-e5f6a1b2c3d4",
  title: "My Awesome Portfolio",
  slug: "my-awesome-portfolio",
  status: "Published",
  tags: "design, development, web",
  intro: {
    name: "Alex Doe",
    headline: "Creative Full-Stack Developer",
    bio: "Building beautiful and functional web experiences. Passionate about clean code and great design.",
    profilePictureUrl: `https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400`,
  },
  about: "I'm a developer with over 5 years of experience in building scalable web applications. I love solving complex problems and learning new technologies. In my free time, I enjoy hiking and photography.",
  projects: [
    {
      id: '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed',
      title: "Project One",
      description: "A very cool project that solves a real-world problem using cutting-edge tech.",
      imageUrl: `https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800`,
      projectUrl: "https://example.com/project-one",
    },
    {
      id: '2b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bee',
      title: "Project Two",
      description: "Another amazing project that showcases my skills in UI/UX and backend development.",
      imageUrl: `https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800`,
      projectUrl: "https://example.com/project-two",
    },
  ],
  skills: ["React", "Node.js", "TypeScript", "Tailwind CSS", "Figma", "Next.js"],
};

export const dummyPortfolios: Portfolio[] = [
  { ...dummyPortfolio, id: uuidv4(), title: "Design Portfolio 2025", slug: "design-portfolio-2025" },
  {
    ...dummyPortfolio,
    id: uuidv4(),
    title: "Developer Showcase",
    slug: "developer-showcase",
    status: "Draft",
    tags: "Full-Stack, React, Node.js",
    intro: { ...dummyPortfolio.intro, name: "Alex Johnson", headline: "Full-Stack Web Developer" },
  },
  {
    ...dummyPortfolio,
    id: uuidv4(),
    title: "Freelancer Work",
    slug: "freelancer-work",
    status: "Published",
    tags: "Freelance, Web Design, UI/UX",
  },
  {
    ...dummyPortfolio,
    id: uuidv4(),
    title: "Photography Collection",
    slug: "photography-collection",
    status: "Draft",
    tags: "Photography, Art, Creative",
    intro: { ...dummyPortfolio.intro, name: "Maria Garcia", headline: "Creative Photographer" },
    projects: [
        {
          id: '3c9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bff',
          title: "Nature's Beauty",
          description: "A collection of landscape photographs.",
          imageUrl: `https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800`,
          projectUrl: "https://example.com/project-three",
        },
        ...dummyPortfolio.projects
    ]
  },
];
