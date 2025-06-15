
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Template } from "@/lib/template-data";
import { Badge } from "@/components/ui/badge";

interface TemplatePreviewModalProps {
  template: Template | null;
  onClose: () => void;
  onUse: (template: Template) => void;
}

const TemplatePreviewModal = ({ template, onClose, onUse }: TemplatePreviewModalProps) => {
  if (!template) return null;

  return (
    <Dialog open={!!template} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{template.name}</DialogTitle>
          <DialogDescription>{template.description}</DialogDescription>
          <div className="flex gap-2 pt-2">
            <Badge>{template.type}</Badge>
            <Badge variant="outline">{template.style}</Badge>
          </div>
        </DialogHeader>
        <div className="flex-1 overflow-auto my-4 rounded-md border">
            <img src={template.imageUrl.replace('400x565', '800x1130').replace('400x300', '800x600')} alt={template.name} className="w-full" />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Close</Button>
          <Button onClick={() => onUse(template)}>Use This Template</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default TemplatePreviewModal;
