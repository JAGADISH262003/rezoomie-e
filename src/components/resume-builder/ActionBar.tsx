
import { Button } from "@/components/ui/button";
import { Save, RefreshCw, Maximize, Send } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Resume, dummyResume } from "@/lib/resume-data";
import { useToast } from "@/components/ui/use-toast";
import { useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";


const ActionBar = () => {
  const { handleSubmit, reset, getValues } = useFormContext<Resume>();
  const { toast } = useToast();
  const [isSharing, setIsSharing] = useState(false);

  const onSave = (data: Resume) => {
    console.log("Saving draft:", data);
    toast({
      title: "Draft Saved!",
      description: "Your resume has been saved as a draft.",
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

  const handleShare = async () => {
    if (!navigator.share) {
        toast({
            variant: "destructive",
            title: "Sharing Not Supported",
            description: "Your browser does not support the Web Share API. Try on a mobile device or a different browser.",
        });
        return;
    }

    setIsSharing(true);
    toast({ title: "Preparing your resume...", description: "Please wait while we generate the PDF." });
    
    const resumeElement = document.getElementById('resume-paper');

    if (!resumeElement) {
        toast({
            variant: "destructive",
            title: "Preview Not Found",
            description: "The resume preview element could not be found.",
        });
        setIsSharing(false);
        return;
    }

    try {
        const canvas = await html2canvas(resumeElement, { scale: 2, useCORS: true });
        
        // A4 page size in points (width, height)
        const a4Width = 595.28;
        const a4Height = 841.89;
        
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const canvasAspectRatio = canvasWidth / canvasHeight;

        let pdfWidth = a4Width;
        let pdfHeight = a4Width / canvasAspectRatio;

        if (pdfHeight > a4Height) {
            pdfHeight = a4Height;
            pdfWidth = a4Height * canvasAspectRatio;
        }

        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'pt',
            format: 'a4'
        });
        
        const xOffset = (a4Width - pdfWidth) / 2;
        const yOffset = 0;
        
        pdf.addImage(canvas.toDataURL('image/png'), 'PNG', xOffset, yOffset, pdfWidth, pdfHeight);
        const pdfBlob = pdf.output('blob');
        const resumeTitle = getValues('title') || 'resume';
        const fileName = `${resumeTitle.replace(/\s/g, '_')}.pdf`;

        const file = new File([pdfBlob], fileName, { type: 'application/pdf' });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
                title: getValues('title'),
                text: `Check out my resume: ${getValues('personalInfo.name')}`,
                files: [file],
            });
            toast({
                title: "Shared!",
                description: "Your resume has been shared.",
            });
        } else {
             toast({
                variant: "destructive",
                title: "Cannot Share File",
                description: "Your browser may not support sharing files.",
            });
        }
    } catch (error) {
        console.error("Error sharing resume:", error);
        toast({
            variant: "destructive",
            title: "Sharing Failed",
            description: "An error occurred while trying to share your resume.",
        });
    } finally {
        setIsSharing(false);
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
        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12" onClick={handleShare} disabled={isSharing}>
            {isSharing ? <RefreshCw className="animate-spin" /> : <Send />}
            <span className="sr-only">Share</span>
        </Button>
      </div>
    </div>
  );
};

export default ActionBar;
