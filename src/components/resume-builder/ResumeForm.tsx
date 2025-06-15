
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import PersonalInfoForm from "./forms/PersonalInfoForm";
import SummaryForm from "./forms/SummaryForm";
import ExperienceForm from "./forms/ExperienceForm";
import EducationForm from "./forms/EducationForm";
import SkillsForm from "./forms/SkillsForm";
import ProjectsForm from "./forms/ProjectsForm";
import CertificationsForm from "./forms/CertificationsForm";
import CustomSectionsForm from "./forms/CustomSectionsForm";
import { User, Briefcase, GraduationCap, Star, FolderGit2, BadgeCheck, PlusCircle } from "lucide-react";

const formSections = [
    { id: 'personal', title: 'Personal Info', icon: User, component: PersonalInfoForm },
    { id: 'summary', title: 'Summary', icon: Briefcase, component: SummaryForm },
    { id: 'experience', title: 'Experience', icon: Briefcase, component: ExperienceForm },
    { id: 'education', title: 'Education', icon: GraduationCap, component: EducationForm },
    { id: 'skills', title: 'Skills', icon: Star, component: SkillsForm },
    { id: 'projects', title: 'Projects', icon: FolderGit2, component: ProjectsForm },
    { id: 'certifications', title: 'Certifications', icon: BadgeCheck, component: CertificationsForm },
    { id: 'custom', title: 'Custom Sections', icon: PlusCircle, component: CustomSectionsForm },
];

const ResumeForm = () => {
    return (
        <div className="h-full overflow-y-auto pr-4">
            <Accordion type="multiple" defaultValue={['personal', 'summary']} className="w-full">
                {formSections.map(section => (
                    <AccordionItem key={section.id} value={section.id}>
                        <AccordionTrigger className="text-lg font-semibold">
                            <div className="flex items-center gap-3">
                                <section.icon size={20} />
                                {section.title}
                            </div>
                        </AccordionTrigger>
                        <AccordionContent>
                            <section.component />
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    );
};

export default ResumeForm;
