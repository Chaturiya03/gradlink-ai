const Groq = require('groq-sdk');

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

const analyzeResumeWithAI = async (resumeText) => {
  const prompt = `
Act as a senior technical recruiter.

Analyze this resume.

Weightage:
Skills = 30%
Projects = 25%
Internships = 20%
Education = 10%
Certifications = 5%
Achievements = 5%
ATS Compatibility = 5%

Return ONLY valid JSON.

{
  "overallScore": 0,
  "atsScore": 0,
  "skillsScore": 0,
  "projectsScore": 0,
  "internshipScore": 0,
  "educationScore": 0,
  "certificationScore": 0,
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}

Resume:
${resumeText}
`;

  const completion =
    await groq.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      temperature: 0.2,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

  let content =
    completion.choices[0].message.content;

  content = content
    .replace(/```json/g, '')
    .replace(/```/g, '')
    .trim();

  const jsonMatch = content.match(/\{[\s\S]*\}/);

if (!jsonMatch) {
  throw new Error("No JSON found in AI response");
}

return JSON.parse(jsonMatch[0]);
};

module.exports = {
  analyzeResumeWithAI
};