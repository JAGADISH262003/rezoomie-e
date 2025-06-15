
import { Loader2 } from 'lucide-react';
import React from 'react';

const ProcessingView = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-background gap-4">
      <Loader2 className="w-12 h-12 animate-spin text-primary" />
      <h2 className="text-xl font-semibold">Analyzing Your Document</h2>
      <p className="text-muted-foreground">Converting your file into an editable format...</p>
    </div>
  );
};

export default ProcessingView;
