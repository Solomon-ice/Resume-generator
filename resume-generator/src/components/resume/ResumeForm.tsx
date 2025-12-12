import type { ResumeData } from "@/types/resume";
import { PersonalInfoForm } from "../resume/PersonalInputForm";
import { SummaryForm } from "../resume/SummaryForm";
import { ExperienceForm } from "../resume/ExperinceForm";
import { EducationForm } from "./EducationForm";
import { SkillsForm } from "../resume/SkillForm";
import { Separator } from "@/components/ui/separator";

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export const ResumeForm = ({ data, onChange }: ResumeFormProps) => {
  return (
    <div className="space-y-6 p-6 bg-card rounded-lg shadow-lg">
      <PersonalInfoForm
        data={data.personalInfo}
        onChange={(personalInfo) => onChange({ ...data, personalInfo })}
      />
      
      <Separator />
      
      <SummaryForm
        data={data.summary}
        onChange={(summary) => onChange({ ...data, summary })}
      />
      
      <Separator />
      
      <ExperienceForm
        data={data.experience}
        onChange={(experience) => onChange({ ...data, experience })}
      />
      
      <Separator />
      
      <EducationForm
        data={data.education}
        onChange={(education) => onChange({ ...data, education })}
      />
      
      <Separator />
      
      <SkillsForm
        data={data.skills}
        onChange={(skills) => onChange({ ...data, skills })}
      />
    </div>
  );
};
