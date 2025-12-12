import { useState, useRef } from "react";
import type { ResumeData } from "@/types/resume";
import { defaultResumeData } from "@/types/resume";
import { ResumeForm } from "@/components/resume/ResumeForm";
import { ResumePreview } from "@/components/resume/ResumePreview";
import { Button } from "@/components/ui/button";
import { Download, FileText, RotateCcw } from "lucide-react";
import { useToast } from "../components/hooks/use-toast";

const Index = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(defaultResumeData);
  const { toast } = useToast();
  const previewRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = document.getElementById("resume-preview");
    if (!printContent) return;

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      toast({
        title: "Error",
        description: "Please allow popups to print your resume.",
        variant: "destructive",
      });
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Resume - ${resumeData.personalInfo.fullName || "My Resume"}</title>
          <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&display=swap" rel="stylesheet">
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: 'Cormorant Garamond', serif; 
              padding: 40px; 
              color: #1a1a1a;
              line-height: 1.6;
            }
            header { text-align: center; border-bottom: 2px solid #a855f7; padding-bottom: 20px; margin-bottom: 20px; }
            h1 { font-size: 28px; margin-bottom: 10px; }
            .contact-info { display: flex; flex-wrap: wrap; justify-content: center; gap: 15px; font-size: 12px; color: #666; }
            .contact-info span { display: flex; align-items: center; gap: 4px; }
            section { margin-bottom: 20px; }
            h2 { font-size: 14px; color: #a855f7; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 10px; font-weight: 700; }
            .exp-item, .edu-item { margin-bottom: 15px; }
            .exp-header, .edu-header { display: flex; justify-content: space-between; align-items: flex-start; }
            h3 { font-size: 16px; font-weight: 600; }
            .company, .institution { color: #666; font-size: 14px; }
            .date { font-size: 12px; color: #888; }
            .description { margin-top: 8px; font-size: 14px; }
            .skills { display: flex; flex-wrap: wrap; gap: 8px; }
            .skill { background: #f3e8ff; color: #7c3aed; padding: 4px 12px; border-radius: 20px; font-size: 12px; }
            @media print { body { padding: 20px; } }
          </style>
        </head>
        <body>
          <header>
            <h1>${resumeData.personalInfo.fullName || "Your Name"}</h1>
            <div class="contact-info">
              ${resumeData.personalInfo.email ? `<span>${resumeData.personalInfo.email}</span>` : ""}
              ${resumeData.personalInfo.phone ? `<span>${resumeData.personalInfo.phone}</span>` : ""}
              ${resumeData.personalInfo.location ? `<span>${resumeData.personalInfo.location}</span>` : ""}
              ${resumeData.personalInfo.linkedin ? `<span>${resumeData.personalInfo.linkedin}</span>` : ""}
              ${resumeData.personalInfo.website ? `<span>${resumeData.personalInfo.website}</span>` : ""}
            </div>
          </header>
          
          ${resumeData.summary ? `
            <section>
              <h2>Summary</h2>
              <p>${resumeData.summary}</p>
            </section>
          ` : ""}
          
          ${resumeData.experience.length > 0 ? `
            <section>
              <h2>Experience</h2>
              ${resumeData.experience.map(exp => `
                <div class="exp-item">
                  <div class="exp-header">
                    <div>
                      <h3>${exp.position}</h3>
                      <div class="company">${exp.company}</div>
                    </div>
                    <div class="date">${exp.startDate} - ${exp.endDate}</div>
                  </div>
                  ${exp.description ? `<p class="description">${exp.description}</p>` : ""}
                </div>
              `).join("")}
            </section>
          ` : ""}
          
          ${resumeData.education.length > 0 ? `
            <section>
              <h2>Education</h2>
              ${resumeData.education.map(edu => `
                <div class="edu-item">
                  <div class="edu-header">
                    <div>
                      <h3>${edu.degree}${edu.field ? ` in ${edu.field}` : ""}</h3>
                      <div class="institution">${edu.institution}</div>
                    </div>
                    <div class="date">${edu.startDate} - ${edu.endDate}</div>
                  </div>
                </div>
              `).join("")}
            </section>
          ` : ""}
          
          ${resumeData.skills.length > 0 ? `
            <section>
              <h2>Skills</h2>
              <div class="skills">
                ${resumeData.skills.map(skill => `<span class="skill">${skill}</span>`).join("")}
              </div>
            </section>
          ` : ""}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  const handleReset = () => {
    setResumeData(defaultResumeData);
    toast({
      title: "Reset Complete",
      description: "Your resume has been cleared.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Resume Generator</h1>
                <p className="text-sm text-muted-foreground">Create your professional resume</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleReset}>
                <RotateCcw className="h-4 w-4 mr-1" />
                Reset
              </Button>
              <Button size="sm" onClick={handlePrint}>
                <Download className="h-4 w-4 mr-1" />
                Download PDF
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="order-2 lg:order-1">
            <ResumeForm data={resumeData} onChange={setResumeData} />
          </div>

          {/* Preview Section */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-24 lg:h-fit" ref={previewRef}>
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-foreground">Live Preview</h2>
              <p className="text-sm text-muted-foreground">See your resume as you type</p>
            </div>
            <ResumePreview data={resumeData} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
