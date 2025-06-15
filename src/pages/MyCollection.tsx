
import { useState, useMemo } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from '@/components/ui/dropdown-menu';
import { PlusCircle, Search, ChevronDown, FileText, Briefcase, MoreVertical, Edit, Eye, Download, Copy, Trash2, Link2 } from 'lucide-react';
import { Resume } from '@/lib/resume-data';
import { Portfolio } from '@/lib/portfolio-data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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
import { cn } from '@/lib/utils';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Skeleton } from '@/components/ui/skeleton';


type CollectionItem = 
  | { type: 'resume'; data: Resume }
  | { type: 'portfolio'; data: Portfolio };

const CollectionItemCard = ({ item }: { item: CollectionItem }) => {
  const isResume = item.type === 'resume';
  const { data } = item;
  const title = data.title;
  const tags = data.tags?.split(',').slice(0, 2) || [];
  const status = isResume ? 'Draft' : (data as Portfolio).status;
  const thumbnail = !isResume && (data as Portfolio).projects[0]?.imageUrl ? (data as Portfolio).projects[0].imageUrl : null;
  const cardIcon = isResume ? <FileText className="w-12 h-12 text-muted-foreground" /> : <Briefcase className="w-12 h-12 text-muted-foreground" />;

  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300 overflow-hidden">
        <CardHeader className={cn("p-0 border-b", thumbnail ? "aspect-video bg-muted" : "")}>
         {thumbnail ? (
            <img src={thumbnail} alt={title} className="w-full h-full object-cover" />
         ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary/5 py-10">
                {cardIcon}
            </div>
         )}
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
                <CardTitle className="text-lg font-bold truncate">{title}</CardTitle>
                <CardDescription>Last updated: 3 days ago</CardDescription>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="shrink-0 -mt-2 -mr-2">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem><Edit className="mr-2 h-4 w-4" /> Edit</DropdownMenuItem>
                <DropdownMenuItem><Eye className="mr-2 h-4 w-4" /> View</DropdownMenuItem>
                 {!isResume && status === 'Published' && <DropdownMenuItem><Link2 className="mr-2 h-4 w-4" /> Copy Link</DropdownMenuItem>}
                 {isResume && <DropdownMenuItem><Download className="mr-2 h-4 w-4" /> Download</DropdownMenuItem>}
                <DropdownMenuItem><Copy className="mr-2 h-4 w-4" /> Duplicate</DropdownMenuItem>
                <DropdownMenuSeparator />
                <AlertDialogTrigger asChild>
                    <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                    </DropdownMenuItem>
                </AlertDialogTrigger>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
        <div className="flex gap-2 flex-wrap items-center">
            <Badge variant={status === 'Published' ? 'default' : 'secondary'}>{status}</Badge>
            {tags.map((tag) => (
              <Badge key={tag.trim()} variant="outline" className="font-normal">{tag.trim()}</Badge>
            ))}
        </div>
      </CardContent>
      <CardFooter className="flex gap-2">
        <Button variant="outline" size="sm" className="w-full"><Edit className="mr-2 h-4 w-4" /> Edit</Button>
        <Button size="sm" className="w-full"><Eye className="mr-2 h-4 w-4" /> View</Button>
      </CardFooter>
    </Card>
  );
};


