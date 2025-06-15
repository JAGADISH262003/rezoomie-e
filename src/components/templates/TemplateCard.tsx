
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Template } from "@/lib/template-data";
import { Eye, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface TemplateCardProps {
  template: Template;
  onPreview: (template: Template) => void;
  onUse: (template: Template) => void;
  isFeatured?: boolean;
}

const TemplateCard = ({ template, onPreview, onUse, isFeatured = false }: TemplateCardProps) => {
  return (
    <Card className="overflow-hidden group hover:shadow-xl transition-shadow duration-300 ease-in-out">
      <CardContent className="p-0">
        <div className="relative">
          <img 
            src={template.imageUrl} 
            alt={template.name}
            className={cn(
              "w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105",
              isFeatured ? "aspect-[4/3]" : "aspect-[4/5]"
            )}
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={() => onPreview(template)}>
                <Eye className="mr-2" /> Preview
              </Button>
              <Button size="sm" onClick={() => onUse(template)}>
                <PlusCircle className="mr-2" /> Use
              </Button>
            </div>
          </div>
          {template.tags.length > 0 && (
            <div className="absolute top-2 right-2 flex gap-1">
              {template.tags.map(tag => (
                <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
              ))}
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg">{template.name}</h3>
          <p className="text-sm text-muted-foreground">{template.style}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default TemplateCard;
