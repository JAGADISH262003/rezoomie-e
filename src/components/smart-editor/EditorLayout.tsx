
import React from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import TopNavBar from './TopNavBar';
import SectionEditor from './SectionEditor';
import LivePreview from './LivePreview';
import BottomToolbar from './BottomToolbar';

interface EditorLayoutProps {
    onExit: () => void;
}

const EditorLayout: React.FC<EditorLayoutProps> = ({ onExit }) => {
    return (
        <div className="flex flex-col h-full bg-muted/40">
            <TopNavBar onExit={onExit} />
            <main className="flex-1 overflow-hidden">
                <ResizablePanelGroup direction="horizontal" className="h-full">
                    <ResizablePanel defaultSize={45} minSize={30}>
                        <div className="h-full overflow-y-auto p-6">
                            <SectionEditor />
                        </div>
                    </ResizablePanel>
                    <ResizableHandle withHandle />
                    <ResizablePanel defaultSize={55} minSize={30}>
                        <div className="p-6 h-full bg-background shadow-inner">
                            <LivePreview />
                        </div>
                    </ResizablePanel>
                </ResizablePanelGroup>
            </main>
            <BottomToolbar />
        </div>
    );
};

export default EditorLayout;
