import { Button } from "@/components/ui/button";
import { RefreshCw, Maximize, Share2 } from "lucide-react";
import { useFormContext } from "react-hook-form";
import { Portfolio, dummyPortfolio } from "@/lib/portfolio-data";
import { toast } from "sonner";

interface ActionBarProps {
  portfolioId: string | null;
  isPublished: boolean;
}

const ActionBar = ({ portfolioId, isPublished }: ActionBarProps) => {
  const { reset, formState: { isSubmitting }, getValues } = useFormContext<Portfolio>();

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all fields? This will revert to the default portfolio data.")) {
      reset(dummyPortfolio);
      toast.info("Fields Reset", {
        description: "All fields have been reset to their default values.",
      });
    }
  };

  const handleFullscreen = () => {
    const previewElement = document.getElementById('portfolio-preview-content');
    if (previewElement) {
      previewElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
        toast.error("Fullscreen Error", {
          description: "Could not enter fullscreen mode. Your browser may not support this feature.",
        });
      });
    } else {
      toast.error("Preview Not Found", {
        description: "The portfolio preview element could not be found.",
      });
    }
  };

  const handleShare = async () => {
    if (!isPublished || !portfolioId) {
      toast.error("Cannot share portfolio", {
        description: "Please publish your portfolio first to get a shareable link.",
      });
      return;
    }

    const url = `${window.location.origin}/portfolios/${portfolioId}`;
    const portfolioTitle = getValues("title") || "My Portfolio";
    const text = `Check out my portfolio: ${portfolioTitle}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: portfolioTitle,
          text,
          url,
        });
        toast.success("Shared successfully!");
      } catch (error) {
        console.error("Error sharing:", error);
        // Don't show an error if the user cancels the share dialog
        if ((error as Error).name !== 'AbortError') {
            toast.error("Sharing failed", {
              description: "Could not share the portfolio.",
            });
        }
      }
    } else {
        navigator.clipboard.writeText(url);
        toast.info("Sharing not available on this device", {
            description: "Portfolio link copied to clipboard instead."
        });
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
