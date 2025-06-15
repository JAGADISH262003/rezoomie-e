
import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface UploadPanelProps {
  onFileUpload: (file: File) => void;
  onTrySample: () => void;
}

const UploadPanel: React.FC<UploadPanelProps> = ({ onFileUpload, onTrySample }) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileUpload(acceptedFiles[0]);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
    },
    maxFiles: 1,
  });

  return (
    <div className="flex flex-col items-center justify-center h-full bg-background p-8 text-center">
      <div 
        {...getRootProps()} 
        className={`w-full max-w-2xl border-2 border-dashed rounded-xl p-12 cursor-pointer transition-all duration-300 ${isDragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
          <Upload className={`w-16 h-16 transition-transform duration-300 ${isDragActive ? 'scale-110' : ''}`} />
          <h2 className="text-2xl font-bold text-foreground">Drag & Drop Your File Here</h2>
          <p>or click to browse your files</p>
          <p className="text-sm mt-4">Supported formats: PDF, DOCX, PNG, JPG</p>
        </div>
      </div>
      <p className="text-muted-foreground my-6">or</p>
      <Button onClick={onTrySample} variant="outline">
        Try with a Sample Resume
      </Button>
    </div>
  );
};

export default UploadPanel;
