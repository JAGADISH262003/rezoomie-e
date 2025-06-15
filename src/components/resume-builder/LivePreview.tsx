
import { useFormContext } from "react-hook-form";
import { Resume } from "@/lib/resume-data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const LivePreview = () => {
  const { watch } = useFormContext<Resume>();
  const resumeData = watch();
  const { personalInfo, summary, experience, education, skills, projects, certifications } = resumeData;

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-card border rounded-lg print:hidden">
          <Select defaultValue="modern">
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Template" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="modern">Modern (ATS-Friendly)</SelectItem>
              <SelectItem value="classic">Classic</SelectItem>
              <SelectItem value="creative" disabled>Creative</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <p className="text-sm text-muted-foreground">Color:</p>
            <Button variant="outline" size="icon" className="w-8 h-8 bg-blue-500 hover:bg-blue-600 border-blue-600 rounded-full" />
            <Button variant="outline" size="icon" className="w-8 h-8 bg-green-500 hover:bg-green-600 border-green-600 rounded-full" />
            <Button variant="outline" size="icon" className="w-8 h-8 bg-purple-500 hover:bg-purple-600 border-purple-600 rounded-full" />
          </div>
      </div>
      <div id="resume-preview-content" className="flex-1 bg-background p-8 rounded-lg border overflow-y-auto shadow-inner print:p-0 print:border-none print:shadow-none">
          <div className="max-w-[8.5in] mx-auto bg-white text-black p-12 aspect-[8.5/11] text-sm print:shadow-none print:mx-0 print:max-w-full print:p-4 print:aspect-auto">
            <header className="text-center mb-8">
                <h1 className="text-4xl font-bold tracking-tight">{personalInfo?.name || 'Your Name'}</h1>
                {personalInfo?.jobTitle && <p className="text-xl text-gray-600 font-medium mt-1">{personalInfo.jobTitle}</p>}
                <div className="flex justify-center flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500 mt-2">
                    {personalInfo?.email && <span>{personalInfo.email}</span>}
                    {personalInfo?.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo?.linkedin && <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">{personalInfo.linkedin}</a>}
                </div>
            </header>
            
            <main className="space-y-6">
                {summary && (
                    <section>
                        <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 mb-2 pb-1">Summary</h2>
                        <p className="text-gray-700">{summary}</p>
                    </section>
                )}

                {experience && experience.length > 0 && (
                    <section>
                        <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 mb-3 pb-1">Experience</h2>
                        <div className="space-y-4">
                            {experience.map((exp) => (
                                <div key={exp.id}>
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="text-base font-semibold">{exp.jobTitle}</h3>
                                        <p className="text-xs text-gray-500">{exp.startDate} - {exp.endDate || 'Present'}</p>
                                    </div>
                                    <p className="font-medium text-gray-800">{exp.company}</p>
                                    {exp.description && <p className="text-gray-700 mt-1 whitespace-pre-wrap">{exp.description}</p>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {education && education.length > 0 && (
                    <section>
                        <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 mb-3 pb-1">Education</h2>
                        <div className="space-y-4">
                            {education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="flex justify-between items-baseline">
                                        <h3 className="text-base font-semibold">{edu.institution}</h3>
                                        <p className="text-xs text-gray-500">{edu.startDate} - {edu.endDate || 'Present'}</p>
                                    </div>
                                    <p className="font-medium text-gray-800">{edu.degree}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {skills && (
                    <section>
                        <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 mb-3 pb-1">Skills</h2>
                        <p className="text-gray-700">{skills}</p>
                    </section>
                 )}
                 
                {projects && projects.length > 0 && (
                    <section>
                        <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 mb-3 pb-1">Projects</h2>
                        <div className="space-y-4">
                            {projects.map((proj) => (
                                <div key={proj.id}>
                                    <h3 className="text-base font-semibold">{proj.name}</h3>
                                    {proj.description && <p className="text-gray-700 mt-1">{proj.description}</p>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {certifications && certifications.length > 0 && (
                    <section>
                        <h2 className="text-lg font-bold uppercase tracking-wider border-b-2 border-gray-300 mb-3 pb-1">Certifications</h2>
                        <div className="space-y-2">
                            {certifications.map((cert) => (
                                <div key={cert.id}>
                                    <p className="font-medium">{cert.name} - <span className="text-gray-600">{cert.source}</span></p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>
          </div>
      </div>
    </div>
  );
};

export default LivePreview;
