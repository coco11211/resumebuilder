# Dynamic Resume Builder

A full-featured, interactive resume generator built with React, TypeScript, and TailwindCSS. Create professional, ATS-friendly resumes with AI-powered optimization, skill heatmaps, and version tracking.

## Features

### 🎯 Core Features

- **Interactive Resume Editor** - Comprehensive form-based editor for all resume sections:
  - Personal Information & Contact Details
  - Work Experience with achievement bullets
  - Education & Academic Achievements
  - Skills with proficiency levels
  - Projects with highlights
  - Certifications

### 📊 Skill Heatmap Visualization

- Visual representation of your skill proficiency levels
- Color-coded bars (Beginner → Expert)
- Organized by skill categories (Technical, Soft Skills, Languages, Tools, Frameworks)
- Interactive chart with tooltips

### ✨ Dynamic Bullet-Point Optimizer

Real-time analysis of your resume bullets with:
- **Impact Score** (0-100) for each bullet point
- Suggestions for improvement:
  - Use strong action verbs
  - Add quantifiable metrics
  - Improve length and clarity
  - Include technical terms
- One-click application of optimized suggestions
- Visual feedback with color-coded scores

### 🔄 Version Tracking System

- Save multiple versions of your resume
- Track different versions for different job applications
- Associate each version with:
  - Job title
  - Company name
  - Job description
  - Custom version name
- Quick version switching
- Version comparison

### 🎨 Export Options

- **PDF Export** - Professional, formatted PDF with clean layout
- **HTML Export** - Standalone HTML file with embedded CSS
- Multiple template styles (Modern, Classic, Minimal, Professional, Creative)

### 🎯 Job Description Tailoring

- Paste job descriptions to get AI-powered suggestions
- Automatic keyword extraction
- Template bullet points aligned with job requirements
- Pro tips for resume optimization

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **State Management**: Zustand with persistence
- **Styling**: TailwindCSS
- **Charts**: Recharts for skill visualization
- **PDF Generation**: jsPDF
- **HTML Export**: Custom HTML/CSS templates
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- Modern web browser

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd resumebuilder
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage Guide

### 1. Create Your Resume

1. Click on the **Resume Editor** tab
2. Fill in your personal information
3. Add your work experience, education, skills, projects, and certifications
4. Use the **+** buttons to add multiple entries

### 2. Optimize Your Bullets

- As you type each bullet point in the experience section, the optimizer will:
  - Analyze your bullet in real-time
  - Show an impact score
  - Provide suggestions for improvement
  - Offer an optimized version you can apply with one click

### 3. Visualize Your Skills

1. Navigate to the **Skill Heatmap** tab
2. View your skills organized by proficiency level
3. Identify areas for skill development
4. Use this to balance your skill presentation

### 4. Tailor for Job Applications

1. Go to the **Job Tailoring** tab
2. Paste the job description
3. Click "Generate Tailoring Suggestions"
4. Use the suggested bullet templates
5. Incorporate relevant keywords into your resume

### 5. Save Versions

1. Navigate to **Version History**
2. Click "Save Version"
3. Enter:
   - Version name (e.g., "Software Engineer at Google")
   - Job title (optional)
   - Company name (optional)
   - Job description (optional for reference)
4. Load any saved version to restore it

### 6. Export Your Resume

1. From the **Resume Editor** tab
2. Click **Export PDF** for a PDF file
3. Click **Export HTML** for an HTML file
4. Both exports use professional formatting

## Data Persistence

All your resume data is automatically saved to browser localStorage, so you won't lose your work even if you close the browser.

To backup your data:
1. Use the version system to save important versions
2. Export to PDF/HTML for external backups
3. Your data persists across sessions

## Bullet Point Optimization Scoring

The optimizer evaluates bullets based on:

- **Action Verbs** (+15 points): Starts with strong action verb
- **Metrics** (+20 points): Contains numbers, percentages, or quantifiable data
- **Length** (+10 points): Optimal length (10-20 words)
- **Technical Terms** (+5 points): Includes relevant technical vocabulary
- **Strong Language** (-15 points): Avoids weak verbs like "did", "made", "helped"

Scores:
- **80-100**: Excellent - Strong, impactful bullet
- **60-79**: Good - Solid bullet with room for improvement
- **40-59**: Fair - Needs enhancement
- **0-39**: Needs Work - Requires significant improvement

## Project Structure

```
resumebuilder/
├── src/
│   ├── components/
│   │   ├── ResumeEditor.tsx      # Main editor component
│   │   ├── SkillHeatmap.tsx      # Skill visualization
│   │   ├── BulletOptimizer.tsx   # Bullet analysis
│   │   └── VersionManager.tsx    # Version tracking
│   ├── store/
│   │   └── resumeStore.ts        # Zustand state management
│   ├── types/
│   │   └── resume.ts             # TypeScript types
│   ├── utils/
│   │   ├── bulletOptimizer.ts    # Optimization logic
│   │   ├── exportPDF.ts          # PDF generation
│   │   └── exportHTML.ts         # HTML export
│   ├── App.tsx                   # Main app component
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Global styles
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## Tips for Best Results

1. **Be Specific**: Use concrete metrics and numbers in your bullets
2. **Action-Oriented**: Start each bullet with a strong action verb
3. **Quantify Impact**: Include percentages, dollar amounts, time saved
4. **Keep It Concise**: Aim for 1-2 lines per bullet
5. **Use Keywords**: Mirror language from job descriptions
6. **Save Versions**: Create a new version for each job application
7. **Review Scores**: Aim for 70+ on all bullet points
8. **Proofread**: Always review exported PDFs before submitting

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Known Limitations

- Data is stored in browser localStorage (limited to ~5-10MB)
- PDF generation uses client-side rendering (some fonts may vary)
- Optimization suggestions are rule-based (not AI/ML powered)
- No cloud sync (data is local to your browser)

## Future Enhancements

Potential features for future versions:
- Cloud storage and multi-device sync
- Real AI-powered content suggestions
- ATS compatibility checker
- Cover letter generator
- LinkedIn profile import
- More template designs
- Collaborative editing

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For questions or issues, please open an issue on GitHub.

---

Built with ❤️ using React, TypeScript, and modern web technologies.
