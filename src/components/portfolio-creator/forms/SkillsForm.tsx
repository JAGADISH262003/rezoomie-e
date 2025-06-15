
import { useFormContext } from "react-hook-form";
import { Portfolio } from "@/lib/portfolio-data";
import { FormField, FormItem, FormControl, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const SkillsForm = () => {
    const { control, watch } = useFormContext<Portfolio>();
    const skills = watch('skills') || [];

    return (
        <div className="p-4 border rounded-md space-y-4">
            <FormField
                control={control}
                name="skills"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Skills</FormLabel>
                        <FormControl>
                            <Input 
                                placeholder="e.g. React, TypeScript, Figma" 
                                {...field}
                                value={Array.isArray(field.value) ? field.value.join(', ') : ''}
                                onChange={(e) => {
                                    const skillsArray = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                                    field.onChange(skillsArray);
                                }}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            {skills.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                    {skills.map((skill, index) => (
                        <span key={index} className="bg-secondary text-secondary-foreground text-sm font-medium px-3 py-1 rounded-full">
                            {skill}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SkillsForm;
