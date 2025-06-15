
import { Template } from "@/lib/template-data";
import TemplateCard from "./TemplateCard";

interface FeaturedTemplatesProps {
  templates: Template[];
  onPreview: (template: Template) => void;
  onUse: (template: Template) => void;
}

const FeaturedTemplates = ({ templates, onPreview, onUse }: FeaturedTemplatesProps) => {
  return (
    <section>
      <h2 className="text-3xl font-bold tracking-tight mb-6">Featured Templates</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {templates.map(template => (
          <TemplateCard key={template.id} template={template} onPreview={onPreview} onUse={onUse} isFeatured />
        ))}
      </div>
    </section>
  );
};

export default FeaturedTemplates;
