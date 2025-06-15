
import { FormProvider, useForm } from 'react-hook-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import LivePreview from '@/components/resume-builder/LivePreview';
import { Resume, resumeSchema } from '@/lib/resume-data';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { Button } from './ui/button';
import { Download } from 'lucide-react';

interface ResumePreviewDialogProps {
  resume: Resume | null;
  onOpenChange: (open: boolean) => void;
}

const ResumePreviewDialog = ({ resume, onOpenChange }: ResumePreviewDialogProps) => {
  const methods = useForm<Resume>({
    resolver: zodResolver(resumeSchema),
  });

  useEffect(() => {
    if (resume) {
      methods.reset(resume);
    }
  }, [resume, methods]);

  const isOpen = !!resume;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
       <style>{`
        @media print {
          body > * {
            visibility: hidden;
          }
          .resume-preview-dialog-content,
          .resume-preview-dialog-content * {
            visibility: visible;
          }
          .resume-preview-dialog-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto;
            border: none;
            box-shadow: none;
            padding: 0;
            margin: 0;
            max-width: 100%;
          }
           #resume-paper {
            box-shadow: none !important;
            margin: 0 !important;
            border-radius: 0 !important;
            transform: scale(1) !important;
           }
          .dialog-header-container {
            display: none;
          }
        }
      `}</style>
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col resume-preview-dialog-content">
        <div className="dialog-header-container">
            <DialogHeader>
              <div className="flex justify-between items-center">
                <div>
                  <DialogTitle>{resume?.title}</DialogTitle>
                  <DialogDescription>
                    This is a preview of your resume. Close this window to return.
                  </DialogDescription>
                </div>
                <Button variant="outline" onClick={() => window.print()}>
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </div>
            </DialogHeader>
        </div>
        <div className="flex-1 overflow-y-auto -mx-6 -mb-6">
            <FormProvider {...methods}>
                <LivePreview isPreviewOnly={true} />
            </FormProvider>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResumePreviewDialog;
