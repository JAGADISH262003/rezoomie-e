import { useState } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { PlusCircle, Search, List, LayoutGrid, ChevronDown, FileText, MoreVertical, Edit, Eye, Download, Copy, Trash2 } from 'lucide-react';
import { dummyResumes, Resume } from '@/lib/resume-data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Link, useNavigate } from 'react-router-dom';
import ResumePreviewDialog from '@/components/ResumePreviewDialog';
import { v4 as uuidv4 } from 'uuid';
import { useToast } from '@/components/ui/use-toast';


// --- Resume Card for Grid View ---
const ResumeCard = ({ resume, onEdit, onPreview, onDuplicate, onDelete }: { resume: Resume; onEdit: () => void; onPreview: () => void; onDuplicate: () => void; onDelete: () => void; }) => (
  <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300">
    <CardHeader>
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 p-3 rounded-lg">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <div>
            <CardTitle className="text-lg font-bold">{resume.title}</CardTitle>
            <CardDescription>Last edited: 2 days ago</CardDescription>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="shrink-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={onEdit}><Edit className="mr-2 h-4 w-4" /> Edit</DropdownMenuItem>
            <DropdownMenuItem onClick={onPreview}><Eye className="mr-2 h-4 w-4" /> Preview</DropdownMenuItem>
            <DropdownMenuItem onClick={onPreview}><Download className="mr-2 h-4 w-4" /> Download</DropdownMenuItem>
            <DropdownMenuItem onClick={onDuplicate}><Copy className="mr-2 h-4 w-4" /> Duplicate</DropdownMenuItem>
            <DropdownMenuSeparator />
            <AlertDialogTrigger asChild>
                <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive" onClick={onDelete}>
                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                </DropdownMenuItem>
            </AlertDialogTrigger>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </CardHeader>
    <CardContent className="flex-grow">
      <div className="flex gap-2 flex-wrap">
        <Badge variant="secondary">Draft</Badge>
        {resume.tags?.split(',').map((tag) => (
          <Badge key={tag.trim()} variant="outline" className="font-normal">{tag.trim()}</Badge>
        ))}
      </div>
    </CardContent>
    <CardFooter className="flex gap-2">
      <Button variant="outline" size="sm" className="w-full" onClick={onEdit}><Edit className="mr-2 h-4 w-4" /> Edit</Button>
      <Button size="sm" className="w-full" onClick={onPreview}><Eye className="mr-2 h-4 w-4" /> Preview</Button>
    </CardFooter>
  </Card>
);

