// ATS Scoring Algorithm
export const calculateATSScore = (resumeInfo) => {
  let score = 0;
  let maxScore = 100;
  let feedback = [];
  let strengths = [];
  let improvements = [];

  // 1. Personal Information Completeness (15 points)
  let personalScore = 0;
  if (resumeInfo?.firstName && resumeInfo?.lastName) personalScore += 5;
  if (resumeInfo?.email && resumeInfo?.email.includes('@')) personalScore += 3;
  if (resumeInfo?.phone) personalScore += 3;
  if (resumeInfo?.address) personalScore += 2;
  if (resumeInfo?.jobTitle) personalScore += 2;
  
  score += personalScore;
  if (personalScore >= 12) {
    strengths.push("Complete contact information");
  } else {
    improvements.push("Add missing contact details (email, phone, address)");
  }

  // 2. Professional Summary (15 points)
  let summaryScore = 0;
  if (resumeInfo?.summery) {
    const summaryLength = resumeInfo.summery.length;
    if (summaryLength >= 100 && summaryLength <= 300) summaryScore += 10;
    else if (summaryLength >= 50) summaryScore += 7;
    else summaryScore += 3;
    
    // Check for keywords in summary
    const keywordCount = countKeywords(resumeInfo.summery, resumeInfo?.jobTitle);
    summaryScore += Math.min(keywordCount, 5);
  }
  
  score += summaryScore;
  if (summaryScore >= 12) {
    strengths.push("Well-written professional summary");
  } else {
    improvements.push("Improve professional summary with relevant keywords");
  }

  // 3. Work Experience (25 points)
  let experienceScore = 0;
  if (resumeInfo?.experience && resumeInfo.experience.length > 0) {
    experienceScore += 10; // Has experience
    
    resumeInfo.experience.forEach(exp => {
      if (exp.title && exp.companyName) experienceScore += 3;
      if (exp.workSummery && exp.workSummery.length > 50) experienceScore += 2;
      if (exp.startDate) experienceScore += 1;
    });
    
    experienceScore = Math.min(experienceScore, 25);
  }
  
  score += experienceScore;
  if (experienceScore >= 20) {
    strengths.push("Comprehensive work experience");
  } else {
    improvements.push("Add more detailed work experience with achievements");
  }

  // 4. Education (10 points)
  let educationScore = 0;
  if (resumeInfo?.education && resumeInfo.education.length > 0) {
    resumeInfo.education.forEach(edu => {
      if (edu.universityName && edu.degree) educationScore += 5;
      if (edu.major) educationScore += 2;
      if (edu.startDate && edu.endDate) educationScore += 1;
    });
    
    educationScore = Math.min(educationScore, 10);
  }
  
  score += educationScore;
  if (educationScore >= 8) {
    strengths.push("Complete education information");
  } else {
    improvements.push("Add education details with degree and institution");
  }

  // 5. Skills (20 points)
  let skillsScore = 0;
  if (resumeInfo?.skills && resumeInfo.skills.length > 0) {
    const skillCount = resumeInfo.skills.length;
    skillsScore += Math.min(skillCount * 2, 15); // 2 points per skill, max 15
    
    // Check for technical skills
    const technicalSkills = resumeInfo.skills.filter(skill => 
      skill.name && isTechnicalSkill(skill.name)
    );
    skillsScore += Math.min(technicalSkills.length, 5);
  }
  
  score += skillsScore;
  if (skillsScore >= 15) {
    strengths.push("Good variety of relevant skills");
  } else {
    improvements.push("Add more relevant technical and soft skills");
  }

  // 6. Formatting and ATS Compatibility (15 points)
  let formatScore = 15; // Start with full points, deduct for issues
  
  // Check for common ATS-unfriendly elements
  if (!resumeInfo?.firstName || !resumeInfo?.lastName) formatScore -= 3;
  if (!resumeInfo?.email || !resumeInfo?.phone) formatScore -= 3;
  if (!resumeInfo?.jobTitle) formatScore -= 2;
  
  score += formatScore;
  if (formatScore >= 12) {
    strengths.push("ATS-friendly format and structure");
  } else {
    improvements.push("Improve resume structure for better ATS compatibility");
  }

  // Calculate final score and grade
  const finalScore = Math.min(Math.round(score), 100);
  const grade = getGrade(finalScore);
  
  return {
    score: finalScore,
    grade,
    strengths,
    improvements,
    breakdown: {
      personalInfo: Math.round((personalScore / 15) * 100),
      summary: Math.round((summaryScore / 15) * 100),
      experience: Math.round((experienceScore / 25) * 100),
      education: Math.round((educationScore / 10) * 100),
      skills: Math.round((skillsScore / 20) * 100),
      formatting: Math.round((formatScore / 15) * 100)
    }
  };
};

// Helper functions
const countKeywords = (text, jobTitle) => {
  if (!text || !jobTitle) return 0;
  
  const commonKeywords = [
    'experience', 'skills', 'management', 'development', 'team',
    'project', 'leadership', 'communication', 'problem-solving',
    'analytical', 'creative', 'innovative', 'results-driven'
  ];
  
  const jobKeywords = jobTitle.toLowerCase().split(' ');
  const allKeywords = [...commonKeywords, ...jobKeywords];
  
  let count = 0;
  allKeywords.forEach(keyword => {
    if (text.toLowerCase().includes(keyword.toLowerCase())) {
      count++;
    }
  });
  
  return count;
};

const isTechnicalSkill = (skillName) => {
  const technicalSkills = [
    'javascript', 'python', 'java', 'react', 'node', 'sql', 'html', 'css',
    'angular', 'vue', 'php', 'c++', 'c#', 'ruby', 'go', 'swift', 'kotlin',
    'docker', 'kubernetes', 'aws', 'azure', 'git', 'mongodb', 'postgresql'
  ];
  
  return technicalSkills.some(tech => 
    skillName.toLowerCase().includes(tech.toLowerCase())
  );
};

const getGrade = (score) => {
  if (score >= 90) return 'A+';
  if (score >= 80) return 'A';
  if (score >= 70) return 'B+';
  if (score >= 60) return 'B';
  if (score >= 50) return 'C+';
  if (score >= 40) return 'C';
  return 'D';
};

export default { calculateATSScore };
