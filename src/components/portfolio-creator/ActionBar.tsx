
import { Button } from "@/components/ui/button";
import { RefreshCw, Maximize, Share2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Portfolio, dummyPortfolio } from "@/lib/portfolio-data";
import { useToast } from "@/components/ui/use-toast";

interface ActionBarProps {
  portfolioId: string | null;
  isPublished: boolean;
}

const ActionBar = ({ portfolioId, isPublished }: ActionBarProps) => {
  const { reset, formState: { isSubmitting } } = useFormContext<Portfolio>();
  const { toast } = useToast();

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

  const handleShare = async () => {
    const url = `${window.location.origin}/portfolios/${portfolioId}`;
    const title = document.title;
    const text = "Check out my new portfolio!";

    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text,
          url,
        });
        toast({ title: "Shared successfully!" });
      } catch (error) {
        console.error("Error sharing:", error);
        toast({
          variant: "destructive",
          title: "Sharing failed",
          description: "Could not share the portfolio.",
        });
      }
    } else {
        navigator.clipboard.writeText(url);
        toast({ title: "Link Copied!", description: "Portfolio link copied to clipboard." });
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-20">
      <div className="bg-card p-2 rounded-full shadow-lg border flex items-center gap-2">
        <Button variant="outline" size="icon" className="rounded-full h-12 w-12" onClick={handleReset} disabled={isSubmitting}>
            <RefreshCw />
            <span className="sr-only">Reset All</span>
        </Button>
        <Button variant="outline" size="icon" className="rounded-full h-12 w-12" onClick={handleFullscreen} disabled={isSubmitting}>
            <Maximize />
            <span className="sr-only">Preview Fullscreen</span>
        </Button>
        <Button variant="secondary" size="icon" className="rounded-full h-12 w-12" onClick={handleShare} disabled={!isPublished}>
            <Share2 />
            <span className="sr-only">Share</span>
        </Button>
      </div>
    </div>
  );
};

export default ActionBar;
