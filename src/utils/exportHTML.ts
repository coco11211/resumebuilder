import { Resume } from '../types/resume';
import { format } from 'date-fns';

export const exportToHTML = (resume: Resume, template: 'modern' | 'classic' | 'minimal' | 'professional' | 'creative' = 'modern'): void => {
  const html = generateHTMLContent(resume, template);

  // Create a Blob and download
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${resume.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

const generateHTMLContent = (resume: Resume, template: string): string => {
  const styles = getTemplateStyles(template);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${resume.personalInfo.fullName} - Resume</title>
  <style>
    ${styles}
  </style>
</head>
<body>
  <div class="resume-container">
    <!-- Header -->
    <header class="header">
      <h1 class="name">${resume.personalInfo.fullName}</h1>
      <div class="contact">
        <span>${resume.personalInfo.email}</span>
        <span>${resume.personalInfo.phone}</span>
        <span>${resume.personalInfo.location}</span>
      </div>
      ${resume.personalInfo.linkedin || resume.personalInfo.github || resume.personalInfo.website ? `
      <div class="links">
        ${resume.personalInfo.linkedin ? `<a href="${resume.personalInfo.linkedin}" target="_blank">LinkedIn</a>` : ''}
        ${resume.personalInfo.github ? `<a href="${resume.personalInfo.github}" target="_blank">GitHub</a>` : ''}
        ${resume.personalInfo.website ? `<a href="${resume.personalInfo.website}" target="_blank">Portfolio</a>` : ''}
      </div>
      ` : ''}
    </header>

    <!-- Summary -->
    ${resume.personalInfo.summary ? `
    <section class="section">
      <h2 class="section-title">Professional Summary</h2>
      <p class="summary">${resume.personalInfo.summary}</p>
    </section>
    ` : ''}

    <!-- Experience -->
    ${resume.experience.length > 0 ? `
    <section class="section">
      <h2 class="section-title">Experience</h2>
      ${resume.experience.map(exp => `
        <div class="experience-item">
          <div class="experience-header">
            <div>
              <h3 class="position">${exp.position}</h3>
              <div class="company">${exp.company} | ${exp.location}</div>
            </div>
            <div class="date">
              ${exp.current
                ? `${format(new Date(exp.startDate), 'MMM yyyy')} - Present`
                : `${format(new Date(exp.startDate), 'MMM yyyy')} - ${format(new Date(exp.endDate), 'MMM yyyy')}`
              }
            </div>
          </div>
          <ul class="bullets">
            ${exp.bullets.map(bullet => `<li>${bullet}</li>`).join('')}
          </ul>
        </div>
      `).join('')}
    </section>
    ` : ''}

    <!-- Education -->
    ${resume.education.length > 0 ? `
    <section class="section">
      <h2 class="section-title">Education</h2>
      ${resume.education.map(edu => `
        <div class="education-item">
          <div class="education-header">
            <div>
              <h3 class="degree">${edu.degree} in ${edu.field}</h3>
              <div class="institution">${edu.institution} | ${edu.location}</div>
            </div>
            <div class="date">
              ${format(new Date(edu.startDate), 'MMM yyyy')} - ${format(new Date(edu.endDate), 'MMM yyyy')}
            </div>
          </div>
          ${edu.gpa ? `<div class="gpa">GPA: ${edu.gpa}</div>` : ''}
          ${edu.achievements.length > 0 ? `
          <ul class="bullets">
            ${edu.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
          </ul>
          ` : ''}
        </div>
      `).join('')}
    </section>
    ` : ''}

    <!-- Skills -->
    ${resume.skills.length > 0 ? `
    <section class="section">
      <h2 class="section-title">Skills</h2>
      <div class="skills-container">
        ${Object.entries(
          resume.skills.reduce((acc, skill) => {
            if (!acc[skill.category]) acc[skill.category] = [];
            acc[skill.category].push(skill.name);
            return acc;
          }, {} as Record<string, string[]>)
        ).map(([category, skills]) => `
          <div class="skill-category">
            <strong>${category.charAt(0).toUpperCase() + category.slice(1)}:</strong>
            ${skills.join(', ')}
          </div>
        `).join('')}
      </div>
    </section>
    ` : ''}

    <!-- Projects -->
    ${resume.projects.length > 0 ? `
    <section class="section">
      <h2 class="section-title">Projects</h2>
      ${resume.projects.map(project => `
        <div class="project-item">
          <h3 class="project-name">${project.name}</h3>
          <div class="technologies">Technologies: ${project.technologies.join(', ')}</div>
          <p class="project-description">${project.description}</p>
          ${project.highlights.length > 0 ? `
          <ul class="bullets">
            ${project.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
          </ul>
          ` : ''}
        </div>
      `).join('')}
    </section>
    ` : ''}

    <!-- Certifications -->
    ${resume.certifications.length > 0 ? `
    <section class="section">
      <h2 class="section-title">Certifications</h2>
      ${resume.certifications.map(cert => `
        <div class="certification-item">
          <strong>${cert.name}</strong> - ${cert.issuer}
          <span class="date">(${format(new Date(cert.date), 'MMM yyyy')})</span>
        </div>
      `).join('')}
    </section>
    ` : ''}
  </div>
</body>
</html>`;
};

const getTemplateStyles = (template: string): string => {
  const baseStyles = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      background: #f5f5f5;
      padding: 20px;
    }
    .resume-container {
      max-width: 850px;
      margin: 0 auto;
      background: white;
      padding: 40px;
      box-shadow: 0 0 20px rgba(0,0,0,0.1);
    }
    .header {
      text-align: center;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid #1e40af;
    }
    .name {
      font-size: 2.5em;
      color: #1e40af;
      margin-bottom: 10px;
    }
    .contact {
      display: flex;
      justify-content: center;
      gap: 15px;
      flex-wrap: wrap;
      margin-bottom: 10px;
      color: #666;
    }
    .links {
      display: flex;
      justify-content: center;
      gap: 15px;
      margin-top: 10px;
    }
    .links a {
      color: #2563eb;
      text-decoration: none;
    }
    .section {
      margin-bottom: 25px;
    }
    .section-title {
      font-size: 1.5em;
      color: #1e40af;
      border-bottom: 2px solid #e5e7eb;
      padding-bottom: 5px;
      margin-bottom: 15px;
      text-transform: uppercase;
    }
    .summary {
      line-height: 1.8;
    }
    .experience-item, .education-item, .project-item {
      margin-bottom: 20px;
    }
    .experience-header, .education-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 8px;
    }
    .position, .degree, .project-name {
      font-size: 1.2em;
      color: #1f2937;
      font-weight: 600;
    }
    .company, .institution, .technologies {
      color: #666;
      font-size: 0.95em;
      margin-top: 2px;
    }
    .date {
      color: #666;
      font-size: 0.9em;
      white-space: nowrap;
    }
    .bullets {
      margin-left: 20px;
      margin-top: 8px;
    }
    .bullets li {
      margin-bottom: 5px;
      line-height: 1.6;
    }
    .skills-container {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .skill-category {
      line-height: 1.8;
    }
    .certification-item {
      margin-bottom: 10px;
      line-height: 1.8;
    }
    @media print {
      body {
        background: white;
        padding: 0;
      }
      .resume-container {
        box-shadow: none;
        padding: 20px;
      }
    }
  `;

  return baseStyles;
};
