
import { useParams, Link } from 'react-router-dom';
import { getBlogPostBySlug } from '@/lib/blog-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import NotFound from './NotFound';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  
  if (!slug) {
    return <NotFound />;
  }

  const post = getBlogPostBySlug(slug);

  if (!post) {
    return <NotFound />;
  }

  // Simple parser for demonstration
  const formattedContent = post.content
    .split('\n')
    .map(line => line.trim())
    .filter(line => line)
    .map((line, index) => {
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-2xl font-semibold mt-6 mb-3">{line.substring(4)}</h3>;
      }
      return <p key={index} className="text-muted-foreground mb-4 leading-relaxed">{line}</p>;
    });

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Button asChild variant="outline" className="mb-8">
        <Link to="/">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
      </Button>
      <Card>
        {post.imageUrl && (
            <img src={post.imageUrl} alt={post.title} className="rounded-t-lg aspect-[16/9] object-cover" />
        )}
        <CardHeader>
          <CardTitle className="text-4xl font-bold tracking-tight">{post.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div>
            {formattedContent}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BlogPost;
