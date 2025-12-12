import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Wrench, Plus, X } from "lucide-react";

interface SkillsFormProps {
  data: string[];
  onChange: (data: string[]) => void;
}

export const SkillsForm = ({ data, onChange }: SkillsFormProps) => {
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim() && !data.includes(newSkill.trim())) {
      onChange([...data, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    onChange(data.filter((s) => s !== skill));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
        <Wrench className="h-5 w-5 text-primary" />
        Skills
      </h3>

      <div className="flex gap-2">
        <Input
          placeholder="Add a skill (e.g., JavaScript)"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1"
        />
        <Button onClick={addSkill} size="sm" variant="outline">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {data.length === 0 && (
        <p className="text-muted-foreground text-sm italic">
          No skills added yet. Type a skill and press Enter or click "+".
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {data.map((skill) => (
          <Badge
            key={skill}
            variant="secondary"
            className="px-3 py-1 flex items-center gap-1 cursor-pointer hover:bg-destructive/10"
          >
            {skill}
            <X
              className="h-3 w-3 hover:text-destructive"
              onClick={() => removeSkill(skill)}
            />
          </Badge>
        ))}
      </div>
    </div>
  );
};
export default SkillsForm;