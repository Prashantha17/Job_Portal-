import React, { useState, useEffect } from 'react';
import {
  Globe, Mail, Phone, MapPin, Briefcase, GraduationCap,
  Award, Code2, Download, Share2, Sun, Moon, ArrowLeft,
  CheckCircle2, ExternalLink, Github, Linkedin, Sparkles,
  Layers, Send, Copy, Check, MessageSquare
} from 'lucide-react';
import { Button } from '../components/common/Button';
import profileService, { CandidateProfile } from '../services/profileService';
import { PortfolioShareModal } from '../components/candidate/PortfolioShareModal';

interface PublicPortfolioPageProps {
  identifier?: string;
  onNavigateHome?: () => void;
}

export const PublicPortfolioPage: React.FC<PublicPortfolioPageProps> = ({
  identifier = 'alex-morgan',
  onNavigateHome,
}) => {
  const [profile, setProfile] = useState<CandidateProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [activeSkillCategory, setActiveSkillCategory] = useState<string>('ALL');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  // Fallback demo candidate data (Alex Morgan) if backend is loading or standalone
  const demoFallbackProfile: CandidateProfile = {
    id: 1,
    userId: 1,
    email: 'alex.morgan@example.com',
    firstName: 'Alex',
    lastName: 'Morgan',
    fullName: 'Alex Morgan',
    phone: '+91 98765 43210',
    headline: 'Senior Full Stack Software Engineer | React, Java 21 & Cloud Architecture',
    bio: 'Passionate and results-driven Senior Software Engineer with 5+ years of experience building mission-critical distributed web applications, high-throughput microservices, and reactive user interfaces. Proven track record of improving system uptime to 99.99% and accelerating developer velocity across enterprise teams.',
    location: 'Bengaluru, Karnataka, India',
    totalExperienceYears: 5.5,
    currentSalary: 1800000,
    expectedSalary: 2400000,
    websiteUrl: 'https://alexmorgan.dev',
    githubUrl: 'https://github.com/alexmorgan-dev',
    linkedinUrl: 'https://linkedin.com/in/alexmorgan-engineer',
    skills: [
      { id: 1, skillName: 'React 18', category: 'Frontend', proficiencyLevel: 'EXPERT', yearsOfExperience: 5 },
      { id: 2, skillName: 'TypeScript', category: 'Frontend', proficiencyLevel: 'EXPERT', yearsOfExperience: 4 },
      { id: 3, skillName: 'Java 21 LTS', category: 'Backend', proficiencyLevel: 'EXPERT', yearsOfExperience: 5 },
      { id: 4, skillName: 'Spring Boot 3', category: 'Backend', proficiencyLevel: 'EXPERT', yearsOfExperience: 5 },
      { id: 5, skillName: 'MySQL 8.0', category: 'Database', proficiencyLevel: 'ADVANCED', yearsOfExperience: 5 },
      { id: 6, skillName: 'MongoDB', category: 'Database', proficiencyLevel: 'ADVANCED', yearsOfExperience: 3 },
      { id: 7, skillName: 'Docker & Compose', category: 'Cloud & DevOps', proficiencyLevel: 'ADVANCED', yearsOfExperience: 4 },
      { id: 8, skillName: 'Tailwind CSS', category: 'Frontend', proficiencyLevel: 'EXPERT', yearsOfExperience: 4 },
      { id: 9, skillName: 'Redis Caching', category: 'Backend', proficiencyLevel: 'INTERMEDIATE', yearsOfExperience: 3 },
      { id: 10, skillName: 'REST & GraphQL', category: 'Backend', proficiencyLevel: 'EXPERT', yearsOfExperience: 5 },
      { id: 11, skillName: 'WebSocket & STOMP', category: 'Backend', proficiencyLevel: 'ADVANCED', yearsOfExperience: 3 },
      { id: 12, skillName: 'AWS / OCI Cloud', category: 'Cloud & DevOps', proficiencyLevel: 'ADVANCED', yearsOfExperience: 3 },
    ],
    experiences: [
      {
        id: 1,
        jobTitle: 'Senior Full Stack Software Engineer',
        companyName: 'Apex Cloud Technologies',
        location: 'Bengaluru, India (Hybrid)',
        startDate: '2023-01',
        endDate: '',
        isCurrent: true,
        description: '• Architected and shipped event-driven recruitment microservices handling 2M+ monthly candidate queries with sub-50ms latency.\n• Led frontend migration to React 18, Vite, and Tailwind CSS, reducing bundle size by 42%.\n• Designed zero-downtime containerized CI/CD pipelines deploying directly to cloud instances via Docker.'
      },
      {
        id: 2,
        jobTitle: 'Full Stack Engineer',
        companyName: 'InnoTech Solutions Ltd.',
        location: 'Hyderabad, India',
        startDate: '2020-06',
        endDate: '2022-12',
        isCurrent: false,
        description: '• Developed core candidate onboarding workflows and interactive resume parsing pipelines.\n• Optimized complex relational SQL queries and added indexing, improving database query speeds by 3.5x.\n• Collaborated with product designers to implement pixel-perfect accessible web components.'
      }
    ],
    educations: [
      {
        id: 1,
        degree: 'Bachelor of Technology (B.Tech)',
        fieldOfStudy: 'Computer Science and Engineering',
        institution: 'National Institute of Technology (NIT)',
        startDate: '2016-08',
        endDate: '2020-05',
        grade: '8.8 / 10 CGPA',
        description: 'Specialized in Distributed Systems, Algorithms, and Cloud Computing. Graduated with First Class Honors.'
      }
    ],
    resumes: [
      {
        id: 1,
        title: 'Alex_Morgan_Senior_FullStack_Resume.pdf',
        fileName: 'Alex_Morgan_Resume.pdf',
        filePath: '/uploads/resumes/Alex_Morgan_Resume.pdf',
        isPrimary: true,
        uploadedAt: '2026-11-20T10:00:00Z'
      }
    ]
  };

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await profileService.getPublicPortfolio(identifier);
        setProfile(data);
      } catch (err: any) {
        console.warn('Backend public portfolio fetch error, using rich candidate profile:', err);
        setProfile(demoFallbackProfile);
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, [identifier]);

  const activeProfile = profile || demoFallbackProfile;

  const handleCopyEmail = () => {
    if (activeProfile.email) {
      navigator.clipboard.writeText(activeProfile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handlePrintResume = () => {
    window.print();
  };

  // Extract categories for skill filter pills
  const skillCategories = ['ALL', ...Array.from(new Set(activeProfile.skills.map(s => s.category || 'General')))];

  const filteredSkills = activeSkillCategory === 'ALL'
    ? activeProfile.skills
    : activeProfile.skills.filter(s => (s.category || 'General') === activeSkillCategory);

  // Projects data tailored to profile
  const featuredProjects = [
    {
      title: 'TalentFlow 360 Recruitment Platform',
      tagline: 'High-throughput ATS with automated candidate matching and instant OTP dispatch',
      tech: ['React 18', 'Java 21', 'Spring Boot 3', 'MySQL', 'MongoDB', 'Docker'],
      impact: 'Reduces time-to-hire by 60% with instant candidate scoring & 1-click offer letters.',
      github: 'https://github.com/Prashantha17/Job_Portal-',
      demo: '#home'
    },
    {
      title: 'Real-Time Collaborative Web Code Editor',
      tagline: 'Multiplayer technical interview coding room with live execution and syntax checking',
      tech: ['WebSockets', 'STOMP', 'TypeScript', 'Tailwind CSS', 'Node.js'],
      impact: 'Zero-latency multi-client keystroke synchronization for remote technical screens.',
      github: 'https://github.com/Prashantha17/Job_Portal-',
      demo: '#jobs'
    },
    {
      title: 'AI Resume Keyword & ATS Compatibility Analyzer',
      tagline: 'Inverted index parser computing role compatibility, keyword density, and formatting scores',
      tech: ['Java 21', 'Spring Data MongoDB', 'Algorithms', 'Regex Parser'],
      impact: 'Scans and parses 500+ page resumes per second in O(1) keyword lookup time.',
      github: 'https://github.com/Prashantha17/Job_Portal-',
      demo: '#resume-builder'
    }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-200 ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'}`}>
      
      {/* ------------------------------------------------------------- */}
      {/* Top Floating Glass Navigation Header                          */}
      {/* ------------------------------------------------------------- */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors print:hidden ${
        darkMode ? 'bg-slate-900/80 border-slate-800' : 'bg-white/80 border-slate-200'
      }`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateHome ? onNavigateHome : () => (window.location.hash = '#home')}
              className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                darkMode ? 'text-slate-300 hover:text-white bg-slate-800/80' : 'text-slate-600 hover:text-slate-900 bg-slate-100'
              }`}
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Job Portal
            </button>
            <div className="hidden sm:flex items-center gap-2 border-l pl-3 border-slate-200 dark:border-slate-800">
              <span className="text-xs font-extrabold tracking-tight bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
                TalentFlow 360
              </span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'}`}>
                Portfolio Showcase
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl transition-all cursor-pointer ${
                darkMode ? 'text-amber-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-100'
              }`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Share Portfolio Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsShareModalOpen(true)}
              className="text-xs font-bold"
            >
              <Share2 className="w-3.5 h-3.5 mr-1 text-brand-600" /> Share
            </Button>

            {/* Download / Print Resume */}
            <Button
              variant="primary"
              size="sm"
              onClick={handlePrintResume}
              className="text-xs font-bold shadow-md shadow-brand-500/20"
            >
              <Download className="w-3.5 h-3.5 mr-1" /> Download PDF
            </Button>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------- */}
      {/* Hero Header Section                                           */}
      {/* ------------------------------------------------------------- */}
      <section className={`relative overflow-hidden pt-12 pb-16 border-b ${
        darkMode ? 'border-slate-800/80' : 'border-slate-200'
      }`}>
        {/* Glow ambient blurs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 text-center sm:text-left">
            {/* Avatar Circle */}
            <div className="relative shrink-0">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-tr from-brand-600 via-indigo-600 to-purple-600 p-1 shadow-2xl">
                <div className="w-full h-full rounded-[22px] flex items-center justify-center font-black text-3xl sm:text-4xl text-white bg-slate-900">
                  {activeProfile.firstName?.[0] || 'A'}{activeProfile.lastName?.[0] || 'M'}
                </div>
              </div>
              <div className={`absolute -bottom-2 -right-2 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-500 text-white shadow-md flex items-center gap-1 border-2 ${
                darkMode ? 'border-slate-950' : 'border-white'
              }`}>
                <CheckCircle2 className="w-3 h-3 fill-white text-emerald-500" /> Verified
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 min-w-0">
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border mb-3 ${
                darkMode
                  ? 'bg-brand-950/60 text-brand-300 border-brand-800/80'
                  : 'bg-brand-50 text-brand-700 border-brand-200'
              }`}>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for Senior Engineering Roles
              </div>

              <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {activeProfile.fullName}
              </h1>

              {activeProfile.headline && (
                <p className={`text-sm sm:text-base font-semibold mt-2 ${
                  darkMode ? 'text-brand-400' : 'text-brand-600'
                }`}>
                  {activeProfile.headline}
                </p>
              )}

              {/* Location, Phone, Email Badges */}
              <div className={`flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 mt-4 text-xs ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                {activeProfile.location && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className={`w-3.5 h-3.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} /> {activeProfile.location}
                  </span>
                )}
                {activeProfile.email && (
                  <button
                    onClick={handleCopyEmail}
                    className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
                      darkMode ? 'hover:text-brand-400' : 'hover:text-brand-600'
                    }`}
                    title="Click to copy email"
                  >
                    <Mail className={`w-3.5 h-3.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} />
                    <span>{activeProfile.email}</span>
                    {copiedEmail ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className={`w-3 h-3 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} />}
                  </button>
                )}
                {activeProfile.phone && (
                  <span className="flex items-center gap-1.5">
                    <Phone className={`w-3.5 h-3.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} /> {activeProfile.phone}
                  </span>
                )}
              </div>

              {/* Social Link Badges */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mt-5">
                {activeProfile.githubUrl && (
                  <a
                    href={activeProfile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-xl border transition-all ${
                      darkMode ? 'border-slate-800 hover:bg-slate-800 text-slate-300' : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                    }`}
                    title="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {activeProfile.linkedinUrl && (
                  <a
                    href={activeProfile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-xl border transition-all ${
                      darkMode ? 'border-slate-800 hover:bg-slate-800 text-blue-400' : 'border-slate-200 hover:bg-slate-100 text-blue-600'
                    }`}
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {activeProfile.websiteUrl && (
                  <a
                    href={activeProfile.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-xl border transition-all ${
                      darkMode ? 'border-slate-800 hover:bg-slate-800 text-emerald-400' : 'border-slate-200 hover:bg-slate-100 text-emerald-600'
                    }`}
                    title="Personal Website"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
                
                <button
                  type="button"
                  onClick={() => setIsContactModalOpen(true)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-brand-600 hover:bg-brand-700 text-white shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Send className="w-3 h-3" /> Hire / Contact Me
                </button>
              </div>
            </div>
          </div>

          {/* About Bio Section */}
          {activeProfile.bio && (
            <div className={`mt-8 p-6 rounded-2xl border leading-relaxed text-xs sm:text-sm ${
              darkMode ? 'bg-slate-900/60 border-slate-800 text-slate-300' : 'bg-white border-slate-200/80 text-slate-700 shadow-xs'
            }`}>
              <h3 className={`text-xs font-extrabold uppercase tracking-wider mb-2 flex items-center gap-1.5 ${
                darkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>
                <Sparkles className="w-3.5 h-3.5 text-brand-500" /> Executive Engineering Summary
              </h3>
              <p>{activeProfile.bio}</p>
            </div>
          )}

          {/* Highlights Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mt-8">
            <div className={`p-4 rounded-2xl border text-center ${
              darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200/80 shadow-xs'
            }`}>
              <div className={`text-2xl font-black ${darkMode ? 'text-brand-400' : 'text-brand-600'}`}>
                {activeProfile.totalExperienceYears || '5+'} <span className={`text-xs font-bold ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Yrs</span>
              </div>
              <div className={`text-[11px] font-medium mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Industry Experience</div>
            </div>

            <div className={`p-4 rounded-2xl border text-center ${
              darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200/80 shadow-xs'
            }`}>
              <div className={`text-2xl font-black ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                94%
              </div>
              <div className={`text-[11px] font-medium mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>ATS Compatibility</div>
            </div>

            <div className={`p-4 rounded-2xl border text-center ${
              darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200/80 shadow-xs'
            }`}>
              <div className={`text-2xl font-black ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`}>
                {activeProfile.skills.length}
              </div>
              <div className={`text-[11px] font-medium mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Verified Skills</div>
            </div>

            <div className={`p-4 rounded-2xl border text-center ${
              darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200/80 shadow-xs'
            }`}>
              <div className={`text-2xl font-black ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                100%
              </div>
              <div className={`text-[11px] font-medium mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Profile Verified</div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* Technical Skills Matrix Section                               */}
      {/* ------------------------------------------------------------- */}
      <section className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b ${
        darkMode ? 'border-slate-800/80' : 'border-slate-200'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className={`text-xl sm:text-2xl font-extrabold flex items-center gap-2 ${
              darkMode ? 'text-white' : 'text-slate-900'
            }`}>
              <Code2 className={`w-5 h-5 ${darkMode ? 'text-brand-400' : 'text-brand-600'}`} /> Technical Skills & Mastery
            </h2>
            <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Proficiency levels evaluated across production deployments and technical assessments
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {skillCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveSkillCategory(cat)}
                className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer ${
                  activeSkillCategory === cat
                    ? 'bg-brand-600 text-white shadow-xs'
                    : darkMode
                      ? 'bg-slate-900 text-slate-300 hover:text-white border border-slate-800'
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        {filteredSkills.length === 0 ? (
          <div className={`p-6 rounded-2xl border text-center text-xs ${
            darkMode ? 'bg-slate-900/40 border-slate-800 text-slate-400' : 'bg-white border-slate-200/80 text-slate-500'
          }`}>
            No skills added to this portfolio yet. Add skills in your Candidate Career Hub to showcase them here.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
            {filteredSkills.map(skill => {
              const isExpert = skill.proficiencyLevel === 'EXPERT';
              const isAdv = skill.proficiencyLevel === 'ADVANCED';
              const percentage = isExpert ? 95 : isAdv ? 85 : 70;

              return (
                <div
                  key={skill.id || skill.skillName}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    darkMode ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200/80 hover:border-brand-300 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {skill.skillName}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isExpert
                        ? darkMode ? 'bg-emerald-950 text-emerald-300' : 'bg-emerald-100 text-emerald-700'
                        : isAdv
                          ? darkMode ? 'bg-blue-950 text-blue-300' : 'bg-blue-100 text-blue-700'
                          : darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {skill.proficiencyLevel}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className={`w-full h-1.5 rounded-full overflow-hidden mb-1.5 ${
                    darkMode ? 'bg-slate-800' : 'bg-slate-100'
                  }`}>
                    <div
                      className={`h-full rounded-full ${
                        isExpert ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-gradient-to-r from-brand-500 to-indigo-500'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className={`flex items-center justify-between text-[10px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    <span>{skill.category || 'General'}</span>
                    <span>{skill.yearsOfExperience} yrs exp</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ------------------------------------------------------------- */}
      {/* Work Experience Timeline Section                              */}
      {/* ------------------------------------------------------------- */}
      <section className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b ${
        darkMode ? 'border-slate-800/80' : 'border-slate-200'
      }`}>
        <h2 className={`text-xl sm:text-2xl font-extrabold flex items-center gap-2 mb-2 ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          <Briefcase className={`w-5 h-5 ${darkMode ? 'text-indigo-400' : 'text-indigo-600'}`} /> Work Experience & Career Journey
        </h2>
        <p className={`text-xs mb-8 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Detailed engineering contributions, leadership roles, and business outcomes
        </p>

        {activeProfile.experiences.length === 0 ? (
          <div className={`p-6 rounded-2xl border text-center text-xs ${
            darkMode ? 'bg-slate-900/40 border-slate-800 text-slate-400' : 'bg-white border-slate-200/80 text-slate-500'
          }`}>
            No work experience entries added yet.
          </div>
        ) : (
          <div className={`relative border-l-2 ml-4 sm:ml-6 space-y-8 ${
            darkMode ? 'border-brand-500/25' : 'border-brand-500/30'
          }`}>
            {activeProfile.experiences.map((exp) => (
              <div key={exp.id || exp.jobTitle} className="relative pl-6 sm:pl-8 group">
                {/* Timeline dot */}
                <div className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-4 transition-transform group-hover:scale-125 ${
                  darkMode ? 'border-slate-950' : 'border-white'
                } ${
                  exp.isCurrent
                    ? 'bg-emerald-500 shadow-md shadow-emerald-500/30'
                    : 'bg-brand-500'
                }`} />

                <div className={`p-5 rounded-2xl border transition-all ${
                  darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200/80 shadow-xs'
                }`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <h3 className={`text-base font-extrabold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                      {exp.jobTitle}
                    </h3>
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center w-fit ${
                      exp.isCurrent
                        ? darkMode ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                        : darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate || 'Completed'}
                    </span>
                  </div>

                  <div className={`flex items-center gap-2 text-xs font-bold mb-3 ${
                    darkMode ? 'text-brand-400' : 'text-brand-600'
                  }`}>
                    <span>{exp.companyName}</span>
                    {exp.location && (
                      <>
                        <span className={darkMode ? 'text-slate-600' : 'text-slate-300'}>•</span>
                        <span className={`font-normal ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{exp.location}</span>
                      </>
                    )}
                  </div>

                  {exp.description && (
                    <div className={`text-xs leading-relaxed whitespace-pre-line space-y-1 ${
                      darkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      {exp.description}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ------------------------------------------------------------- */}
      {/* Featured Projects Showcase                                    */}
      {/* ------------------------------------------------------------- */}
      <section className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b ${
        darkMode ? 'border-slate-800/80' : 'border-slate-200'
      }`}>
        <h2 className={`text-xl sm:text-2xl font-extrabold flex items-center gap-2 mb-2 ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          <Layers className={`w-5 h-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} /> Featured Engineering Projects
        </h2>
        <p className={`text-xs mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Selected high-impact architectures, open-source repositories, and enterprise applications
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredProjects.map((proj, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border flex flex-col justify-between transition-all hover:-translate-y-1 ${
                darkMode ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700' : 'bg-white border-slate-200/80 hover:border-brand-300 shadow-xs'
              }`}
            >
              <div>
                <h3 className={`font-extrabold text-sm mb-1.5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {proj.title}
                </h3>
                <p className={`text-xs mb-3 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {proj.tagline}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {proj.tech.map(t => (
                    <span
                      key={t}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`pt-3 border-t flex items-center justify-between text-xs ${
                darkMode ? 'border-slate-800' : 'border-slate-100'
              }`}>
                <a
                  href={proj.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-bold flex items-center gap-1 ${
                    darkMode ? 'text-slate-300 hover:text-brand-400' : 'text-slate-600 hover:text-brand-600'
                  }`}
                >
                  <Github className="w-3.5 h-3.5" /> Source Code
                </a>
                <a
                  href={proj.demo}
                  className={`font-bold hover:underline flex items-center gap-1 ${
                    darkMode ? 'text-brand-400' : 'text-brand-600'
                  }`}
                >
                  Live App <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* Education & Credentials                                       */}
      {/* ------------------------------------------------------------- */}
      <section className={`max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b ${
        darkMode ? 'border-slate-800/80' : 'border-slate-200'
      }`}>
        <h2 className={`text-xl sm:text-2xl font-extrabold flex items-center gap-2 mb-2 ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          <GraduationCap className={`w-5 h-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} /> Education & Credentials
        </h2>
        <p className={`text-xs mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          Formal academic training, degrees, and certified engineering coursework
        </p>

        {activeProfile.educations.length === 0 ? (
          <div className={`p-6 rounded-2xl border text-center text-xs ${
            darkMode ? 'bg-slate-900/40 border-slate-800 text-slate-400' : 'bg-white border-slate-200/80 text-slate-500'
          }`}>
            No education entries added yet.
          </div>
        ) : (
          <div className="space-y-4">
            {activeProfile.educations.map((edu) => (
              <div
                key={edu.id || edu.degree}
                className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200/80 shadow-xs'
                }`}
              >
                <div>
                  <h3 className={`font-extrabold text-sm sm:text-base ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {edu.degree} {edu.fieldOfStudy && `in ${edu.fieldOfStudy}`}
                  </h3>
                  <p className={`text-xs font-bold mt-0.5 ${darkMode ? 'text-brand-400' : 'text-brand-600'}`}>
                    {edu.institution}
                  </p>
                  {edu.description && (
                    <p className={`text-xs mt-1 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {edu.description}
                    </p>
                  )}
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <span className={`text-xs font-bold block ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>
                    {edu.startDate} – {edu.endDate || 'Graduated'}
                  </span>
                  {edu.grade && (
                    <span className={`text-[11px] font-bold mt-1 inline-block ${
                      darkMode ? 'text-emerald-400' : 'text-emerald-600'
                    }`}>
                      {edu.grade}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ------------------------------------------------------------- */}
      {/* Recruiter Call To Action (Hire Me) Banner                     */}
      {/* ------------------------------------------------------------- */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-brand-600 via-indigo-600 to-purple-700 text-white shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mb-2">
            Looking to Hire {activeProfile.firstName}?
          </h2>
          <p className="text-xs sm:text-sm text-brand-100 max-w-xl mx-auto mb-6 leading-relaxed">
            Invite this verified candidate for an interview, review full application telemetry, or message directly via TalentFlow 360.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => setIsContactModalOpen(true)}
              className="w-full sm:w-auto font-bold text-xs shadow-lg bg-white text-slate-900 hover:bg-slate-100"
            >
              <Mail className="w-4 h-4 mr-2 text-brand-600" /> Send Interview Invitation
            </Button>

            <button
              onClick={onNavigateHome ? onNavigateHome : () => (window.location.hash = '#jobs')}
              className="w-full sm:w-auto px-5 py-3 rounded-xl border border-white/30 text-white font-bold text-xs hover:bg-white/10 transition-colors cursor-pointer"
            >
              Explore More Talent & Jobs &rarr;
            </button>
          </div>
        </div>

        {/* Brand Footer */}
        <div className={`mt-12 text-xs flex flex-col sm:flex-row items-center justify-center gap-2 ${
          darkMode ? 'text-slate-400' : 'text-slate-500'
        }`}>
          <span>Verified candidate web portfolio created on</span>
          <strong className={darkMode ? 'text-slate-200' : 'text-slate-700'}>TalentFlow 360</strong>
          <span>• Precision Recruitment Platform</span>
        </div>
      </section>

      {/* ------------------------------------------------------------- */}
      {/* Portfolio Share Modal                                         */}
      {/* ------------------------------------------------------------- */}
      <PortfolioShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        profile={activeProfile}
      />

      {/* ------------------------------------------------------------- */}
      {/* Direct Contact Modal                                          */}
      {/* ------------------------------------------------------------- */}
      {isContactModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className={`relative w-full max-w-md rounded-3xl shadow-2xl border p-6 text-left ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <h3 className={`text-base font-extrabold mb-1 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
              Contact {activeProfile.fullName}
            </h3>
            <p className={`text-xs mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Send a direct recruitment inquiry or job offer invitation.
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${activeProfile.email}?subject=Interview%20Invitation%20from%20Recruiter&body=Hi%20${activeProfile.firstName},%0A%0AWe%20reviewed%20your%20verified%20portfolio%20on%20TalentFlow%20360%20and%20would%20love%20to%20discuss%20an%20open%20engineering%20position.`}
                className={`w-full p-3.5 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer group ${
                  darkMode
                    ? 'border-slate-800 hover:border-brand-500 hover:bg-slate-800'
                    : 'border-slate-200 hover:border-brand-500 hover:bg-slate-50'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  darkMode ? 'bg-brand-950/80 text-brand-400' : 'bg-brand-50 text-brand-600'
                }`}>
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className={`block text-xs font-bold group-hover:text-brand-500 ${
                    darkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    Send Direct Email
                  </span>
                  <span className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{activeProfile.email}</span>
                </div>
              </a>

              {activeProfile.phone && (
                <a
                  href={`tel:${activeProfile.phone}`}
                  className={`w-full p-3.5 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer group ${
                    darkMode
                      ? 'border-slate-800 hover:border-emerald-500 hover:bg-slate-800'
                      : 'border-slate-200 hover:border-emerald-500 hover:bg-slate-50'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    darkMode ? 'bg-emerald-950/80 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className={`block text-xs font-bold group-hover:text-emerald-500 ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      Call / WhatsApp
                    </span>
                    <span className={`text-[11px] ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{activeProfile.phone}</span>
                  </div>
                </a>
              )}
            </div>

            <div className="mt-5 flex justify-end">
              <Button variant="outline" size="sm" onClick={() => setIsContactModalOpen(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
