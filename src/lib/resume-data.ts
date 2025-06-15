
import { z } from 'zod';

export const personalInfoSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  linkedin: z.string().url('Invalid URL').optional(),
  website: z.string().url('Invalid URL').optional(),
});

export const experienceSchema = z.object({
  id: z.string().cuid(),
  title: z.string().min(1, 'Job title is required'),
  company: z.string().min(1, 'Company name is required'),
  startDate: z.string(),
  endDate: z.string().optional(),
  description: z.string().optional(),
});

export const educationSchema = z.object({
  id: z.string().cuid(),
  institution: z.string().min(1, 'Institution is required'),
  degree: z.string().min(1, 'Degree is required'),
  startDate: z.string(),
  endDate: z.string().optional(),
});

export const resumeSchema = z.object({
  title: z.string().min(1, 'Resume title is required'),
  tags: z.string().optional(),
  personalInfo: personalInfoSchema,
  summary: z.string().optional(),
  experience: z.array(experienceSchema),
  education: z.array(educationSchema),
  skills: z.array(z.string()),
  projects: z.array(z.object({ id: z.string().cuid(), name: z.string(), description: z.string() })),
  certifications: z.array(z.object({ id: z.string().cuid(), name: z.string(), source: z.string() })),
});

export type Resume = z.infer<typeof resumeSchema>;

export const dummyResume: Resume = {
  title: "My Awesome Resume",
  tags: "Software, Tech, Full-Stack",
  personalInfo: {
    name: "Sarah Doe",
    email: "sarah.doe@email.com",
    phone: "123-456-7890",
    linkedin: "https://linkedin.com/in/sarahdoe",
    website: "https://sarahdoe.dev",
  },
  summary: "A passionate full-stack developer with experience in building web applications with React, Node.js, and TypeScript. I love creating beautiful and functional user interfaces.",
  experience: [
    { id: 'cuid1', title: 'Software Engineer', company: 'Tech Corp', startDate: '2022', endDate: 'Present', description: 'Developed and maintained web applications.' },
    { id: 'cuid2', title: 'Frontend Developer', company: 'Innovate LLC', startDate: '2020', endDate: '2022', description: 'Built responsive user interfaces.' },
  ],
  education: [
    { id: 'cuid3', institution: 'University of Technology', degree: 'B.Sc. in Computer Science', startDate: '2016', endDate: '2020' },
  ],
  skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Figma'],
  projects: [{ id: 'cuid4', name: 'Portfolio Website', description: 'My personal portfolio.' }],
  certifications: [{ id: 'cuid5', name: 'React Advanced', source: 'Certification Body' }],
};

export const dummyResumes: Resume[] = [
  { ...dummyResume, title: "Software Engineer Resume" },
  {
    ...dummyResume,
    title: "Creative Director Portfolio",
    tags: "Design, UI/UX, Leadership",
    personalInfo: { ...dummyResume.personalInfo, name: "Alex Johnson", email: "alex.j@email.com" },
    summary: "A creative UI/UX designer with a passion for building intuitive and beautiful user experiences, with over 10 years of experience leading design teams."
  },
  {
    ...dummyResume,
    title: "Resume for FinTech Startup",
    tags: "Startup, Full-Stack, FinTech",
  },
  {
    ...dummyResume,
    title: "Junior Frontend Dev Application",
    tags: "Junior, Frontend, React",
    personalInfo: { ...dummyResume.personalInfo, name: "Maria Garcia", email: "maria.g@email.com" },
    summary: "Eager junior developer looking for a challenging role in frontend development with a focus on React."
  },
];
