
import React from 'react';
import { Button } from '@/components/ui/button';
import { Undo, Redo, Save } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const BottomToolbar = () => {
    return (
        <footer className="flex items-center justify-center h-14 px-4 border-t bg-background shadow-inner z-10 shrink-0">
            <div className="flex items-center gap-2 p-1 bg-muted rounded-lg">
                <Button variant="ghost" size="sm"><Undo className="mr-2"/> Undo</Button>
                <Button variant="ghost" size="sm"><Redo className="mr-2"/> Redo</Button>
                <Separator orientation="vertical" className="h-6" />
                <Button variant="ghost" size="sm">Switch Layout</Button>
                <Button variant="ghost" size="sm">Toggle Gridlines</Button>
                <Separator orientation="vertical" className="h-6" />
                <Button size="sm"><Save className="mr-2"/> Save Changes</Button>
            </div>
        </footer>
    );
};

export default BottomToolbar;
