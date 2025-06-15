
import { useFieldArray, useFormContext } from "react-hook-form";
import { Portfolio } from "@/lib/portfolio-data";
import { v4 as uuidv4 } from 'uuid';
import { Button } from "@/components/ui/button";
import { FormField, FormItem, FormControl, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Trash, PlusCircle } from "lucide-react";

const ProjectsForm = () => {
  const { control } = useFormContext<Portfolio>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "projects",
  });

  const addNewProject = () => {
    append({
        id: uuidv4(),
        title: "",
        description: "",
        imageUrl: "",
        projectUrl: "",
    });
  };

  return (
    <div className="space-y-6">
      {fields.map((field, index) => (
        <div key={field.id} className="p-4 border rounded-lg space-y-4 relative bg-card">
          <h3 className="text-md font-semibold text-muted-foreground">Project #{index + 1}</h3>
          <FormField
            control={control}
            name={`projects.${index}.title`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Project Title</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. My Awesome App" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`projects.${index}.imageUrl`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Image URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://image-url.com/project.png" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`projects.${index}.description`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Describe your project" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={`projects.${index}.projectUrl`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Project URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://my-app.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => remove(index)}
            className="absolute top-2 right-2 h-8 w-8 text-muted-foreground hover:text-destructive"
          >
            <Trash className="h-4 w-4" />
             <span className="sr-only">Remove Project</span>
          </Button>
        </div>
      ))}
      <Button type="button" variant="outline" onClick={addNewProject} className="w-full">
        <PlusCircle className="mr-2 h-4 w-4" />
        Add Another Project
      </Button>
    </div>
  );
};

export default ProjectsForm;
