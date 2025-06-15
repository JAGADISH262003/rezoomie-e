
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { portfolioSchema, dummyPortfolio, Portfolio } from "@/lib/portfolio-data";
import HeaderBar from "@/components/portfolio-creator/HeaderBar";
import PortfolioMetadata from "@/components/portfolio-creator/PortfolioMetadata";
import PortfolioEditor from "@/components/portfolio-creator/PortfolioEditor";
import LivePreview from "@/components/portfolio-creator/LivePreview";
import ActionBar from "@/components/portfolio-creator/ActionBar";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const PortfolioCreator = () => {
  const location = useLocation();
  const portfolioToEdit = location.state?.portfolio as Portfolio | undefined;

  const methods = useForm<Portfolio>({
    resolver: zodResolver(portfolioSchema),
    defaultValues: portfolioToEdit || dummyPortfolio,
  });

  const [portfolioId, setPortfolioId] = useState<string | null>(portfolioToEdit?.id || null);
  const [isPublished, setIsPublished] = useState(portfolioToEdit?.status === 'Published');

  const onSubmit = (data: Portfolio) => {
    console.log("Portfolio data:", data);
    // Handle form submission
  };
  
  // Log form state changes for debugging
  useEffect(() => {
    const subscription = methods.watch((value, { name, type }) => {
      console.log('Form updated:', { value, name, type });
    });
    return () => subscription.unsubscribe();
  }, [methods.watch]);


  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="flex flex-col h-screen overflow-hidden bg-muted/20">
        <HeaderBar 
          portfolioId={portfolioId}
          setPortfolioId={setPortfolioId}
          isPublished={isPublished}
          setIsPublished={setIsPublished}
        />
        <main className="flex-1 overflow-hidden">
          <ResizablePanelGroup direction="horizontal" className="h-full">
            <ResizablePanel defaultSize={45} minSize={30}>
              <div className="flex flex-col gap-6 p-6 h-full overflow-y-auto">
                <PortfolioMetadata />
                <PortfolioEditor />
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={55} minSize={30}>
                <div className="p-6 h-full">
                    <LivePreview />
                </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </main>
        <ActionBar portfolioId={portfolioId} isPublished={isPublished} />
        <Toaster />
      </form>
    </FormProvider>
  );
};

export default PortfolioCreator;
