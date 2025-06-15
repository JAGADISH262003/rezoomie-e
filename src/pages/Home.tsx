
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, LayoutDashboard, LayoutTemplate } from "lucide-react";
import { Link } from "react-router-dom";
import ActivitySummary from "@/components/home/ActivitySummary";
import RecentActivity from "@/components/home/RecentActivity";
import PinnedItems from "@/components/home/PinnedItems";
import TemplateSpotlight from "@/components/home/TemplateSpotlight";
import QuickTips from "@/components/home/QuickTips";

const Home = () => {
  return (
    <div className="container mx-auto">
      <div className="flex flex-col gap-8">
        <Card className="w-full">
          <CardHeader>
            <CardTitle className="text-3xl">Hey Sarah 👋 Ready to build today?</CardTitle>
            <CardDescription>Get started by creating a new document or browsing our templates.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="hover-scale">
              <Link to="/resume-builder">
                <FileText className="mr-2 h-4 w-4" />
                Create Resume
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="hover-scale">
              <Link to="/portfolio-creator">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Create Portfolio
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="hover-scale">
              <Link to="/templates">
                <LayoutTemplate className="mr-2 h-4 w-4" />
                Browse Templates
              </Link>
            </Button>
          </CardContent>
        </Card>
        
        <ActivitySummary />

        <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <PinnedItems />
            </div>
            <div className="lg:col-span-1 flex flex-col gap-8">
                <RecentActivity />
                <QuickTips />
            </div>
        </div>

        <TemplateSpotlight />

      </div>
    </div>
  );
};

export default Home;
