
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { templates, Template } from '@/lib/template-data';
import TemplateFilters from '@/components/templates/TemplateFilters';
import FeaturedTemplates from '@/components/templates/FeaturedTemplates';
import TemplateGallery from '@/components/templates/TemplateGallery';
import TemplatePreviewModal from '@/components/templates/TemplatePreviewModal';
import MobileFilters from '@/components/templates/MobileFilters';

const Templates = () => {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [filters, setFilters] = useState({
    type: 'all',
    style: 'all',
    search: '',
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleUseTemplate = (template: Template) => {
    const path = template.type === 'resume' ? '/resume-builder' : '/portfolio-creator';
    navigate(path);
  };

  const filteredTemplates = useMemo(() => {
    return templates.filter(template => {
      const searchMatch = template.name.toLowerCase().includes(filters.search.toLowerCase());
      const typeMatch = filters.type === 'all' || template.type === filters.type;
      const styleMatch = filters.style === 'all' || template.style === filters.style;
      return searchMatch && typeMatch && styleMatch;
    });
  }, [filters]);

  const featured = filteredTemplates.filter(t => t.isFeatured);
  const galleryItems = filteredTemplates.filter(t => !t.isFeatured);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Templates</h1>
        <p className="text-lg text-muted-foreground mt-2">
          Find the perfect design for your resume or portfolio.
        </p>
      </div>

      <div className="hidden md:block">
        <TemplateFilters filters={filters} onFilterChange={handleFilterChange} />
      </div>

      {featured.length > 0 && (
        <FeaturedTemplates
          templates={featured}
          onPreview={setSelectedTemplate}
          onUse={handleUseTemplate}
        />
      )}

      <TemplateGallery
        templates={galleryItems}
        onPreview={setSelectedTemplate}
        onUse={handleUseTemplate}
      />
      
      <MobileFilters filters={filters} onFilterChange={handleFilterChange} />

      <TemplatePreviewModal 
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
        onUse={handleUseTemplate}
      />
    </div>
  );
};

export default Templates;
