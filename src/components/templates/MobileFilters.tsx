
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from "@/components/ui/sheet";
import { Filter } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { templateStyles, templateTypes } from "@/lib/template-data";

interface MobileFiltersProps {
  filters: {
    type: string;
    style: string;
    search: string;
  };
  onFilterChange: (key: string, value: string) => void;
}

const MobileFilters = ({ filters, onFilterChange }: MobileFiltersProps) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button className="fixed bottom-4 right-4 z-50 rounded-full h-14 w-14 shadow-lg md:hidden">
          <Filter className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filter Templates</SheetTitle>
        </SheetHeader>
        <div className="py-8 space-y-6">
          <div>
            <label className="text-sm font-medium">Type</label>
            <ToggleGroup
              type="single"
              defaultValue="all"
              value={filters.type}
              onValueChange={(value) => value && onFilterChange('type', value)}
              className="grid grid-cols-3 gap-2 mt-2"
            >
              {templateTypes.map(({ value, label }) => (
                <ToggleGroupItem key={value} value={value} className="px-3 text-xs">
                  {label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          <div>
            <label className="text-sm font-medium">Style</label>
             <Select value={filters.style} onValueChange={(value) => onFilterChange('style', value)}>
              <SelectTrigger className="w-full mt-2">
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
        <SheetFooter>
           {/* Can add apply/reset buttons here if needed */}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default MobileFilters;
