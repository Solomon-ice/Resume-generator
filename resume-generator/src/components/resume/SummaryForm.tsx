import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FileText } from "lucide-react";

interface SummaryFormProps {
  data: string;
  onChange: (data: string) => void;
}

export const SummaryForm = ({ data, onChange }: SummaryFormProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
        <FileText className="h-5 w-5 text-primary" />
        Professional Summary
      </h3>

      <div className="space-y-2">
        <Label htmlFor="summary">
          A brief overview of your professional background
        </Label>
        <Textarea
          id="summary"
          placeholder="Experienced software developer with 5+ years of expertise in building scalable web applications..."
          value={data}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
        />
      </div>
    </div>
  );
};
export default SummaryForm;