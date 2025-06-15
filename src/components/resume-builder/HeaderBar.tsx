
import { Button } from "@/components/ui/button";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Save, Share2, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { useFormContext } from "react-hook-form";
import { Resume } from "@/lib/resume-data";

const HeaderBar = () => {
  const { handleSubmit } = useFormContext<Resume>();

  const onSave = (data: Resume) => {
    console.log("Saving resume data:", data);
    // Here you would typically save the data to a backend or localStorage.
    alert("Resume data saved to console!");
  };

  const handleExport = () => {
    // This triggers the browser's print dialog, which can be used to save as PDF.
    window.print();
  };

  const handlePreview = () => {
    const previewContent = document.getElementById('resume-preview-content');
    if (previewContent) {
      previewContent.requestFullscreen();
    }
  };


  return (
    <div className="flex items-center justify-between p-4 bg-background border-b sticky top-0 z-10 print:hidden">
      <div className="flex-1">
        <h1 className="text-2xl font-bold">Resume Builder</h1>
        <Breadcrumb className="hidden md:flex mt-1">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Resume Builder</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" onClick={handleSubmit(onSave)}>
          <Save className="mr-2" />
          Save
        </Button>
        <Button variant="outline" onClick={handleExport}>
          <Share2 className="mr-2" />
          Export
        </Button>
        <Button variant="outline" onClick={handlePreview}>
          <Eye className="mr-2" />
          Preview
        </Button>
      </div>
    </div>
  );
};

export default HeaderBar;
