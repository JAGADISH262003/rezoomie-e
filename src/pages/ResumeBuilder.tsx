
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resumeSchema, dummyResume, Resume } from "@/lib/resume-data";
import HeaderBar from "@/components/resume-builder/HeaderBar";
import ResumeMetadata from "@/components/resume-builder/ResumeMetadata";
import ResumeForm from "@/components/resume-builder/ResumeForm";
import LivePreview from "@/components/resume-builder/LivePreview";
import ActionBar from "@/components/resume-builder/ActionBar";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import { usePrompt } from "@/hooks/usePrompt";

const ResumeBuilder = () => {
  const location = useLocation();
  const existingResume = location.state?.resume as Resume | undefined;
  // If we have an existing resume from location state, use its ID. Otherwise, start with null (new resume).
  const [resumeId, setResumeId] = useState<string | null>(existingResume?.id || null);

  const methods = useForm<Resume>({
    resolver: zodResolver(resumeSchema),
    defaultValues: existingResume || dummyResume,
  });

  usePrompt(
    "You have unsaved changes. Are you sure you want to leave?",
    methods.formState.isDirty
  );

  const onSubmit = (data: Resume) => {
    // The actual save logic is handled by ActionBar, but we keep this to satisfy the form handle
    console.log("Form submitted locally:", data);
  };

  return (
    <FormProvider {...methods}>
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #resume-preview-content, #resume-preview-content * {
            visibility: visible;
          }
          #resume-preview-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: auto;
          }
        }
      `}</style>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="flex flex-col h-screen overflow-hidden">
        <HeaderBar />
        <main className="flex-1 overflow-hidden">
          <ResizablePanelGroup direction="horizontal" className="h-full">
            <ResizablePanel defaultSize={50} minSize={30} className="print:hidden">
              <div className="flex flex-col gap-6 p-6 h-full overflow-y-auto">
                <ResumeMetadata />
                <ResumeForm />
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle className="print:hidden" />
            <ResizablePanel defaultSize={50} minSize={30}>
                <div id="resume-preview-content" className="p-6 h-full bg-muted/20">
                    <LivePreview />
                </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </main>
        <ActionBar resumeId={resumeId} setResumeId={setResumeId} />
      </form>
    </FormProvider>
  );
};

export default ResumeBuilder;
