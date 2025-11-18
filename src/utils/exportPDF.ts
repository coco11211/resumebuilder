import jsPDF from 'jspdf';
import { Resume } from '../types/resume';
import { format } from 'date-fns';

export const exportToPDF = (resume: Resume): void => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  let yPosition = 20;

  // Helper function to add text with word wrap
  const addText = (text: string, size: number, bold: boolean = false, color: string = '#000000') => {
    doc.setFontSize(size);
    doc.setFont('helvetica', bold ? 'bold' : 'normal');
    const hexColor = color.replace('#', '');
    const r = parseInt(hexColor.substring(0, 2), 16);
    const g = parseInt(hexColor.substring(2, 4), 16);
    const b = parseInt(hexColor.substring(4, 6), 16);
    doc.setTextColor(r, g, b);

    const lines = doc.splitTextToSize(text, pageWidth - 2 * margin);
    doc.text(lines, margin, yPosition);
    yPosition += lines.length * size * 0.5 + 2;
  };

  const addLine = () => {
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 5;
  };

  const checkPageBreak = (space: number) => {
    if (yPosition + space > doc.internal.pageSize.getHeight() - margin) {
      doc.addPage();
      yPosition = 20;
    }
  };

  // Header - Personal Info
  addText(resume.personalInfo.fullName, 24, true, '#1e40af');
  addText(`${resume.personalInfo.email} | ${resume.personalInfo.phone} | ${resume.personalInfo.location}`, 10, false, '#666666');

  if (resume.personalInfo.linkedin || resume.personalInfo.github || resume.personalInfo.website) {
    const links = [
      resume.personalInfo.linkedin,
      resume.personalInfo.github,
      resume.personalInfo.website
    ].filter(Boolean).join(' | ');
    addText(links, 9, false, '#2563eb');
  }

  yPosition += 3;
  addLine();

  // Summary
  if (resume.personalInfo.summary) {
    checkPageBreak(30);
    addText('PROFESSIONAL SUMMARY', 14, true, '#1e40af');
    yPosition += 2;
    addText(resume.personalInfo.summary, 10, false);
    yPosition += 3;
    addLine();
  }

  // Experience
  if (resume.experience.length > 0) {
    checkPageBreak(30);
    addText('EXPERIENCE', 14, true, '#1e40af');
    yPosition += 2;

    resume.experience.forEach((exp) => {
      checkPageBreak(40);

      addText(`${exp.position} | ${exp.company}`, 12, true);
      const dateRange = exp.current
        ? `${format(new Date(exp.startDate), 'MMM yyyy')} - Present`
        : `${format(new Date(exp.startDate), 'MMM yyyy')} - ${format(new Date(exp.endDate), 'MMM yyyy')}`;
      addText(`${exp.location} | ${dateRange}`, 9, false, '#666666');
      yPosition += 2;

      exp.bullets.forEach((bullet) => {
        checkPageBreak(15);
        addText(`• ${bullet}`, 10, false);
      });
      yPosition += 3;
    });
    addLine();
  }

  // Education
  if (resume.education.length > 0) {
    checkPageBreak(30);
    addText('EDUCATION', 14, true, '#1e40af');
    yPosition += 2;

    resume.education.forEach((edu) => {
      checkPageBreak(25);
      addText(`${edu.degree} in ${edu.field}`, 11, true);
      addText(`${edu.institution} | ${edu.location}`, 10, false);
      const dateRange = `${format(new Date(edu.startDate), 'MMM yyyy')} - ${format(new Date(edu.endDate), 'MMM yyyy')}`;
      addText(dateRange, 9, false, '#666666');
      if (edu.gpa) {
        addText(`GPA: ${edu.gpa}`, 9, false);
      }
      if (edu.achievements.length > 0) {
        edu.achievements.forEach((achievement) => {
          addText(`• ${achievement}`, 9, false);
        });
      }
      yPosition += 3;
    });
    addLine();
  }

  // Skills
  if (resume.skills.length > 0) {
    checkPageBreak(30);
    addText('SKILLS', 14, true, '#1e40af');
    yPosition += 2;

    const skillsByCategory = resume.skills.reduce((acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill.name);
      return acc;
    }, {} as Record<string, string[]>);

    Object.entries(skillsByCategory).forEach(([category, skills]) => {
      checkPageBreak(15);
      const categoryName = category.charAt(0).toUpperCase() + category.slice(1);
      addText(`${categoryName}: ${skills.join(', ')}`, 10, false);
    });
    yPosition += 3;
    addLine();
  }

  // Projects
  if (resume.projects.length > 0) {
    checkPageBreak(30);
    addText('PROJECTS', 14, true, '#1e40af');
    yPosition += 2;

    resume.projects.forEach((project) => {
      checkPageBreak(30);
      addText(project.name, 11, true);
      addText(`Technologies: ${project.technologies.join(', ')}`, 9, false, '#666666');
      addText(project.description, 10, false);
      project.highlights.forEach((highlight) => {
        checkPageBreak(10);
        addText(`• ${highlight}`, 9, false);
      });
      yPosition += 3;
    });
    addLine();
  }

  // Certifications
  if (resume.certifications.length > 0) {
    checkPageBreak(30);
    addText('CERTIFICATIONS', 14, true, '#1e40af');
    yPosition += 2;

    resume.certifications.forEach((cert) => {
      checkPageBreak(15);
      addText(`${cert.name} - ${cert.issuer}`, 10, true);
      addText(format(new Date(cert.date), 'MMM yyyy'), 9, false, '#666666');
      yPosition += 2;
    });
  }

  // Save the PDF
  const fileName = `${resume.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`;
  doc.save(fileName);
};
