
import React from 'react';
import { useFormContext, useFieldArray } from 'react-hook-form';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash2 } from 'lucide-react';
import { Resume } from '@/lib/resume-data';
import { v4 as uuidv4 } from 'uuid';

const SectionEditor = () => {
    const { control } = useFormContext<Resume>();
    
    const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({ control, name: "experience" });
    const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({ control, name: "education" });

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Edit Your Content</h2>
            <Accordion type="multiple" defaultValue={['personal-info', 'experience']} className="w-full">
                <AccordionItem value="personal-info">
                    <AccordionTrigger className="text-lg font-semibold">Personal Info</AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-4">
                        <FormField control={control} name="personalInfo.name" render={({ field }) => (
                            <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={control} name="personalInfo.jobTitle" render={({ field }) => (
                            <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={control} name="personalInfo.email" render={({ field }) => (
                            <FormItem><FormLabel>Email</FormLabel><FormControl><Input {...field} type="email" /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={control} name="personalInfo.phone" render={({ field }) => (
                            <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>
                        )}/>
                        <FormField control={control} name="personalInfo.website" render={({ field }) => (
                            <FormItem><FormLabel>Website/Portfolio</FormLabel><FormControl><Input {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>
                        )}/>
                    </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="summary">
                    <AccordionTrigger className="text-lg font-semibold">Summary</AccordionTrigger>
                    <AccordionContent className="pt-4">
                        <FormField control={control} name="summary" render={({ field }) => (
                            <FormItem><FormLabel>Professional Summary</FormLabel><FormControl><Textarea {...field} rows={5} /></FormControl><FormMessage /></FormItem>
                        )}/>
                    </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="experience">
                    <AccordionTrigger className="text-lg font-semibold">Work Experience</AccordionTrigger>
                    <AccordionContent className="space-y-6 pt-4">
                        {expFields.map((item, index) => (
                            <div key={item.id} className="p-4 border rounded-md relative space-y-2 bg-background">
                                <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive hover:bg-destructive/10" onClick={() => removeExp(index)}>
                                    <Trash2 className="h-4 w-4" /><span className="sr-only">Remove Experience</span>
                                </Button>
                                <FormField control={control} name={`experience.${index}.jobTitle`} render={({ field }) => (
                                    <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                                )}/>
                                 <FormField control={control} name={`experience.${index}.company`} render={({ field }) => (
                                    <FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                                )}/>
                                <FormField control={control} name={`experience.${index}.description`} render={({ field }) => (
                                    <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea {...field} rows={3} /></FormControl></FormItem>
                                )}/>
                            </div>
                        ))}
                         <Button type="button" variant="outline" onClick={() => appendExp({ id: uuidv4(), jobTitle: '', company: '', startDate: '', endDate: '', description: '' })}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add Experience
                        </Button>
                    </AccordionContent>
                </AccordionItem>

                 <AccordionItem value="skills">
                    <AccordionTrigger className="text-lg font-semibold">Skills</AccordionTrigger>
                    <AccordionContent className="pt-4">
                        <FormField control={control} name="skills" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Skills</FormLabel>
                                <FormControl>
                                    <Input {...field} value={field.value || ''} placeholder="React, TypeScript, Figma..." />
                                </FormControl>
                                <FormDescription>
                                    Enter skills separated by commas.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}/>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    );
};

export default SectionEditor;
