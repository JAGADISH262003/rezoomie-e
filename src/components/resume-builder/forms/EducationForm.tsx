
import { useFieldArray, useFormContext } from "react-hook-form";
import { Resume } from "@/lib/resume-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { PlusCircle, Trash2 } from "lucide-react";
import { v4 as uuidv4 } from 'uuid';

const EducationForm = () => {
  const { control } = useFormContext<Resume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "education",
  });

  return (
    <div className="space-y-4">
      {fields.map((field, index) => (
        <div key={field.id} className="p-4 border rounded-md relative space-y-2 bg-background/50">
            <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive hover:bg-destructive/10" onClick={() => remove(index)}>
                <Trash2 className="h-4 w-4" /><span className="sr-only">Remove Education</span>
            </Button>
            <FormField
              control={control}
              name={`education.${index}.institution`}
              render={({ field }) => (
                <FormItem><FormLabel>Institution</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
            <FormField
              control={control}
              name={`education.${index}.degree`}
              render={({ field }) => (
                <FormItem><FormLabel>Degree/Field of Study</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
                <FormField
                control={control}
                name={`education.${index}.startDate`}
                render={({ field }) => (
                    <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g. Aug 2018" {...field} /></FormControl><FormMessage /></FormItem>
                )}
                />
                <FormField
                control={control}
                name={`education.${index}.endDate`}
                render={({ field }) => (
                    <FormItem><FormLabel>End Date</FormLabel><FormControl><Input placeholder="e.g. May 2022" {...field} /></FormControl><FormMessage /></FormItem>
                )}
                />
            </div>
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => append({ id: uuidv4(), institution: '', degree: '', startDate: '', endDate: '' })}
      >
        <PlusCircle className="mr-2 h-4 w-4" /> Add Education
      </Button>
    </div>
  );
};

export default EducationForm;
