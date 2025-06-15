
import { Template } from "@/lib/template-data";
import TemplateCard from "./TemplateCard";
import { Frown } from "lucide-react";

interface TemplateGalleryProps {
  templates: Template[];
  onPreview: (template: Template) => void;
  onUse: (template: Template) => void;
}

const TemplateGallery = ({ templates, onPreview, onUse }: TemplateGalleryProps) => {
  if (templates.length === 0) {
    return (
      <div className="text-center py-20">
        <Frown className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold">No Templates Found</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Try adjusting your filters to find what you're looking for.
        </p>
      </div>
    )
  }

  return (
    <section>
       <h2 className="text-3xl font-bold tracking-tight mb-6 mt-12">All Templates</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {templates.map(template => (
          <TemplateCard key={template.id} template={template} onPreview={onPreview} onUse={onUse} />
        ))}
      </div>
    </section>
  );
};

export default TemplateGallery;
