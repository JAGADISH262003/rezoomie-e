
import { Portfolio } from "@/lib/portfolio-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface PortfolioTemplateProps {
  portfolioData: Portfolio;
  template?: string;
  colorTheme?: string;
}

const colorHsl = {
    blue: '222.2 47.4% 11.2%',
    green: '142.1 76.2% 36.3%',
    purple: '262.1 83.3% 57.8%',
};

const PortfolioTemplate = ({ portfolioData, template = 'default', colorTheme = 'blue' }: PortfolioTemplateProps) => {
  const { intro, about, projects, skills } = portfolioData;

  const templateClasses = {
    default: {
        container: "font-sans",
        h1: "text-5xl font-bold",
        headline: "text-2xl text-primary",
        h2: "text-3xl font-bold",
        sectionTitle: "border-b pb-2 mb-4"
    },
    minimal: {
        container: "font-serif",
        h1: "text-4xl font-normal",
        headline: "text-xl text-muted-foreground font-normal",
        h2: "text-2xl font-normal tracking-wide uppercase",
        sectionTitle: "border-b-0 pb-2 mb-6"
    },
    bold: {
        container: "font-sans",
        h1: "text-5xl font-extrabold tracking-tighter",
        headline: "text-2xl font-bold text-primary",
        h2: "text-3xl font-black tracking-tight",
        sectionTitle: "border-b-4 border-primary pb-2 mb-4"
    },
  }[template] || {};

  const primaryColor = colorHsl[colorTheme as keyof typeof colorHsl] || colorHsl.blue;

  return (
    <div 
      className={cn("max-w-4xl mx-auto bg-white text-black p-8 md:p-12 shadow-lg rounded-md", templateClasses.container)}
      style={{ '--primary': primaryColor } as React.CSSProperties}
    >
      {intro && (
          <section className="text-center mb-16">
              <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-gray-200 shadow-md">
                  <AvatarImage src={intro.profilePictureUrl} alt={intro.name} />
                  <AvatarFallback>{intro.name?.charAt(0) || 'A'}</AvatarFallback>
              </Avatar>
              <h1 className={cn("mb-2", templateClasses.h1)}>{intro.name || 'Your Name'}</h1>
              <p className={cn(templateClasses.headline)}>{intro.headline || 'Your Professional Headline'}</p>
              <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">{intro.bio || 'A short and engaging bio about you.'}</p>
          </section>
      )}

      {about && (
          <section className="mb-12">
              <h2 className={cn("font-bold", templateClasses.h2, templateClasses.sectionTitle)}>About Me</h2>
              <p className="text-foreground/80 leading-relaxed">{about}</p>
          </section>
      )}

      {skills && skills.length > 0 && (
          <section className="mb-12">
              <h2 className={cn("font-bold", templateClasses.h2, templateClasses.sectionTitle)}>Skills</h2>
              <div className="flex flex-wrap gap-3">
                  {skills.map(skill => (
                      <span key={skill} className="bg-secondary text-secondary-foreground text-sm font-medium px-4 py-2 rounded-full">{skill}</span>
                  ))}
              </div>
          </section>
      )}

      {projects && projects.length > 0 && (
           <section>
              <h2 className={cn("font-bold", templateClasses.h2, templateClasses.sectionTitle, "mb-6")}>Projects</h2>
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
  );
};

export default PortfolioTemplate;
