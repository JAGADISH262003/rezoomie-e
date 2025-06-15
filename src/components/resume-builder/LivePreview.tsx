
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFormContext } from "react-hook-form";
import { Resume } from "@/lib/resume-data";

const LivePreview = () => {
  const { watch } = useFormContext<Resume>();
  const resumeData = watch();

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-card border rounded-lg">
          <Select defaultValue="modern">
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Template" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="modern">Modern</SelectItem>
              <SelectItem value="classic">Classic</SelectItem>
              <SelectItem value="creative">Creative</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="w-8 h-8 bg-blue-500 hover:bg-blue-600 border-blue-600" />
            <Button variant="outline" size="icon" className="w-8 h-8 bg-green-500 hover:bg-green-600 border-green-600" />
            <Button variant="outline" size="icon" className="w-8 h-8 bg-purple-500 hover:bg-purple-600 border-purple-600" />
          </div>
      </div>
      <div className="flex-1 bg-background p-8 rounded-lg border overflow-y-auto shadow-inner">
          <div className="max-w-[8.5in] mx-auto bg-white text-black p-12 aspect-[8.5/11]">
            <h1 className="text-4xl font-bold border-b pb-2 mb-4">{resumeData.personalInfo?.name || 'Your Name'}</h1>
            <p>{resumeData.summary || 'Your professional summary...'}</p>
            {/* more preview content here */}
          </div>
      </div>
    </div>
  );
};

export default LivePreview;
