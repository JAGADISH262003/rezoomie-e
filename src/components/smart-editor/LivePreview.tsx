
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Resume } from '@/lib/resume-data';
import { Badge } from '@/components/ui/badge';

const LivePreview = () => {
    const { watch } = useFormContext<Resume>();
    const resumeData = watch();

    if (!resumeData.personalInfo) {
        return (
            <div className="flex items-center justify-center h-full text-muted-foreground bg-white rounded-lg shadow-lg">
                <p>Your resume preview will appear here.</p>
            </div>
        );
    }
    
    const { personalInfo, summary, experience, education, skills } = resumeData;

    return (
        <div className="bg-white rounded-lg shadow-lg p-8 aspect-[8.5/11] h-full overflow-y-auto">
            <header className="text-center mb-8 border-b pb-4">
                <h1 className="text-4xl font-bold tracking-tight">{personalInfo.name || "Your Name"}</h1>
                <p className="text-xl text-primary font-medium">{personalInfo.jobTitle || "Your Job Title"}</p>
                <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground mt-2">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo.website && <a href={personalInfo.website} target="_blank" rel="noreferrer" className="text-primary hover:underline">{personalInfo.website}</a>}
                </div>
            </header>
            <main className="space-y-6">
                {summary && (
                    <section>
                        <h2 className="text-xl font-bold uppercase tracking-wider border-b-2 border-primary/80 mb-2 pb-1">Summary</h2>
                        <p className="text-sm">{summary}</p>
                    </section>
                )}
                {experience && experience.length > 0 && (
                    <section>
                        <h2 className="text-xl font-bold uppercase tracking-wider border-b-2 border-primary/80 mb-4 pb-1">Experience</h2>
                        <div className="space-y-4">
                            {experience.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="text-lg font-semibold">{exp.jobTitle}</h3>
                                        <p className="text-sm text-muted-foreground">{exp.startDate} - {exp.endDate}</p>
                                    </div>
                                    <p className="font-medium text-primary">{exp.company}</p>
                                    <div className="text-sm mt-1 prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: exp.description?.replace(/\n/g, '<br />') || ''}} />
                                </div>
                            ))}
                        </div>
                    </section>
                )}
                 {skills && (
                    <section>
                        <h2 className="text-xl font-bold uppercase tracking-wider border-b-2 border-primary/80 mb-3 pb-1">Skills</h2>
                        <div className="flex flex-wrap gap-2">
                            {skills.split(',').map(skill => {
                                const trimmedSkill = skill.trim();
                                if (trimmedSkill) {
                                    return <Badge key={trimmedSkill} variant="secondary">{trimmedSkill}</Badge>
                                }
                                return null;
                            })}
                        </div>
                    </section>
                 )}
            </main>
        </div>
    );
};

export default LivePreview;
