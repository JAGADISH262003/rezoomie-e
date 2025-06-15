
import React, { useState } from 'react';
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resumeSchema, dummyResume, Resume } from "@/lib/resume-data";
import UploadPanel from '@/components/smart-editor/UploadPanel';
import ProcessingView from '@/components/smart-editor/ProcessingView';
import EditorLayout from '@/components/smart-editor/EditorLayout';
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

const SmartEditor = () => {
    const [status, setStatus] = useState<'idle' | 'processing' | 'editing'>('idle');
    
    const methods = useForm<Resume>({
        resolver: zodResolver(resumeSchema),
        defaultValues: {}, // Initially empty
    });

    const handleFileUpload = (file: File) => {
        console.log("File uploaded:", file.name);
        setStatus('processing');
        toast.info("Parsing your document...", { description: "This might take a few moments." });

        // Simulate file processing
        setTimeout(() => {
            methods.reset(dummyResume); // Populate form with dummy data
            setStatus('editing');
            toast.success("Success!", { description: "Your document has been converted." });
        }, 3000);
    };

    const handleTrySample = () => {
        setStatus('processing');
        toast.info("Loading sample resume...");

        setTimeout(() => {
            methods.reset(dummyResume);
            setStatus('editing');
            toast.success("Sample loaded!", { description: "You can now edit the content." });
        }, 1500);
    };

    const handleExit = () => {
        setStatus('idle');
        methods.reset({});
    }

    return (
        <div className="h-full w-full">
            {status === 'idle' && <UploadPanel onFileUpload={handleFileUpload} onTrySample={handleTrySample} />}
            {status === 'processing' && <ProcessingView />}
            {status === 'editing' && (
                <FormProvider {...methods}>
                    <EditorLayout onExit={handleExit} />
                </FormProvider>
            )}
            <Toaster richColors />
        </div>
    );
};

export default SmartEditor;
