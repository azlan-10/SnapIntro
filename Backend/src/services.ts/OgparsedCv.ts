//It is the og parsed cv that is unsed 
import fs from 'fs';
import pdf from 'pdf-parse';

export interface ParsedResume {
  name: string;                  
  summary?: string;              
projects?: { title: string; description: string }[];       
  experience?: string[];         
  education?: string[];          
  achievement?: string[];        
  email?: string;
  phone?: string;
  skills?: string[];           
}

export async function parseCV(filePath: string): Promise<ParsedResume> {

  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdf(dataBuffer);
  
  
  let text = data.text
    .replace(/\r\n/g, '\n')       
    .replace(/\t/g, ' ') 
    .replace(/\n{2,}/g, '\n')    
    .trim();


  const name = text.split('\n').map(l => l.trim()).find(l => l) || "Unknown";
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/);
  const phoneMatch = text.match(/\+?\d[\d\s-]{7,}\d/);

  
  function extractSection(header: string, endHeaders: string[] = []): string | undefined {
    const endPattern = endHeaders.length ? endHeaders.join('|') : '$';
    const regex = new RegExp(
      header + '\\s*[:\\-]?\\s*([\\s\\S]*?)(?=\\n(' + endPattern + ')\\s*[:\\-]?|$)',
      'i'
    );
    const match = text.match(regex);
    return match?.[1]?.trim();
  }

  
  const parseList = (str: string | undefined): string[] | undefined => {
    if (!str) return undefined;
    
    str = str.replace(/^\s*•\s*/gm, '').replace(/^\s*\d+\.\s*/gm, '');

    const arr = str
      .split(/\n/)
      .map(s => s.trim())
      .filter(s => s && s.toLowerCase() !== 'and');

    return arr.length ? arr : undefined;
  };

  
  function parseSkills(skillsSection: string): string[] {
    const skills: string[] = [];
    const lines = skillsSection.split("\n").map(line => line.trim()).filter(Boolean);

    for (const line of lines) {
     
      const match = line.match(/^(.*?)\s{2,}(.*)$/);
      if (match && match[2]) {
        skills.push(
          ...match[2].split(/,|\s{2,}/).map(item => item.trim()).filter(Boolean)
        );
      } else {
        
        skills.push(
          ...line.split(/,|\s{2,}/).map(item => item.trim()).filter(Boolean)
        );
      }
    }

    return skills;
  }

function parseProjects(projectsSection: string | undefined) {
  if (!projectsSection) return undefined;

  const lines = projectsSection
    .split("\n")
    .map(l => l.trim())
    .filter(Boolean);

  const projects: { title: string; description: string }[] = [];
  let current: { title: string; description: string } | null = null;

  for (const line of lines) {
   
    const isLikelyTitle =
      /(\||React|Node|Mongo|Express|Angular|Vue|Demo|GitHub|Java|Python|Tailwind|Api)/i.test(line);

    
    const startsWithLowercase = /^[a-z]/.test(line);

    if (isLikelyTitle && !startsWithLowercase) {
      if (current) projects.push(current);
      current = { title: line, description: "" };
    } else {
      if (current) {
        current.description += (current.description ? " " : "") + line;
      }
    }
  }

  if (current) projects.push(current);

  return projects.length ? projects : undefined;
}



  
  const education = parseList(extractSection('Education', ['Work Experience', 'Experience', 'Projects', 'Achievements', 'Technical Skills']));
  const experience = parseList(extractSection('Work Experience', ['Projects', 'Achievements', 'Education', 'Technical Skills']));
  const projectsSection = extractSection(
  'Projects',
  ['Achievements', 'Education', 'Experience', 'Work Experience', 'Technical Skills']
);
  const achievements = parseList(extractSection('Achievements', ['Certification', 'Education', 'Projects', 'Technical Skills']));
  
 
  const skillsText = extractSection(
    'Technical Skills',
    ['Education', 'Work Experience', 'Experience', 'Projects', 'Achievements']
  );
  const skills = skillsText ? parseSkills(skillsText) : [];

  
  const summary = extractSection('Summary', ['Education', 'Work Experience', 'Experience', 'Projects', 'Achievements'])
               || extractSection('Profile', ['Education', 'Work Experience', 'Experience', 'Projects', 'Achievements'])
               || extractSection('About Me', ['Education', 'Work Experience', 'Experience', 'Projects', 'Achievements']);

 
  const result: ParsedResume = { name };

  if (emailMatch) result.email = emailMatch[0];
  if (phoneMatch) result.phone = phoneMatch[0];
  if (summary) result.summary = summary;
  if (education?.length) result.education = education;
  if (experience?.length) result.experience = experience;
const projects = parseProjects(projectsSection);
if (projects) result.projects = projects;
  if (achievements?.length) result.achievement = achievements;
  if (skills.length > 0) result.skills = skills;

  return result;
}
