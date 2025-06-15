
import { useFormContext } from "react-hook-form";
import { Portfolio } from "@/lib/portfolio-data";
import { FormField, FormItem, FormControl, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";

const AboutMeForm = () => {
    const { control } = useFormContext<Portfolio>();

    return (
        <div className="p-4 border rounded-md">
            <FormField
                control={control}
                name="about"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>About Me</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Tell your story..." {...field} rows={6} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </div>
    );
}

export default AboutMeForm;
