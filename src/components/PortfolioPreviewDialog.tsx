
import { FormProvider, useForm } from 'react-hook-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Portfolio, portfolioSchema } from '@/lib/portfolio-data';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import PortfolioTemplate from './portfolio-creator/PortfolioTemplate';

interface PortfolioPreviewDialogProps {
  portfolio: Portfolio | null;
  onOpenChange: (open: boolean) => void;
}

const PortfolioPreviewDialog = ({ portfolio, onOpenChange }: PortfolioPreviewDialogProps) => {
  const methods = useForm<Portfolio>({
    resolver: zodResolver(portfolioSchema),
  });

  useEffect(() => {
    if (portfolio) {
      methods.reset(portfolio);
    }
  }, [portfolio, methods]);

  const isOpen = !!portfolio;
  const portfolioData = methods.watch();

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{portfolio?.title}</DialogTitle>
          <DialogDescription>
            This is a preview of your portfolio. Close this window to return.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto -mx-6 -mb-6 bg-muted/40 p-4 rounded-lg">
            <FormProvider {...methods}>
                <PortfolioTemplate portfolioData={portfolioData} />
            </FormProvider>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PortfolioPreviewDialog;
