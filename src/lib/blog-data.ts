
export interface BlogPost {
  slug: string;
  title: string;
  content: string;
  imageUrl?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: '5-tips',
    title: '5 Tips to Land Your Dream Job',
    content: `
### 1. Tailor Your Resume for Each Application
Don't use a one-size-fits-all resume. Customize it to highlight the skills and experiences most relevant to the job description.

### 2. Build a Strong Online Presence
Your digital footprint matters. Create a professional LinkedIn profile and consider building a personal portfolio to showcase your work.

### 3. Network, Network, Network
Connect with people in your desired field. Attend virtual events, join professional groups, and don't be afraid to reach out for informational interviews.

### 4. Prepare for Behavioral Questions
Employers want to know how you handle workplace situations. Use the STAR method (Situation, Task, Action, Result) to structure your answers.

### 5. Send a Thank-You Note
A simple follow-up email after an interview can make a big difference. It shows you're professional, courteous, and still interested in the role.
    `,
    imageUrl: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop'
  },
  {
    slug: 'portfolio-design',
    title: 'Best Practices for Portfolio Design',
    content: `
### 1. Keep It Clean and Simple
Your work should be the star of the show. Use a minimalist design with plenty of white space to avoid distractions.

### 2. Showcase Your Best Work
Quality over quantity. Select a few of your strongest projects that demonstrate your skills and expertise.

### 3. Write Compelling Case Studies
Don't just show the final product. Explain your process, the problem you were solving, and the impact of your work.

### 4. Make It Easy to Navigate
Ensure your portfolio is user-friendly. A clear navigation structure will help visitors find what they're looking for.

### 5. Include a Clear Call to Action
What do you want visitors to do after viewing your portfolio? Make it easy for them to contact you or view your resume.
    `,
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop'
  },
  {
    slug: 'cover-letter',
    title: 'How to Write a Killer Cover Letter',
    content: `
### 1. Address it to a Specific Person
Avoid "To Whom It May Concern." A little research to find the hiring manager's name goes a long way.

### 2. Start with a Strong Opener
Grab their attention from the first sentence. Mention the specific role you're applying for and how you found out about it.

### 3. Connect Your Skills to Their Needs
Read the job description carefully. Explain how your skills and experiences match what they're looking for.

### 4. Show, Don't Just Tell
Instead of saying you're a "team player," give an example of a time you successfully collaborated on a project.

### 5. End with Enthusiasm
Reiterate your interest in the role and the company. End with a professional closing and your contact information.
    `,
    imageUrl: 'https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=800&auto=format&fit=crop'
  }
];

export const getBlogPostBySlug = (slug: string) => {
  return blogPosts.find(post => post.slug === slug);
};
