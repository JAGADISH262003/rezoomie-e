
import { Button } from "@/components/ui/button";
import { Save, RefreshCw, Maximize, Send } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Portfolio, dummyPortfolio } from "@/lib/portfolio-data";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const ActionBar = () => {
  const { handleSubmit, reset, formState: { isSubmitting } } = useFormContext<Portfolio>();
  const { toast } = useToast();
  const navigate = useNavigate();

  const onSave = async (data: Portfolio, status: 'Draft' | 'Published') => {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: "You must be logged in to save your portfolio.",
      });
      return;
    }

    const { error } = await supabase
      .from("portfolios")
      .insert({
        user_id: user.id,
        title: data.title,
        data: data as any,
        status: status,
      });

    if (error) {
      console.error(`Error saving portfolio as ${status}:`, error);
      toast({
        variant: "destructive",
        title: "Save Failed",
        description: `An error occurred while saving your portfolio.`,
      });
    } else {
      toast({
        title: `Portfolio ${status === 'Published' ? 'Published' : 'Saved'}!`,
        description: `Your portfolio has been successfully ${status === 'Published' ? 'published' : 'saved'}.`,
      });
      navigate('/collection');
    }
  };

  const handleSaveDraft = handleSubmit((data) => onSave(data, 'Draft'));
  const handlePublish = handleSubmit((data) => onSave(data, 'Published'));

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all fields? This will revert to the default portfolio data.")) {
      reset(dummyPortfolio);
      toast({
        title: "Fields Reset",
        description: "All fields have been reset to their default values.",
      });
    }
  };

  const handleFullscreen = () => {
    const previewElement = document.getElementById('portfolio-preview-content');
    if (previewElement) {
      previewElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
        toast({
          variant: "destructive",
          title: "Fullscreen Error",
          description: "Could not enter fullscreen mode. Your browser may not support this feature.",
        });
      });
    } else {
      toast({
        variant: "destructive",
        title: "Preview Not Found",
        description: "The portfolio preview element could not be found.",
      });
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-20">
      <div className="bg-card p-2 rounded-full shadow-lg border flex items-center gap-2">
        <Button variant="default" size="icon" className="rounded-full h-12 w-12" onClick={handleSaveDraft} disabled={isSubmitting}>
            {isSubmitting ? <RefreshCw className="animate-spin" /> : <Save />}
            <span className="sr-only">Save Draft</span>
        </Button>
        <Button variant="outline" size="icon" className="rounded-full h-12 w-12" onClick={handleReset} disabled={isSubmitting}>
            <RefreshCw />
            <span className="sr-only">Reset All</span>
        </Button>
        <Button variant="outline" size="icon" className="rounded-full h-12 w-12" onClick={handleFullscreen} disabled={isSubmitting}>
            <Maximize />
            <span className="sr-only">Preview Fullscreen</span>
        </Button>
        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12" onClick={handlePublish} disabled={isSubmitting}>
            {isSubmitting ? <RefreshCw className="animate-spin" /> : <Send />}
            <span className="sr-only">Publish</span>
        </Button>
      </div>
    </div>
  );
};

export default ActionBar;
