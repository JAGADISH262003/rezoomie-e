
import { Button } from "@/components/ui/button";
import { Save, RefreshCw, Maximize, Send } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Resume, dummyResume } from "@/lib/resume-data";
import { useToast } from "@/components/ui/use-toast";

const ActionBar = () => {
  const { handleSubmit, reset } = useFormContext<Resume>();
  const { toast } = useToast();

  const onSave = (data: Resume) => {
    console.log("Saving draft:", data);
    toast({
      title: "Draft Saved!",
      description: "Your resume has been saved as a draft.",
    });
  };

  const onPublish = (data: Resume) => {
    console.log("Publishing resume:", data);
    toast({
      title: "Resume Published!",
      description: "Your resume is now ready to be shared.",
    });
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all fields? This will revert to the default resume data.")) {
      reset(dummyResume);
      toast({
        title: "Fields Reset",
        description: "All fields have been reset to their default values.",
      });
    }
  };

  const handleFullscreen = () => {
    const previewElement = document.getElementById('resume-preview-content');
    if (previewElement) {
      previewElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
        toast({
          variant: "destructive",
          title: "Fullscreen Error",
          description: "Could not enter fullscreen mode. Please try again.",
        });
      });
    } else {
        toast({
            variant: "destructive",
            title: "Preview Not Found",
            description: "The resume preview element could not be found.",
          });
    }
  };


  return (
    <div className="fixed bottom-4 right-4 z-20 print:hidden">
      <div className="bg-card p-2 rounded-full shadow-lg border flex items-center gap-2">
        <Button variant="default" size="icon" className="rounded-full h-12 w-12" onClick={handleSubmit(onSave)}>
            <Save />
            <span className="sr-only">Save Draft</span>
        </Button>
        <Button variant="outline" size="icon" className="rounded-full h-12 w-12" onClick={handleReset}>
            <RefreshCw />
            <span className="sr-only">Reset Fields</span>
        </Button>
        <Button variant="outline" size="icon" className="rounded-full h-12 w-12" onClick={handleFullscreen}>
            <Maximize />
            <span className="sr-only">Fullscreen Preview</span>
        </Button>
        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12" onClick={handleSubmit(onPublish)}>
            <Send />
            <span className="sr-only">Publish</span>
        </Button>
      </div>
    </div>
  );
};

export default ActionBar;
