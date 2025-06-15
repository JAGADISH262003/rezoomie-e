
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
import { PlusCircle, Search, List, LayoutGrid, ChevronDown, Briefcase, MoreVertical, Edit, Eye, Copy, Trash2, Link2 } from 'lucide-react';
import { dummyPortfolios, Portfolio } from '@/lib/portfolio-data';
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
import { useToast } from '@/components/ui/use-toast';
import { v4 as uuidv4 } from 'uuid';
import PortfolioPreviewDialog from '@/components/PortfolioPreviewDialog';

// --- Portfolio Card for Grid View ---
const PortfolioCard = ({ portfolio, onEdit, onView, onCopyLink, onDuplicate, onDelete }: { portfolio: Portfolio; onEdit: () => void; onView: () => void; onCopyLink: () => void; onDuplicate: () => void; onDelete: () => void; }) => (
  <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300 overflow-hidden">
    <CardHeader className="p-0 border-b">
      <div className="aspect-video bg-muted">
        {portfolio.projects[0]?.imageUrl ? (
          <img src={portfolio.projects[0].imageUrl} alt={portfolio.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-primary/10">
            <Briefcase className="w-12 h-12 text-muted-foreground" />
          </div>
        )}
      </div>
    </CardHeader>
    <CardContent className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
                <CardTitle className="text-lg font-bold truncate">{portfolio.title}</CardTitle>
                <CardDescription>Last updated: 3 days ago</CardDescription>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="shrink-0 -mt-2 -mr-2">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onEdit}><Edit className="mr-2 h-4 w-4" /> Edit</DropdownMenuItem>
                <DropdownMenuItem onClick={onView}><Eye className="mr-2 h-4 w-4" /> View</DropdownMenuItem>
                <DropdownMenuItem onClick={onCopyLink}><Link2 className="mr-2 h-4 w-4" /> Copy Link</DropdownMenuItem>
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
        <div className="flex gap-2 flex-wrap">
            <Badge variant={portfolio.status === 'Published' ? 'default' : 'secondary'}>
                {portfolio.status}
            </Badge>
            {portfolio.tags?.split(',').slice(0, 2).map((tag) => (
              <Badge key={tag.trim()} variant="outline" className="font-normal">{tag.trim()}</Badge>
            ))}
        </div>
    </CardContent>
    <CardFooter className="flex gap-2">
      <Button variant="outline" size="sm" className="w-full" onClick={onEdit}><Edit className="mr-2 h-4 w-4" /> Edit</Button>
      <Button size="sm" className="w-full" onClick={onView}><Eye className="mr-2 h-4 w-4" /> View</Button>
    </CardFooter>
  </Card>
);