// --- Resume Item for List View ---
const ResumeListItem = ({ resume, onEdit, onPreview, onDuplicate, onDelete }: { resume: Resume; onEdit: () => void; onPreview: () => void; onDuplicate: () => void; onDelete: () => void; }) => (
    <Card className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-4 flex-1 truncate">
        <FileText className="h-6 w-6 text-primary shrink-0" />
        <div className="truncate">
          <p className="font-semibold truncate">{resume.title}</p>
          <p className="text-sm text-muted-foreground">Last edited: 2 days ago</p>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-2 mx-4">
        <Badge variant="secondary">Draft</Badge>
        {resume.tags?.split(',').slice(0, 2).map((tag) => (
          <Badge key={tag.trim()} variant="outline" className="font-normal">{tag.trim()}</Badge>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" className="hidden sm:inline-flex" onClick={onEdit}><Edit className="mr-2 h-4 w-4" /> Edit</Button>
        <Button variant="ghost" size="sm" className="hidden sm:inline-flex" onClick={onPreview}><Eye className="mr-2 h-4 w-4" /> Preview</Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="shrink-0"><MoreVertical className="h-4 w-4" /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem className="sm:hidden" onClick={onEdit}><Edit className="mr-2 h-4 w-4" /> Edit</DropdownMenuItem>
            <DropdownMenuItem className="sm:hidden" onClick={onPreview}><Eye className="mr-2 h-4 w-4" /> Preview</DropdownMenuItem>
            <DropdownMenuItem onClick={onPreview}><Download className="mr-2 h-4 w-4" /> Download</DropdownMenuItem>
            <DropdownMenuItem onClick={onDuplicate}><Copy className="mr-2 h-4 w-4" /> Duplicate</DropdownMenuItem>
            <DropdownMenuSeparator />
             <AlertDialogTrigger asChild>
                <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive" onClick={onDelete}>
                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                </DropdownMenuItem>
            </AlertDialogTrigger>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </Card>
);


// --- Main "My Resumes" Page Component ---
const MyResumes = () => {
  const [resumes, setResumes] = useState<Resume[]>(dummyResumes);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const navigate = useNavigate();
  const [previewingResume, setPreviewingResume] = useState<Resume | null>(null);
  const [deletingResume, setDeletingResume] = useState<Resume | null>(null);
  const { toast } = useToast();

  const handleEdit = (resume: Resume) => {
    navigate('/resume-builder', { state: { resume } });
  };

  const handlePreview = (resume: Resume) => {
    setPreviewingResume(resume);
  };

  const handleDuplicate = (resumeToDuplicate: Resume) => {
    const newResume: Resume = {
      ...resumeToDuplicate,
      id: uuidv4(),
      title: `${resumeToDuplicate.title} (Copy)`,
    };
    setResumes(prev => [newResume, ...prev]);
    toast({
      title: "Resume Duplicated",
      description: `"${resumeToDuplicate.title}" has been copied.`,
    });
  };

  const handleDeleteConfirm = () => {
    if (!deletingResume) return;
    setResumes(prev => prev.filter(r => r.id !== deletingResume.id));
    toast({
      title: "Resume Deleted",
      description: `"${deletingResume.title}" has been permanently deleted.`,
      variant: "destructive",
    });
    setDeletingResume(null);
  };
  
  if (resumes.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] text-center p-8">
            <FileText className="w-16 h-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-2">You haven’t created a resume yet.</h2>
            <p className="text-muted-foreground mb-6 max-w-md">Get started by creating your first resume. It only takes a few minutes!</p>
            <Button onClick={() => setResumes(dummyResumes)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Create Your First Resume
            </Button>
        </div>
    )
  }

  return (
    <AlertDialog>
      <div className="space-y-6">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
              <h1 className="text-3xl font-bold tracking-tight">My Resumes</h1>
              <p className="text-muted-foreground">View, manage, and organize all your created resumes.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild>
              <Link to="/resume-builder">
                <PlusCircle className="mr-2 h-4 w-4" /> New Resume
              </Link>
            </Button>
          </div>
        </header>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-lg bg-card">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search resumes..." className="pl-10 w-full sm:w-64" />
          </div>
          <div className="flex items-center gap-2">
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                      <Button variant="outline">Sort by <ChevronDown className="ml-2 h-4 w-4" /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                      <DropdownMenuItem>Last Edited</DropdownMenuItem>
                      <DropdownMenuItem>A-Z</DropdownMenuItem>
                      <DropdownMenuItem>Created Date</DropdownMenuItem>
                  </DropdownMenuContent>
              </DropdownMenu>
              <div className="flex items-center gap-1 p-1 rounded-md bg-muted">
                  <Button variant={view === 'grid' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('grid')}><LayoutGrid className="h-4 w-4" /></Button>
                  <Button variant={view === 'list' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('list')}><List className="h-4 w-4" /></Button>
              </div>
          </div>
        </div>

        <div className={cn("gap-6", view === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3' : 'flex flex-col')}>
          {resumes.map(resume =>
            view === 'grid' 
                ? <ResumeCard key={resume.id} resume={resume} onEdit={() => handleEdit(resume)} onPreview={() => handlePreview(resume)} onDuplicate={() => handleDuplicate(resume)} onDelete={() => setDeletingResume(resume)} /> 
                : <ResumeListItem key={resume.id} resume={resume} onEdit={() => handleEdit(resume)} onPreview={() => handlePreview(resume)} onDuplicate={() => handleDuplicate(resume)} onDelete={() => setDeletingResume(resume)} />
          )}
        </div>
        
        <Pagination>
          <PaginationContent>
            <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
            <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
            <PaginationItem><PaginationNext href="#" /></PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>

      <ResumePreviewDialog resume={previewingResume} onOpenChange={() => setPreviewingResume(null)} />

       <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete "{deletingResume?.title}"
            and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => setDeletingResume(null)}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDeleteConfirm} className={buttonVariants({ variant: "destructive" })}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default MyResumes;
