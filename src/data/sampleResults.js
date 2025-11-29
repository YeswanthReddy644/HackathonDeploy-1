export const SAMPLE_RESULTS = [
  { id: 1, uni: '2400031644', code: '22UC0021', name: 'SOCIAL IMMERSIVE LEARNING-1', grade: 'O', gp: 10, credits: 1, promotion: 'P', year: '2024-2025', sem: 'Even Sem' },
  { id: 2, uni: '2400031644', code: '23EC1202', name: 'DIGITAL DESIGN AND COMPUTER ARCHITECTURE', grade: 'O', gp: 10, credits: 4, promotion: 'P', year: '2024-2025', sem: 'Even Sem' },
  { id: 3, uni: '2400031644', code: '23EC1203', name: 'BASIC ELECTRICAL AND ELECTRONIC CIRCUITS', grade: 'A', gp: 8, credits: 2, promotion: 'P', year: '2024-2025', sem: 'Even Sem' },
  { id: 4, uni: '2400031644', code: '23FL3058', name: 'JAPANESE LANGUAGE', grade: 'O', gp: 10, credits: 3, promotion: 'P', year: '2024-2025', sem: 'Even Sem' },
  { id: 5, uni: '2400031644', code: '23ME1103', name: 'DESIGN TOOL WORKSHOP', grade: 'O', gp: 10, credits: 2, promotion: 'P', year: '2024-2025', sem: 'Even Sem' },
  { id: 6, uni: '2400031644', code: '23MT1001', name: 'LINEAR ALGEBRA & CALCULUS FOR ENGINEERS', grade: 'O', gp: 10, credits: 4, promotion: 'P', year: '2024-2025', sem: 'Even Sem' },
  { id: 7, uni: '2400031644', code: '23SC1101', name: 'COMPUTATIONAL THINKING FOR STRUCTURED DESIGN', grade: 'O', gp: 10, credits: 5, promotion: 'P', year: '2024-2025', sem: 'Odd Sem' },
];

export function computeCgpa(results) {
  const declaredCredits = results.reduce((acc, r) => acc + (r.credits || 0), 0);
  const cumulativePoints = results.reduce((acc, r) => acc + ((r.gp || 0) * (r.credits || 0)), 0);
  const cgpa = declaredCredits > 0 ? cumulativePoints / declaredCredits : 0;
  return { declaredCredits, cumulativePoints, cgpa };
}
