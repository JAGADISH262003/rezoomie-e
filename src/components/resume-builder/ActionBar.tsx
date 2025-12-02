
import { Button } from "@/components/ui/button";
import { Save, RefreshCw, Maximize, Send } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Resume, dummyResume } from "@/lib/resume-data";
import { useToast } from "@/components/ui/use-toast";
import { useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { supabase } from "@/integrations/supabase/client";


interface ActionBarProps {
  resumeId: string | null;
  setResumeId: (id: string | null) => void;
}

const ActionBar = ({ resumeId, setResumeId }: ActionBarProps) => {
  const { handleSubmit, reset, getValues, formState: { isSubmitting } } = useFormContext<Resume>();
  const { toast } = useToast();
  const [isSharing, setIsSharing] = useState(false);

  const onSave = async (data: Resume) => {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: "You must be logged in to save your resume.",
      });
      return;
    }

    const resumePayload = {
      user_id: user.id,
      title: data.title,
      data: data as any,
      status: 'draft',
    };

    let result;
    if (resumeId) {
      // Update existing
      result = await supabase
        .from("resumes")
        .update(resumePayload)
        .eq('id', resumeId)
        .select()
        .single();
    } else {
      // Insert new
      result = await supabase
        .from("resumes")
        .insert(resumePayload)
        .select()
        .single();
    }

    if (result.error) {
      console.error("Error saving resume:", result.error);
      toast({
        variant: "destructive",
        title: "Save Failed",
        description: "An error occurred while saving your resume.",
      });
    } else {
      toast({
        title: "Resume Saved!",
        description: "Your resume has been successfully saved.",
      });
      // Reset isDirty flag by resetting form with current values
      reset(data);

      // Update the ID so subsequent saves are updates
      if (result.data) {
        setResumeId(result.data.id);
      }
    }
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
        const canvas = await html2canvas(resumeElement, {
            scale: 2, // Higher scale for better quality
            useCORS: true,
            logging: false,
            allowTaint: true,
            backgroundColor: '#ffffff' // Ensure white background
        });
        
        // A4 page size in points (width, height) at 72dpi
        const a4Width = 595.28;
        const a4Height = 841.89;
        
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const canvasAspectRatio = canvasWidth / canvasHeight;

        let pdfWidth = a4Width;
        let pdfHeight = a4Width / canvasAspectRatio;

        // If the content is taller than A4, we might need multiple pages or scale down.
        // For now, let's scale to fit if it's slightly larger, or just let it be if we want single page.
        // But usually resumes are preferred single page or strictly paginated.
        // Here we scale to fit width.

        if (pdfHeight > a4Height) {
             // If height exceeds A4, we scale down to fit height as well?
             // Or we just let it spill to next page?
             // Simple approach: Scale to fit the page entirely if it overflows.
             const heightRatio = a4Height / pdfHeight;
             if (heightRatio < 1) {
                 pdfWidth = pdfWidth * heightRatio;
                 pdfHeight = pdfHeight * heightRatio;
             }
        }

        const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'pt',
            format: 'a4'
        });
        
        const xOffset = (a4Width - pdfWidth) / 2;
        // Center vertically if it's smaller than page, or start at top
        const yOffset = (pdfHeight < a4Height) ? (a4Height - pdfHeight) / 2 : 0;
        
        pdf.addImage(canvas.toDataURL('image/png', 1.0), 'PNG', xOffset, yOffset, pdfWidth, pdfHeight);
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
        <Button variant="default" size="icon" className="rounded-full h-12 w-12" onClick={handleSubmit(onSave)} disabled={isSubmitting || isSharing}>
            {isSubmitting ? <RefreshCw className="animate-spin" /> : <Save />}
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
        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12" onClick={handleShare} disabled={isSharing || isSubmitting}>
            {isSharing ? <RefreshCw className="animate-spin" /> : <Send />}
            <span className="sr-only">Share</span>
        </Button>
      </div>
    </div>
  );
};

export default ActionBar;
