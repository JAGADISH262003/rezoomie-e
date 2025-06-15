
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFormContext } from "react-hook-form";
import { Resume } from "@/lib/resume-data";
import { FormField, FormItem, FormControl, FormMessage, FormLabel } from "@/components/ui/form";
import { CheckCircle } from "lucide-react";

const ResumeMetadata = () => {
  const { control } = useFormContext<Resume>();

  return (
    <div className="p-6 bg-card border rounded-lg shadow-sm">
        <div className="grid md:grid-cols-2 gap-6">
            <FormField
                control={control}
                name="title"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Resume Title</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. My Software Engineering Resume" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={control}
                name="tags"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Tags (optional)</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. tech, full-stack, design" {...field} />
                        </FormControl>
                         <FormMessage />
                    </FormItem>
                )}
            />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
            <CheckCircle className="text-green-500" size={16} />
            <span>All changes saved.</span>
            <span className="hidden sm:inline-block ml-auto text-xs">Press <kbd className="font-sans font-semibold">Cmd+S</kbd> to save.</span>
        </div>
    </div>
  );
};

export default ResumeMetadata;
