
import { Textarea } from "@/components/ui/textarea";
import { FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { useFormContext } from "react-hook-form";
import { Resume } from "@/lib/resume-data";

const SkillsForm = () => {
  const { control } = useFormContext<Resume>();

  return (
    <FormField
      control={control}
      name="skills"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Skills</FormLabel>
          <FormControl>
            <Textarea
              placeholder="e.g. React, TypeScript, Node.js, Figma"
              className="min-h-[100px]"
              {...field}
            />
          </FormControl>
          <FormDescription>
            Enter skills separated by commas.
          </FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default SkillsForm;
