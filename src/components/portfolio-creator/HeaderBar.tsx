
import { Button } from "@/components/ui/button";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Save, Eye, Rocket, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { useFormContext } from "react-hook-form";
import { Portfolio } from "@/lib/portfolio-data";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import PortfolioTemplate from "./PortfolioTemplate";

interface HeaderBarProps {
  portfolioId: string | null;
  setPortfolioId: (id: string | null) => void;
  isPublished: boolean;
  setIsPublished: (isPublished: boolean) => void;
}

const HeaderBar = ({ portfolioId, setPortfolioId, setIsPublished }: HeaderBarProps) => {
  const { watch, handleSubmit, reset, formState: { isSubmitting } } = useFormContext<Portfolio>();
  const portfolioData = watch();

  const onSave = async (data: Portfolio, status: 'Draft' | 'Published') => {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      toast.error("Authentication Error", {
        description: "You must be logged in to save your portfolio.",
      });
      return;
    }

    const portfolioPayload = {
      user_id: user.id,
      title: data.title,
      data: data as any,
      status: status,
    };

    let result;
    if (portfolioId) {
        result = await supabase
            .from("portfolios")
            .update(portfolioPayload)
            .eq('id', portfolioId)
            .select()
            .single();
    } else {
        result = await supabase
            .from("portfolios")
            .insert(portfolioPayload)
            .select()
            .single();
    }

    if (result.error) {
      console.error(`Error saving portfolio as ${status}:`, result.error);
      toast.error("Save Failed", {
        description: `An error occurred while saving your portfolio.`,
      });
    } else {
      const portfolioUrl = `${window.location.origin}/portfolios/${result.data.id}`;
      toast.success(`Portfolio ${status === 'Published' ? 'Published' : 'Saved'}!`, {
        description: `Your portfolio has been successfully ${status === 'Published' ? 'published' : 'saved as a draft'}.`,
        ...(status === 'Published' && {
            action: {
              label: "Copy Link",
              onClick: () => {
                navigator.clipboard.writeText(portfolioUrl);
                toast.success("Link copied to clipboard!");
              },
            },
        }),
      });

      reset(data); // Reset dirty flag

      setPortfolioId(result.data.id);
      if (status === 'Published') {
        setIsPublished(true);
      }
    }
  };
  
  const handleSaveDraft = handleSubmit((data) => onSave(data, 'Draft'));
  const handlePublish = handleSubmit((data) => onSave(data, 'Published'));

  return (
    <div className="flex items-center justify-between p-4 bg-background border-b sticky top-0 z-10">
      <div className="flex-1">
        <h1 className="text-2xl font-bold">Portfolio Creator</h1>
        <Breadcrumb className="hidden md:flex mt-1">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Portfolio Creator</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="flex items-center gap-2">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
            <DialogHeader>
              <DialogTitle>Portfolio Preview</DialogTitle>
            </DialogHeader>
            <div className="flex-1 overflow-y-auto">
              <PortfolioTemplate portfolioData={portfolioData} />
            </div>
          </DialogContent>
        </Dialog>
        <Button variant="outline" onClick={handleSaveDraft} disabled={isSubmitting}>
          {isSubmitting ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Save Draft
        </Button>
         <Button onClick={handlePublish} disabled={isSubmitting}>
          {isSubmitting ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Rocket className="mr-2 h-4 w-4" />}
          Publish
        </Button>
      </div>
    </div>
  );
};

export default HeaderBar;