const MyCollection = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all'); // all, resume, portfolio
    const [sortBy, setSortBy] = useState('last-edited'); // last-edited, a-z, created-date
    
    const fetchCollection = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return [];

      const { data: resumesData, error: resumesError } = await supabase
        .from('resumes')
        .select('data')
        .eq('user_id', user.id)
        .eq('is_deleted', false);
      
      if (resumesError) {
        console.error('Error fetching resumes:', resumesError);
        return [];
      }
      
      const { data: portfoliosData, error: portfoliosError } = await supabase
        .from('portfolios')
        .select('data')
        .eq('user_id', user.id)
        .eq('is_deleted', false);

      if (portfoliosError) {
        console.error('Error fetching portfolios:', portfoliosError);
        return [];
      }
      
      const resumes: CollectionItem[] = (resumesData || []).map(r => ({ type: 'resume', data: r.data as Resume }));
      const portfolios: CollectionItem[] = (portfoliosData || []).map(p => ({ type: 'portfolio', data: p.data as Portfolio }));

      // a real implementation would sort by date
      return [...resumes, ...portfolios];
    }

    const { data: items, isLoading } = useQuery({
      queryKey: ['collection'],
      queryFn: fetchCollection
    });

    const filteredItems = useMemo(() => {
        if (!items) return [];
        return items
            .filter(item => {
                if (filterType === 'all') return true;
                return item.type === filterType;
            })
            .filter(item => {
                const title = item.data.title.toLowerCase();
                const tags = item.data.tags?.toLowerCase() || '';
                const term = searchTerm.toLowerCase();
                return title.includes(term) || tags.includes(term);
            });
    }, [items, filterType, searchTerm, sortBy]);

    const stats = useMemo(() => ({
        total: items?.length || 0,
        resumes: items?.filter(i => i.type === 'resume').length || 0,
        portfolios: items?.filter(i => i.type === 'portfolio').length || 0,
    }), [items]);


    if (isLoading) {
      return (
        <div className="space-y-6">
          <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                  <h1 className="text-3xl font-bold tracking-tight">My Collection</h1>
                  <p className="text-muted-foreground">View, manage, and organize all your created content.</p>
              </div>
          </header>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i}>
                      <Skeleton className="h-40 w-full" />
                      <CardContent className="p-6 space-y-2">
                          <Skeleton className="h-5 w-3/4" />
                          <Skeleton className="h-4 w-1/2" />
                      </CardContent>
                      <CardFooter>
                          <Skeleton className="h-10 w-full" />
                      </CardFooter>
                  </Card>
              ))}
          </div>
        </div>
      )
    }

    if (!isLoading && (!items || items.length === 0)) {
        return (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] text-center p-8">
                <FileText className="w-16 h-16 text-muted-foreground mb-4" />
                <h2 className="text-2xl font-bold mb-2">You haven’t created anything yet!</h2>
                <p className="text-muted-foreground mb-6 max-w-md">Get started by creating your first resume or portfolio.</p>
                <div className="flex gap-4">
                    <Button><PlusCircle className="mr-2 h-4 w-4" /> Create Resume</Button>
                    <Button variant="secondary"><PlusCircle className="mr-2 h-4 w-4" /> Create Portfolio</Button>
                </div>
            </div>
        )
    }

    return (
        <AlertDialog>
            <div className="space-y-6">
                <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">My Collection</h1>
                        <p className="text-muted-foreground">View, manage, and organize all your created content.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button><PlusCircle className="mr-2 h-4 w-4" /> New Resume</Button>
                        <Button variant="secondary"><PlusCircle className="mr-2 h-4 w-4" /> New Portfolio</Button>
                    </div>
                </header>

                 <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
                            <Briefcase className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">{stats.total}</div></CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Resumes Created</CardTitle>
                            <FileText className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">{stats.resumes}</div></CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Portfolios Created</CardTitle>
                            <Briefcase className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent><div className="text-2xl font-bold">{stats.portfolios}</div></CardContent>
                    </Card>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-4 border rounded-lg bg-card">
                    <div className="relative w-full sm:w-auto">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            placeholder="Search by title or tag..." 
                            className="pl-10 w-full sm:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                         <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">
                                    {filterType === 'all' ? 'All Types' : filterType === 'resume' ? 'Resumes' : 'Portfolios'}
                                    <ChevronDown className="ml-2 h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuRadioGroup value={filterType} onValueChange={setFilterType}>
                                    <DropdownMenuRadioItem value="all">All Types</DropdownMenuRadioItem>
                                    <DropdownMenuRadioItem value="resume">Resumes</DropdownMenuRadioItem>
                                    <DropdownMenuRadioItem value="portfolio">Portfolios</DropdownMenuRadioItem>
                                </DropdownMenuRadioGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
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
                    </div>
                </div>

                {filteredItems && filteredItems.length > 0 ? (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {filteredItems.map(item => (
                          <CollectionItemCard key={`${item.type}-${(item.data as Portfolio).slug || item.data.title}`} item={item} />
                      ))}
                  </div>
                ) : (
                  <div className="text-center py-16 text-muted-foreground">
                    <p>No items match your search or filter.</p>
                  </div>
                )}

                <Pagination>
                    <PaginationContent>
                        <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
                        <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
                        <PaginationItem><PaginationNext href="#" /></PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your
                        item and remove your data from our servers.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction className={buttonVariants({ variant: "destructive" })}>Delete</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
};

export default MyCollection;
