
import { useFieldArray, useFormContext } from "react-hook-form";
import { Resume } from "@/lib/resume-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { PlusCircle, Trash2 } from "lucide-react";
import { v4 as uuidv4 } from 'uuid';

const ExperienceForm = () => {
  const { control } = useFormContext<Resume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "experience",
  });

  return (
    <div className="space-y-4">
      {fields.map((field, index) => (
        <div key={field.id} className="p-4 border rounded-md relative space-y-2 bg-background/50">
           <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive hover:bg-destructive/10" onClick={() => remove(index)}>
                <Trash2 className="h-4 w-4" /><span className="sr-only">Remove Experience</span>
            </Button>
            <FormField
              control={control}
              name={`experience.${index}.jobTitle`}
              render={({ field }) => (
                <FormItem><FormLabel>Job Title</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
            <FormField
              control={control}
              name={`experience.${index}.company`}
              render={({ field }) => (
                <FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
                <FormField
                control={control}
                name={`experience.${index}.startDate`}
                render={({ field }) => (
                    <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g. Jan 2022" {...field} /></FormControl><FormMessage /></FormItem>
                )}
                />
                <FormField
                control={control}
                name={`experience.${index}.endDate`}
                render={({ field }) => (
                    <FormItem><FormLabel>End Date</FormLabel><FormControl><Input placeholder="e.g. Present" {...field} /></FormControl><FormMessage /></FormItem>
                )}
                />
            </div>
            <FormField
              control={control}
              name={`experience.${index}.description`}
              render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea rows={3} placeholder="Briefly describe your responsibilities and achievements." {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => append({ id: uuidv4(), jobTitle: '', company: '', startDate: '', endDate: '', description: '' })}
      >
        <PlusCircle className="mr-2 h-4 w-4" /> Add Experience
      </Button>
    </div>
  );
};

export default ExperienceForm;
