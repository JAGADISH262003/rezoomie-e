
import { Textarea } from "@/components/ui/textarea";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useFormContext } from "react-hook-form";
import { Resume } from "@/lib/resume-data";

const SummaryForm = () => {
  const { control } = useFormContext<Resume>();

  return (
    <FormField
      control={control}
      name="summary"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Professional Summary</FormLabel>
          <FormControl>
            <Textarea
              placeholder="Tell us about your professional background..."
              className="min-h-[100px]"
              {...field}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default SummaryForm;
