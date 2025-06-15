
import { Button } from "@/components/ui/button";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Save, Share2, Eye, Rocket } from "lucide-react";
import { Link } from "react-router-dom";

const HeaderBar = () => {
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
        <Button variant="outline">
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
        <Button variant="outline">
          <Eye className="mr-2 h-4 w-4" />
          Preview
        </Button>
         <Button>
          <Rocket className="mr-2 h-4 w-4" />
          Publish
        </Button>
      </div>
    </div>
  );
};

export default HeaderBar;
