
import { useFieldArray, useFormContext } from "react-hook-form";
import { Resume } from "@/lib/resume-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { PlusCircle, Trash2 } from "lucide-react";
import { v4 as uuidv4 } from 'uuid';

const CustomSectionsForm = () => {
  const { control } = useFormContext<Resume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "customSections",
  });

  return (
    <div className="space-y-4">
      {fields.map((field, index) => (
        <div key={field.id} className="p-4 border rounded-md relative space-y-2 bg-background/50">
            <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive hover:bg-destructive/10" onClick={() => remove(index)}>
                <Trash2 className="h-4 w-4" /><span className="sr-only">Remove Section</span>
            </Button>
            <FormField
              control={control}
              name={`customSections.${index}.title`}
              render={({ field }) => (
                <FormItem><FormLabel>Section Title</FormLabel><FormControl><Input placeholder="e.g. Languages" {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
            <FormField
              control={control}
              name={`customSections.${index}.content`}
              render={({ field }) => (
                <FormItem><FormLabel>Content</FormLabel><FormControl><Textarea placeholder="e.g. English (Native), Spanish (Conversational)" className="min-h-[100px]" {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => append({ id: uuidv4(), title: '', content: '' })}
      >
        <PlusCircle className="mr-2 h-4 w-4" /> Add Custom Section
      </Button>
    </div>
  );
};

export default CustomSectionsForm;
