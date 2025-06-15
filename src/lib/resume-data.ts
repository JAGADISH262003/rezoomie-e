import { z } from 'zod';
import { v4 as uuidv4 } from 'uuid';

export const personalInfoSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  jobTitle: z.string().optional(),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  linkedin: z.string().url('Invalid URL').optional(),
  website: z.string().url('Invalid URL').optional(),
});

export const experienceSchema = z.object({
  id: z.string().uuid(),
  jobTitle: z.string().min(1, 'Job title is required'),
  company: z.string().min(1, 'Company name is required'),
  startDate: z.string(),
  endDate: z.string().optional(),
  description: z.string().optional(),
});

export const educationSchema = z.object({
  id: z.string().uuid(),
  institution: z.string().min(1, 'Institution is required'),
  degree: z.string().min(1, 'Degree is required'),
  startDate: z.string(),
  endDate: z.string().optional(),
});

export const customSectionSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1, 'Section title is required'),
  content: z.string().optional(),
});

export const resumeSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1, 'Resume title is required'),
  tags: z.string().optional(),
  personalInfo: personalInfoSchema,
  summary: z.string().optional(),
  experience: z.array(experienceSchema),
  education: z.array(educationSchema),
  skills: z.string().optional(),
  projects: z.array(z.object({ id: z.string().uuid(), name: z.string(), description: z.string() })),
  certifications: z.array(z.object({ id: z.string().uuid(), name: z.string(), source: z.string() })),
  customSections: z.array(customSectionSchema).optional(),
});

export type Resume = z.infer<typeof resumeSchema>;

export const dummyResume: Resume = {
  id: "5f6e8d6c-5e8a-4f8c-8b4a-4f8c8b4a4f8c",
  title: "My Awesome Resume",
  tags: "Software, Tech, Full-Stack",
  personalInfo: {
    name: "Sarah Doe",
    jobTitle: "Full-Stack Developer",
    email: "sarah.doe@email.com",
    phone: "123-456-7890",
    linkedin: "https://linkedin.com/in/sarahdoe",
    website: "https://sarahdoe.dev",
  },
  summary: "A passionate full-stack developer with experience in building web applications with React, Node.js, and TypeScript. I love creating beautiful and functional user interfaces.",
  experience: [
    { id: 'd24f3e69-0b1a-4b9e-8b1a-0b1a4b9e8b1a', jobTitle: 'Software Engineer', company: 'Tech Corp', startDate: '2022', endDate: 'Present', description: 'Developed and maintained web applications.' },
    { id: 'a1b2c3d4-e5f6-a1b2-c3d4-e5f6a1b2c3d4', jobTitle: 'Frontend Developer', company: 'Innovate LLC', startDate: '2020', endDate: '2022', description: 'Built responsive user interfaces.' },
  ],
  education: [
    { id: 'b2c3d4e5-f6a1-b2c3-d4e5-f6a1b2c3d4e5', institution: 'University of Technology', degree: 'B.Sc. in Computer Science', startDate: '2016', endDate: '2020' },
  ],
  skills: 'React, TypeScript, Node.js, Tailwind CSS, Figma',
  projects: [{ id: 'c3d4e5f6-a1b2-c3d4-e5f6-a1b2c3d4e5f6', name: 'Portfolio Website', description: 'My personal portfolio.' }],
  certifications: [{ id: 'd4e5f6a1-b2c3-d4e5-f6a1-b2c3d4e5f6a1', name: 'React Advanced', source: 'Certification Body' }],
  customSections: [],
};

export const dummyResumes: Resume[] = [
  { ...dummyResume, id: uuidv4(), title: "Software Engineer Resume" },
  {
    ...dummyResume,
    id: uuidv4(),
    title: "Creative Director Portfolio",
    tags: "Design, UI/UX, Leadership",
    personalInfo: { ...dummyResume.personalInfo, name: "Alex Johnson", email: "alex.j@email.com" },
    summary: "A creative UI/UX designer with a passion for building intuitive and beautiful user experiences, with over 10 years of experience leading design teams."
  },
  {
    ...dummyResume,
    id: uuidv4(),
    title: "Resume for FinTech Startup",
    tags: "Startup, Full-Stack, FinTech",
  },
  {
    ...dummyResume,
    id: uuidv4(),
    title: "Junior Frontend Dev Application",
    tags: "Junior, Frontend, React",
    personalInfo: { ...dummyResume.personalInfo, name: "Maria Garcia", email: "maria.g@email.com" },
    summary: "Eager junior developer looking for a challenging role in frontend development with a focus on React."
  },
];
