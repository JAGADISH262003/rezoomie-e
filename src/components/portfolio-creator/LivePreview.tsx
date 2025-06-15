
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFormContext } from "react-hook-form";
import { Portfolio } from "@/lib/portfolio-data";
import PortfolioTemplate from "./PortfolioTemplate";
import { useState } from "react";
import { cn } from "@/lib/utils";

const LivePreview = () => {
  const { watch } = useFormContext<Portfolio>();
  const portfolioData = watch();
  const [template, setTemplate] = useState('default');
  const [colorTheme, setColorTheme] = useState('blue');

  const colorOptions = [
    { name: 'blue', className: 'bg-blue-500 hover:bg-blue-600 border-blue-600' },
    { name: 'green', className: 'bg-green-500 hover:bg-green-600 border-green-600' },
    { name: 'purple', className: 'bg-purple-500 hover:bg-purple-600 border-purple-600' },
  ];

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-card border rounded-lg">
          <Select value={template} onValueChange={setTemplate}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Template" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Default</SelectItem>
              <SelectItem value="minimal">Minimal (Serif)</SelectItem>
              <SelectItem value="bold">Bold (Sans)</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-muted-foreground">Color:</p>
            {colorOptions.map(opt => (
                <Button 
                    key={opt.name}
                    variant="outline" 
                    size="icon" 
                    className={cn(
                        "w-8 h-8 rounded-full border-2",
                        opt.className,
                        colorTheme === opt.name && "ring-2 ring-ring ring-offset-2"
                    )}
                    onClick={() => setColorTheme(opt.name)}
                >
                    <span className="sr-only">{opt.name}</span>
                </Button>
            ))}
          </div>
      </div>
      
      <div id="portfolio-preview-content" className="flex-1 bg-muted/40 p-4 rounded-lg border overflow-y-auto shadow-inner">
          <PortfolioTemplate portfolioData={portfolioData} template={template} colorTheme={colorTheme} />
      </div>
    </div>
  );
};

export default LivePreview;