// --- Portfolio Item for List View ---
const PortfolioListItem = ({ portfolio, onEdit, onView, onCopyLink, onDuplicate, onDelete }: { portfolio: Portfolio; onEdit: () => void; onView: () => void; onCopyLink: () => void; onDuplicate: () => void; onDelete: () => void; }) => (
    <Card className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors">
      <div className="flex items-center gap-4 flex-1 truncate">
        <Briefcase className="h-6 w-6 text-primary shrink-0" />
        <div className="truncate">
          <p className="font-semibold truncate">{portfolio.title}</p>
          <p className="text-sm text-muted-foreground">Last updated: 3 days ago</p>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-2 mx-4">
        <Badge variant={portfolio.status === 'Published' ? 'default' : 'secondary'}>{portfolio.status}</Badge>
        {portfolio.tags?.split(',').slice(0, 2).map((tag) => (
          <Badge key={tag.trim()} variant="outline" className="font-normal">{tag.trim()}</Badge>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" className="hidden sm:inline-flex" onClick={onEdit}><Edit className="mr-2 h-4 w-4" /> Edit</Button>
        <Button variant="ghost" size="sm" className="hidden sm:inline-flex" onClick={onView}><Eye className="mr-2 h-4 w-4" /> View</Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="shrink-0"><MoreVertical className="h-4 w-4" /></Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem className="sm:hidden" onClick={onEdit}><Edit className="mr-2 h-4 w-4" /> Edit</DropdownMenuItem>
            <DropdownMenuItem className="sm:hidden" onClick={onView}><Eye className="mr-2 h-4 w-4" /> View</DropdownMenuItem>
            <DropdownMenuItem onClick={onCopyLink}><Link2 className="mr-2 h-4 w-4" /> Copy Link</DropdownMenuItem>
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

// --- Main "My Portfolios" Page Component ---
const MyPortfolios = () => {
  const [portfolios, setPortfolios] = useState<Portfolio[]>(dummyPortfolios);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const navigate = useNavigate();
  const { toast } = useToast();
  const [previewingPortfolio, setPreviewingPortfolio] = useState<Portfolio | null>(null);
  const [deletingPortfolio, setDeletingPortfolio] = useState<Portfolio | null>(null);

  const handleEdit = (portfolio: Portfolio) => {
    navigate('/portfolio-creator', { state: { portfolio } });
  };

  const handlePreview = (portfolio: Portfolio) => {
    setPreviewingPortfolio(portfolio);
  };
  
  const handleCopyLink = (portfolio: Portfolio) => {
    const url = `${window.location.origin}/portfolios/${portfolio.slug}`;
    navigator.clipboard.writeText(url);
    toast({
      title: "Link Copied!",
      description: "Portfolio link copied. Note: A public page for this link is needed.",
    });
  };

  const handleDuplicate = (portfolioToDuplicate: Portfolio) => {
    const newPortfolio: Portfolio = {
      ...portfolioToDuplicate,
      id: uuidv4(),
      title: `${portfolioToDuplicate.title} (Copy)`,
      slug: `${portfolioToDuplicate.slug}-copy-${uuidv4().slice(0,4)}`,
    };
    setPortfolios(prev => [newPortfolio, ...prev]);
    toast({
      title: "Portfolio Duplicated",
      description: `"${portfolioToDuplicate.title}" has been copied.`,
    });
  };

  const handleDeleteConfirm = () => {
    if (!deletingPortfolio) return;
    setPortfolios(prev => prev.filter(p => p.id !== deletingPortfolio.id));
    toast({
      title: "Portfolio Deleted",
      description: `"${deletingPortfolio.title}" has been permanently deleted.`,
      variant: "destructive",
    });
    setDeletingPortfolio(null);
  };
  
  if (portfolios.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] text-center p-8">
            <Briefcase className="w-16 h-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-bold mb-2">You haven’t created a portfolio yet.</h2>
            <p className="text-muted-foreground mb-6 max-w-md">Ready to showcase your work? Create your first portfolio to get started.</p>
            <Button onClick={() => setPortfolios(dummyPortfolios)}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Create Your First Portfolio
            </Button>
        </div>
    )
  }

  return (
    <AlertDialog>
      <div className="space-y-6">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
              <h1 className="text-3xl font-bold tracking-tight">My Portfolios</h1>
              <p className="text-muted-foreground">Showcase your best work. Manage your portfolios here.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild>
              <Link to="/portfolio-creator">
                <PlusCircle className="mr-2 h-4 w-4" /> New Portfolio
              </Link>
            </Button>
          </div>
        </header>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-lg bg-card">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search portfolios..." className="pl-10 w-full sm:w-64" />
          </div>
          <div className="flex items-center gap-2">
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                      <Button variant="outline">Sort by <ChevronDown className="ml-2 h-4 w-4" /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                      <DropdownMenuItem>Last Updated</DropdownMenuItem>
                      <DropdownMenuItem>A-Z</DropdownMenuItem>
                      <DropdownMenuItem>Creation Date</DropdownMenuItem>
                  </DropdownMenuContent>
              </DropdownMenu>
              <div className="flex items-center gap-1 p-1 rounded-md bg-muted">
                  <Button variant={view === 'grid' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('grid')}><LayoutGrid className="h-4 w-4" /></Button>
                  <Button variant={view === 'list' ? 'secondary' : 'ghost'} size="icon" onClick={() => setView('list')}><List className="h-4 w-4" /></Button>
              </div>
          </div>
        </div>

        <div className={cn("gap-6", view === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3' : 'flex flex-col')}>
          {portfolios.map(portfolio =>
            view === 'grid' 
                ? <PortfolioCard key={portfolio.id} portfolio={portfolio} onEdit={() => handleEdit(portfolio)} onView={() => handlePreview(portfolio)} onCopyLink={() => handleCopyLink(portfolio)} onDuplicate={() => handleDuplicate(portfolio)} onDelete={() => setDeletingPortfolio(portfolio)} /> 
                : <PortfolioListItem key={portfolio.id} portfolio={portfolio} onEdit={() => handleEdit(portfolio)} onView={() => handlePreview(portfolio)} onCopyLink={() => handleCopyLink(portfolio)} onDuplicate={() => handleDuplicate(portfolio)} onDelete={() => setDeletingPortfolio(portfolio)} />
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

       <PortfolioPreviewDialog portfolio={previewingPortfolio} onOpenChange={() => setPreviewingPortfolio(null)} />

       <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete "{deletingPortfolio?.title}"
            and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => setDeletingPortfolio(null)}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDeleteConfirm} className={buttonVariants({ variant: "destructive" })}>Delete</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default MyPortfolios;
