
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { LayoutGrid, User, Briefcase, Star, FolderGit2, MessageSquare, Phone, PlusCircle } from "lucide-react";
import IntroBannerForm from "./forms/IntroBannerForm";
import AboutMeForm from "./forms/AboutMeForm";
import ExperienceTimelineForm from "./forms/ExperienceTimelineForm";
import ProjectsForm from "./forms/ProjectsForm";
import SkillsForm from "./forms/SkillsForm";
import TestimonialsForm from "./forms/TestimonialsForm";
import ContactForm from "./forms/ContactForm";

const editorSections = [
    { id: 'intro', title: 'Intro Banner', icon: LayoutGrid, component: IntroBannerForm },
    { id: 'about', title: 'About Me', icon: User, component: AboutMeForm },
    { id: 'experience', title: 'Experience Timeline', icon: Briefcase, component: ExperienceTimelineForm },
    { id: 'projects', title: 'Projects Showcase', icon: FolderGit2, component: ProjectsForm },
    { id: 'skills', title: 'Skills Tags', icon: Star, component: SkillsForm },
    { id: 'testimonials', title: 'Testimonials', icon: MessageSquare, component: TestimonialsForm },
    { id: 'contact', title: 'Contact Info', icon: Phone, component: ContactForm },
];

const PortfolioEditor = () => {
  return (
    <div className="h-full overflow-y-auto pr-2">
        <Accordion type="multiple" defaultValue={['intro', 'projects']} className="w-full space-y-4">
            {editorSections.map(section => (
                <AccordionItem key={section.id} value={section.id} className="border-none">
                    <div className="bg-card border rounded-lg shadow-sm">
                        <AccordionTrigger className="text-lg font-semibold p-4 hover:no-underline">
                            <div className="flex items-center gap-3">
                                <section.icon size={20} />
                                {section.title}
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="p-4 pt-0">
                            <section.component />
                        </AccordionContent>
                    </div>
                </AccordionItem>
            ))}
        </Accordion>
        <div className="mt-6">
            <Button variant="outline" className="w-full">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Custom Section
            </Button>
        </div>
    </div>
  );
};

export default PortfolioEditor;
