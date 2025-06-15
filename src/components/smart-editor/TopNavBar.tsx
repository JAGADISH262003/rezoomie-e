
import React from 'react';
import { Button } from '@/components/ui/button';
import { FileText, Download, Upload, X } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface TopNavBarProps {
    onExit: () => void;
}

const TopNavBar: React.FC<TopNavBarProps> = ({ onExit }) => {
    return (
        <header className="flex items-center justify-between h-14 px-4 border-b bg-background z-10 shrink-0">
            <div className="flex items-center gap-2">
                <img src="/favicon.ico" alt="Rezoomie Logo" className="h-6 w-6"/>
                <span className="font-bold">Smart Editor</span>
                <span className="text-sm text-muted-foreground ml-4">Status: All changes saved</span>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="sm"><FileText className="mr-2 h-4 w-4"/> Preview</Button>
                <Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4"/> Download</Button>
                <Button size="sm"><Upload className="mr-2 h-4 w-4"/> Publish</Button>
                <Separator orientation="vertical" className="h-6 mx-2" />
                <Button variant="ghost" size="icon" onClick={onExit} aria-label="Exit Editor">
                    <X />
                </Button>
            </div>
        </header>
    );
};

export default TopNavBar;
