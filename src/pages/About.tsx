
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const About = () => {
  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-4xl font-bold tracking-tight">About Rezoomie</CardTitle>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none space-y-4">
          <p>
            Welcome to Rezoomie, your all-in-one solution for building stunning professional resumes and portfolios. Our mission is to empower job seekers and professionals to showcase their skills and experiences in the most effective and visually appealing way possible.
          </p>
          <h2 className="text-2xl font-semibold mt-6 mb-3">Our Vision</h2>
          <p>
            We believe that a great resume or portfolio can be a game-changer in anyone's career. In today's competitive job market, standing out is more important than ever. Rezoomie was born from the idea that creating professional documents shouldn't be a hassle. We provide intuitive tools, beautiful templates, and smart features to help you create a lasting impression.
          </p>
          <h2 className="text-2xl font-semibold mt-6 mb-3">What We Offer</h2>
          <ul className="list-disc list-inside space-y-2">
            <li><strong>Resume Builder:</strong> Craft a professional resume in minutes with our easy-to-use builder and customizable templates.</li>
            <li><strong>Portfolio Creator:</strong> Showcase your work with a stunning online portfolio that highlights your projects and skills.</li>
            <li><strong>Smart Editor:</strong> Leverage our AI-powered editor to get suggestions and improve your content.</li>
            <li><strong>Template Library:</strong> Choose from a wide variety of professionally designed templates to match your style and industry.</li>
          </ul>
          <p>
            Whether you are a recent graduate, a seasoned professional, or a creative artist, Rezoomie is here to help you on your journey to success.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default About;
