
import { FormProvider, useForm } from 'react-hook-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import LivePreview from '@/components/resume-builder/LivePreview';
import { Resume, resumeSchema } from '@/lib/resume-data';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';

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
      <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>{resume?.title}</DialogTitle>
          <DialogDescription>
            This is a preview of your resume. Close this window to return.
          </DialogDescription>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto">
            <FormProvider {...methods}>
                <LivePreview isPreviewOnly={true} />
            </FormProvider>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ResumePreviewDialog;
