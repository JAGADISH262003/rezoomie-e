
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFormContext } from "react-hook-form";
import { Portfolio } from "@/lib/portfolio-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link2 } from "lucide-react";

const LivePreview = () => {
  const { watch } = useFormContext<Portfolio>();
  const portfolioData = watch();
  const { intro, about, projects, skills } = portfolioData;

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-card border rounded-lg">
          <Select defaultValue="default">
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Template" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Default</SelectItem>
              <SelectItem value="minimal">Minimal</SelectItem>
              <SelectItem value="bold">Bold</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-muted-foreground">Color:</p>
            <Button variant="outline" size="icon" className="w-8 h-8 bg-blue-500 hover:bg-blue-600 border-blue-600 rounded-full" />
            <Button variant="outline" size="icon" className="w-8 h-8 bg-green-500 hover:bg-green-600 border-green-600 rounded-full" />
            <Button variant="outline" size="icon" className="w-8 h-8 bg-purple-500 hover:bg-purple-600 border-purple-600 rounded-full" />
          </div>
      </div>
      
      <div id="portfolio-preview-content" className="flex-1 bg-muted/40 p-4 rounded-lg border overflow-y-auto shadow-inner">
          <div className="max-w-4xl mx-auto bg-white text-black p-8 md:p-12 font-sans shadow-lg rounded-md">
            {intro && (
                <section className="text-center mb-16">
                    <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-gray-200 shadow-md">
                        <AvatarImage src={intro.profilePictureUrl} alt={intro.name} />
                        <AvatarFallback>{intro.name?.charAt(0) || 'A'}</AvatarFallback>
                    </Avatar>
                    <h1 className="text-5xl font-bold mb-2">{intro.name || 'Your Name'}</h1>
                    <p className="text-2xl text-primary">{intro.headline || 'Your Professional Headline'}</p>
                    <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">{intro.bio || 'A short and engaging bio about you.'}</p>
                </section>
            )}

            {about && (
                <section className="mb-12">
                    <h2 className="text-3xl font-bold border-b pb-2 mb-4">About Me</h2>
                    <p className="text-foreground/80 leading-relaxed">{about}</p>
                </section>
            )}

            {skills && skills.length > 0 && (
                <section className="mb-12">
                    <h2 className="text-3xl font-bold border-b pb-2 mb-4">Skills</h2>
                    <div className="flex flex-wrap gap-3">
                        {skills.map(skill => (
                            <span key={skill} className="bg-secondary text-secondary-foreground text-sm font-medium px-4 py-2 rounded-full">{skill}</span>
                        ))}
                    </div>
                </section>
            )}

            {projects && projects.length > 0 && (
                 <section>
                    <h2 className="text-3xl font-bold border-b pb-2 mb-6">Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {projects.map(project => (
                            <div key={project.id} className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
                                {project.imageUrl && <div className="overflow-hidden"><img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" /></div>}
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                    <p className="text-muted-foreground mb-4 text-sm">{project.description}</p>
                                    {project.projectUrl && (
                                        <a href={project.projectUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-semibold inline-flex items-center gap-1">
                                            View Project <Link2 size={16} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                 </section>
            )}
          </div>
      </div>
    </div>
  );
};

export default LivePreview;
