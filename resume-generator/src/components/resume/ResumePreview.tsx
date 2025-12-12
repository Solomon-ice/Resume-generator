import type { ResumeData } from "../../types/resume";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

interface ResumePreviewProps {
  data: ResumeData;
}

export const ResumePreview = ({ data }: ResumePreviewProps) => {
  const { personalInfo, summary, experience, education, skills } = data;

  return (
    <div className="bg-card p-8 rounded-lg shadow-lg min-h-[800px] font-serif" id="resume-preview">
      {/* Header */}
      <header className="text-center border-b border-border pb-6 mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {personalInfo.fullName || "Your Name"}
        </h1>
        
        <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
          {personalInfo.email && (
            <span className="flex items-center gap-1">
              <Mail className="h-3 w-3" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {personalInfo.location}
            </span>
          )}
          {personalInfo.linkedin && (
            <span className="flex items-center gap-1">
              <Linkedin className="h-3 w-3" />
              {personalInfo.linkedin}
            </span>
          )}
          {personalInfo.website && (
            <span className="flex items-center gap-1">
              <Globe className="h-3 w-3" />
              {personalInfo.website}
            </span>
          )}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-6">
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-2">
            Summary
          </h2>
          <p className="text-foreground leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-3">
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-foreground">{exp.position}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground whitespace-nowrap">
                    {exp.startDate} - {exp.endDate}
                  </span>
                </div>
                {exp.description && (
                  <p className="mt-2 text-sm text-foreground leading-relaxed">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-3">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-foreground">
                    {edu.degree} {edu.field && `in ${edu.field}`}
                  </h3>
                  <p className="text-muted-foreground">{edu.institution}</p>
                </div>
                <span className="text-sm text-muted-foreground whitespace-nowrap">
                  {edu.startDate} - {edu.endDate}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-3">
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Empty state */}
      {!personalInfo.fullName && !summary && experience.length === 0 && education.length === 0 && skills.length === 0 && (
        <div className="flex items-center justify-center h-64 text-muted-foreground">
          <p className="text-center">
            Start filling in your details on the left<br />to see your resume come to life!
          </p>
        </div>
      )}
    </div>
  );
};
