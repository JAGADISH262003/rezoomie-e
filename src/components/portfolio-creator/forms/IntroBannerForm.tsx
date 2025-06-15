
import { useFormContext } from "react-hook-form";
import { Portfolio } from "@/lib/portfolio-data";
import { FormField, FormItem, FormControl, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const IntroBannerForm = () => {
    const { control } = useFormContext<Portfolio>();

    return (
        <div className="space-y-4 p-4 border rounded-md">
             <FormField
                control={control}
                name="intro.profilePictureUrl"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Profile Picture URL</FormLabel>
                        <FormControl>
                            <Input placeholder="https://your-image.com/profile.png" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={control}
                name="intro.name"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. Alex Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
             <FormField
                control={control}
                name="intro.headline"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Headline</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. Creative Full-Stack Developer" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={control}
                name="intro.bio"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Short Bio</FormLabel>
                        <FormControl>
                            <Textarea placeholder="A little bit about yourself..." {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </div>
    );
}

export default IntroBannerForm;
