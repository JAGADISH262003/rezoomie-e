
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { templateStyles, templateTypes } from "@/lib/template-data";
import { Search } from "lucide-react";

interface TemplateFiltersProps {
  filters: {
    type: string;
    style: string;
    search: string;
  };
  onFilterChange: (key: string, value: string) => void;
}

const TemplateFilters = ({ filters, onFilterChange }: TemplateFiltersProps) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-center p-4 border rounded-lg bg-card mb-8">
      <div className="relative w-full md:flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search templates..."
          className="pl-10"
          value={filters.search}
          onChange={(e) => onFilterChange('search', e.target.value)}
        />
      </div>
      <div className="flex gap-4 w-full md:w-auto">
        <ToggleGroup
          type="single"
          defaultValue="all"
          value={filters.type}
          onValueChange={(value) => value && onFilterChange('type', value)}
          className="bg-background rounded-md p-1 border"
        >
          {templateTypes.map(({ value, label }) => (
            <ToggleGroupItem key={value} value={value} className="px-3">
              {label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <Select value={filters.style} onValueChange={(value) => onFilterChange('style', value)}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Style" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Styles</SelectItem>
            {templateStyles.map(style => (
              <SelectItem key={style} value={style}>{style}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default TemplateFilters;
