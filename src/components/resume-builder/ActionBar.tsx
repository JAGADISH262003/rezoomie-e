
import { Button } from "@/components/ui/button";
import { Save, RefreshCw, Maximize, Send } from "lucide-react";

const ActionBar = () => {
  return (
    <div className="fixed bottom-4 right-4 z-20 print:hidden">
      <div className="bg-card p-2 rounded-full shadow-lg border flex items-center gap-2">
        <Button variant="default" size="icon" className="rounded-full h-12 w-12">
            <Save />
            <span className="sr-only">Save Draft</span>
        </Button>
        <Button variant="outline" size="icon" className="rounded-full h-12 w-12">
            <RefreshCw />
            <span className="sr-only">Reset Fields</span>
        </Button>
        <Button variant="outline" size="icon" className="rounded-full h-12 w-12">
            <Maximize />
            <span className="sr-only">Fullscreen Preview</span>
        </Button>
        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12">
            <Send />
            <span className="sr-only">Publish</span>
        </Button>
      </div>
    </div>
  );
};

export default ActionBar;
