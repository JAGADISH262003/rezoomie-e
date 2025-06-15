import { Button } from "@/components/ui/button";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Save, Eye, Rocket, RefreshCw } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useFormContext } from "react-hook-form";
import { Portfolio } from "@/lib/portfolio-data";
import { useToast } from "@/components/ui/use-toast";
import { supabase } from "@/integrations/supabase/client";

const HeaderBar = () => {
  const { handleSubmit, formState: { isSubmitting } } = useFormContext<Portfolio>();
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
  
  const handleSaveChanges = handleSubmit((data) => onSave(data, 'Draft'));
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
        <Button variant="outline" onClick={handleSaveChanges} disabled={isSubmitting}>
          {isSubmitting ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
          Save Changes
        </Button>
        <Button variant="outline" disabled>
          <Eye className="mr-2 h-4 w-4" />
          Preview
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
