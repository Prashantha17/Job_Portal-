import api from './api';

export interface Education {
  id?: number;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate?: string;
  endDate?: string;
  grade?: string;
  description?: string;
}

export interface Experience {
  id?: number;
  companyName: string;
  jobTitle: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  isCurrent?: boolean;
  description?: string;
}

export interface CandidateSkill {
  id?: number;
  skillId?: number;
  skillName: string;
  category?: string;
  proficiencyLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT';
  yearsOfExperience: number;
}

export interface ResumeItem {
  id: number;
  title: string;
  fileName: string;
  filePath: string;
  fileSize?: number;
  contentType?: string;
  isPrimary: boolean;
  uploadedAt: string;
}

export interface GenerateSummaryResponse {
  summary: string;
  tone: string;
  skillsCount: number;
  experiencesCount: number;
  educationsCount: number;
  resumeFound: boolean;
  resumeFileName?: string;
  highlightedSkills: string[];
  detectedMetrics: string[];
}

export interface CandidateProfile {
  id?: number;
  userId?: number;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  phone?: string;
  headline?: string;
  bio?: string;
  location?: string;
  totalExperienceYears?: number;
  currentSalary?: number;
  expectedSalary?: number;
  websiteUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  educations: Education[];
  experiences: Experience[];
  skills: CandidateSkill[];
  resumes: ResumeItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateCandidateProfilePayload {
  firstName?: string;
  lastName?: string;
  phone?: string;
  headline?: string;
  bio?: string;
  location?: string;
  totalExperienceYears?: number;
  currentSalary?: number;
  expectedSalary?: number;
  websiteUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface RecruiterProfile {
  id?: number;
  userId?: number;
  email: string;
  fullName: string;
  companyName: string;
  designation: string;
  department?: string;
  corporateEmail?: string;
  corporatePhone?: string;
  linkedinUrl?: string;
  isVerified: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateRecruiterProfilePayload {
  companyName: string;
  designation: string;
  department?: string;
  corporateEmail?: string;
  corporatePhone?: string;
  linkedinUrl?: string;
}

export interface SkillItem {
  id: number;
  name: string;
  category: string;
}

export const profileService = {
  // Candidate Profile APIs
  getCandidateProfile: async (): Promise<CandidateProfile> => {
    const response = await api.get<CandidateProfile>('/api/v1/candidates/me');
    return response.data;
  },

  getPublicPortfolio: async (identifier: string): Promise<CandidateProfile> => {
    const response = await api.get<CandidateProfile>(`/api/v1/candidates/public/${encodeURIComponent(identifier)}`);
    return response.data;
  },

  getCandidateProfileById: async (id: number): Promise<CandidateProfile> => {
    const response = await api.get<CandidateProfile>(`/api/v1/candidates/${id}`);
    return response.data;
  },

  getCandidateProfileByEmail: async (email: string): Promise<CandidateProfile> => {
    const response = await api.get<CandidateProfile>(`/api/v1/candidates/by-email?email=${encodeURIComponent(email)}`);
    return response.data;
  },

  updateCandidateProfile: async (data: UpdateCandidateProfilePayload): Promise<CandidateProfile> => {
    const response = await api.put<CandidateProfile>('/api/v1/candidates/me', data);
    return response.data;
  },

  addEducation: async (edu: Omit<Education, 'id'>): Promise<Education> => {
    const response = await api.post<Education>('/api/v1/candidates/me/education', edu);
    return response.data;
  },

  deleteEducation: async (id: number): Promise<void> => {
    await api.delete(`/api/v1/candidates/me/education/${id}`);
  },

  addExperience: async (exp: Omit<Experience, 'id'>): Promise<Experience> => {
    const response = await api.post<Experience>('/api/v1/candidates/me/experience', exp);
    return response.data;
  },

  deleteExperience: async (id: number): Promise<void> => {
    await api.delete(`/api/v1/candidates/me/experience/${id}`);
  },

  addSkill: async (skill: {
    skillName: string;
    category?: string;
    proficiencyLevel: string;
    yearsOfExperience: number;
  }): Promise<CandidateSkill> => {
    const response = await api.post<CandidateSkill>('/api/v1/candidates/me/skills', skill);
    return response.data;
  },

  deleteSkill: async (id: number): Promise<void> => {
    await api.delete(`/api/v1/candidates/me/skills/${id}`);
  },

  uploadResume: async (data: {
    title: string;
    fileName: string;
    filePath: string;
    fileSize?: number;
    contentType?: string;
    isPrimary?: boolean;
  }): Promise<ResumeItem> => {
    const response = await api.post<ResumeItem>('/api/v1/candidates/me/resume', data);
    return response.data;
  },

  uploadResumeFile: async (file: File, title?: string, isPrimary: boolean = true): Promise<ResumeItem> => {
    const formData = new FormData();
    formData.append('file', file);
    if (title) formData.append('title', title);
    formData.append('isPrimary', String(isPrimary));
    const response = await api.post<ResumeItem>('/api/v1/candidates/me/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  getResumes: async (): Promise<ResumeItem[]> => {
    const response = await api.get<ResumeItem[]>('/api/v1/candidates/me/resume');
    return response.data;
  },

  deleteResume: async (id: number): Promise<void> => {
    await api.delete(`/api/v1/candidates/me/resume/${id}`);
  },

  setPrimaryResume: async (id: number): Promise<ResumeItem> => {
    const response = await api.patch<ResumeItem>(`/api/v1/candidates/me/resume/${id}/primary`);
    return response.data;
  },

  // AI Professional Summary Generation
  generateAiSummary: async (payload?: {
    tone?: string;
    customInstruction?: string;
    includeResumeKeywords?: boolean;
  }): Promise<GenerateSummaryResponse> => {
    const response = await api.post<GenerateSummaryResponse>('/api/v1/candidates/me/generate-summary', payload || {});
    return response.data;
  },

  // Recruiter Profile APIs
  getRecruiterProfile: async (): Promise<RecruiterProfile> => {
    const response = await api.get<RecruiterProfile>('/api/v1/recruiters/me');
    return response.data;
  },

  updateRecruiterProfile: async (data: UpdateRecruiterProfilePayload): Promise<RecruiterProfile> => {
    const response = await api.put<RecruiterProfile>('/api/v1/recruiters/me', data);
    return response.data;
  },

  // Skills Catalog
  getSkills: async (query?: string, category?: string): Promise<SkillItem[]> => {
    const params = new URLSearchParams();
    if (query) params.append('q', query);
    if (category) params.append('category', category);
    const response = await api.get<SkillItem[]>(`/api/v1/skills?${params.toString()}`);
    return response.data;
  },
};

/**
 * Downloads a resume document from backend/MongoDB, ensuring authentication headers are included.
 */
export const downloadResumeFile = async (filePathOrUrl: string, fileName: string = 'Resume.pdf', resumeId?: number) => {
  if (!filePathOrUrl && !resumeId) {
    alert('Resume document is not attached to this candidate profile.');
    return;
  }

  let targetUrl = filePathOrUrl || '';
  if (resumeId && (!targetUrl || targetUrl.includes('/uploads/resumes/'))) {
    targetUrl = `/api/v1/candidates/resumes/by-id/${resumeId}/download`;
  }

  if (!targetUrl.startsWith('http')) {
    const base = import.meta.env.VITE_API_URL || 'http://localhost:8080';
    targetUrl = `${base}${targetUrl.startsWith('/') ? '' : '/'}${targetUrl}`;
  }

  const token = localStorage.getItem('talentflow_token');
  const directUrlWithToken = token ? `${targetUrl}${targetUrl.includes('?') ? '&' : '?'}token=${token}` : targetUrl;

  try {
    const response = await api.get(targetUrl, {
      responseType: 'blob',
      headers: {
        'Accept': 'application/pdf, application/octet-stream, */*'
      }
    });
    const contentType = (response.headers['content-type'] as string) || 'application/pdf';
    const blob = new Blob([response.data], { type: contentType });
    const blobUrl = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(blobUrl);
  } catch (err) {
    console.warn('Axios blob download failed, falling back to direct browser window open with token', err);
    window.open(directUrlWithToken, '_blank', 'noopener,noreferrer');
  }
};

export default profileService;

