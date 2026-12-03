import React, { useState } from 'react';
import {
  X, Check, Copy, ExternalLink, Share2, Globe, Sparkles,
  Linkedin, Twitter, MessageCircle, Mail, ShieldCheck, Eye
} from 'lucide-react';
import { Button } from '../common/Button';
import { CandidateProfile } from '../../services/profileService';

interface PortfolioShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: CandidateProfile | null;
  onViewLive?: (slug: string) => void;
}

export const PortfolioShareModal: React.FC<PortfolioShareModalProps> = ({
  isOpen,
  onClose,
  profile,
  onViewLive,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  // Generate URL slug from candidate name
  const nameSlug = profile
    ? `${profile.firstName || 'candidate'}-${profile.lastName || 'portfolio'}`.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    : 'alex-morgan';

  const origin = window.location.origin;
  const portfolioUrl = `${origin}/#portfolio/${nameSlug}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(portfolioUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const shareText = `Check out my verified software engineering portfolio on TalentFlow 360: ${portfolioUrl}`;

  const handleShareLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(portfolioUrl)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShareTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShareWhatsApp = () => {
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShareEmail = () => {
    const subject = encodeURIComponent(`Portfolio - ${profile?.fullName || 'Software Engineer'}`);
    const body = encodeURIComponent(`Hi,\n\nPlease review my verified tech portfolio and resume on TalentFlow 360:\n\n${portfolioUrl}\n\nBest regards,\n${profile?.fullName || ''}`);
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
  };

  const handleViewPortfolio = () => {
    if (onViewLive) {
      onViewLive(nameSlug);
    } else {
      window.location.hash = `#portfolio/${nameSlug}`;
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
        {/* Header with decorative gradient */}
        <div className="p-6 pb-4 border-b border-slate-100 bg-gradient-to-r from-brand-600/10 via-indigo-600/10 to-transparent flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-brand-500/20">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-extrabold text-slate-900">
                  Your Public Web Portfolio
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" /> Live
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Share this link with recruiters, hiring managers, and on your social profiles.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Portfolio Card Preview */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-brand-600 text-white font-extrabold text-lg flex items-center justify-center border-2 border-white/20 shadow-xs">
                {profile?.firstName?.[0] || 'A'}{profile?.lastName?.[0] || 'M'}
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-white">
                  {profile?.fullName || 'Alex Morgan'}
                </h4>
                <p className="text-[11px] text-brand-200">
                  {profile?.headline || 'Senior Full Stack Software Engineer'}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-slate-400">
                    📍 {profile?.location || 'Bengaluru, India'}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-semibold">
                    • {profile?.skills?.length || 8} Verified Skills
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[11px] text-slate-400">
              <span className="flex items-center gap-1 text-slate-300">
                <Sparkles className="w-3 h-3 text-brand-400" /> TalentFlow 360 Verified
              </span>
              <span className="font-mono text-[10px] text-brand-300">
                portfolio/{nameSlug}
              </span>
            </div>
          </div>

          {/* Copyable Public Link Bar */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Unique Shareable Portfolio URL:
            </label>
            <div className="flex items-center gap-2">
              <div className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-mono text-slate-700 truncate select-all">
                {portfolioUrl}
              </div>
              <Button
                variant={copied ? 'primary' : 'outline'}
                size="sm"
                onClick={handleCopyLink}
                className="shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-1 text-emerald-400" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" /> Copy
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Social Share Intent Buttons */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              Share to Channels:
            </label>
            <div className="grid grid-cols-4 gap-2">
              <button
                type="button"
                onClick={handleShareLinkedIn}
                className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 flex flex-col items-center justify-center gap-1 text-slate-700 hover:text-blue-600 transition-all cursor-pointer group"
              >
                <Linkedin className="w-4 h-4 text-blue-600" />
                <span className="text-[10px] font-bold">LinkedIn</span>
              </button>

              <button
                type="button"
                onClick={handleShareTwitter}
                className="p-2.5 rounded-xl border border-slate-200 hover:border-slate-900 hover:bg-slate-50 flex flex-col items-center justify-center gap-1 text-slate-700 hover:text-slate-900 transition-all cursor-pointer group"
              >
                <Twitter className="w-4 h-4 text-sky-500" />
                <span className="text-[10px] font-bold">X (Twitter)</span>
              </button>

              <button
                type="button"
                onClick={handleShareWhatsApp}
                className="p-2.5 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/50 flex flex-col items-center justify-center gap-1 text-slate-700 hover:text-emerald-600 transition-all cursor-pointer group"
              >
                <MessageCircle className="w-4 h-4 text-emerald-500" />
                <span className="text-[10px] font-bold">WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleShareEmail}
                className="p-2.5 rounded-xl border border-slate-200 hover:border-brand-500 hover:bg-brand-50/50 flex flex-col items-center justify-center gap-1 text-slate-700 hover:text-brand-600 transition-all cursor-pointer group"
              >
                <Mail className="w-4 h-4 text-brand-600" />
                <span className="text-[10px] font-bold">Email</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 pt-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-bold text-slate-500 hover:text-slate-700 transition-colors cursor-pointer"
          >
            Close
          </button>
          
          <Button
            variant="primary"
            size="md"
            onClick={handleViewPortfolio}
            className="shadow-md shadow-brand-500/20"
          >
            <Eye className="w-4 h-4 mr-1.5" />
            Open Live Portfolio &rarr;
          </Button>
        </div>
      </div>
    </div>
  );
};
