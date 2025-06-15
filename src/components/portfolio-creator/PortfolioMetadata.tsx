
import React, { useEffect } from "react";
import { Input } from "@/components/ui/input";
import { useFormContext } from "react-hook-form";
import { Portfolio } from "@/lib/portfolio-data";
import { FormField, FormItem, FormControl, FormMessage, FormLabel } from "@/components/ui/form";
import { CheckCircle, Link2 } from "lucide-react";

const PortfolioMetadata = () => {
  const { control, watch, setValue } = useFormContext<Portfolio>();
  const title = watch('title');
  
  useEffect(() => {
    const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    setValue('slug', slug, { shouldValidate: true, shouldDirty: true });
  }, [title, setValue]);

  return (
    <div className="p-6 bg-card border rounded-lg shadow-sm">
        <div className="grid md:grid-cols-2 gap-6">
            <FormField
                control={control}
                name="title"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Portfolio Title</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. My Awesome Portfolio" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={control}
                name="slug"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>URL Slug</FormLabel>
                        <FormControl>
                            <div className="relative">
                                <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="my-awesome-portfolio" {...field} className="pl-10" />
                            </div>
                        </FormControl>
                         <FormMessage />
                    </FormItem>
                )}
            />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
            <CheckCircle className="text-green-500" size={16} />
            <span>Saved 10 seconds ago.</span>
        </div>
    </div>
  );
};

export default PortfolioMetadata;
