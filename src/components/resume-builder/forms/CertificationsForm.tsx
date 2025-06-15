
import { useFieldArray, useFormContext } from "react-hook-form";
import { Resume } from "@/lib/resume-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { PlusCircle, Trash2 } from "lucide-react";
import { v4 as uuidv4 } from 'uuid';

const CertificationsForm = () => {
  const { control } = useFormContext<Resume>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "certifications",
  });

  return (
    <div className="space-y-4">
      {fields.map((field, index) => (
        <div key={field.id} className="p-4 border rounded-md relative space-y-2 bg-background/50">
            <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-destructive hover:bg-destructive/10" onClick={() => remove(index)}>
                <Trash2 className="h-4 w-4" /><span className="sr-only">Remove Certification</span>
            </Button>
            <FormField
              control={control}
              name={`certifications.${index}.name`}
              render={({ field }) => (
                <FormItem><FormLabel>Certification Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
            <FormField
              control={control}
              name={`certifications.${index}.source`}
              render={({ field }) => (
                <FormItem><FormLabel>Issuing Organization</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
              )}
            />
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => append({ id: uuidv4(), name: '', source: '' })}
      >
        <PlusCircle className="mr-2 h-4 w-4" /> Add Certification
      </Button>
    </div>
  );
};

export default CertificationsForm;
