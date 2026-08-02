import React from 'react';
import { InternProfile } from '../types';
import { RHLogo } from './RHLogo';
import { 
  UserCheck, 
  PlusCircle, 
  Sparkles, 
  Printer, 
  Award, 
  LayoutDashboard, 
  CheckSquare, 
  MessageSquareText, 
  FileDown,
  BookOpen
} from 'lucide-react';

interface HeaderProps {
  currentProfile: InternProfile;
  profiles: InternProfile[];
  onSelectProfile: (id: string) => void;
  onOpenNewInternModal: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isTutorMode: boolean;
  setIsTutorMode: (mode: boolean) => void;
  onOpenAICoach: () => void;
  onExportPdf: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentProfile,
  profiles,
  onSelectProfile,
  onOpenNewInternModal,
  activeTab,
  setActiveTab,
  isTutorMode,
  setIsTutorMode,
  onOpenAICoach,
  onExportPdf,
}) => {
  return (
    <header className="bg-slate-900 text-white shadow-lg border-b border-slate-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header Bar */}
        <div className="py-3 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <RHLogo className="w-10 h-10 shadow-md" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white">GRH Conseil</span>
                <span className="bg-blue-900/80 text-blue-200 text-xs px-2 py-0.5 rounded-full font-medium border border-blue-700/50">
                  Guide d'intégration stagiaires
                </span>
              </div>
              <p className="text-xs text-slate-400">Optimiser la réussite par la proactivité</p>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2 sm:gap-3">
            {/* AI Assistant Button */}
            <button
              onClick={onOpenAICoach}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow transition-all hover:scale-[1.02] cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>Coach IA intégration</span>
            </button>

            {/* Export PDF Button */}
            <button
              onClick={onExportPdf}
              title="Exporter l'archive PDF officielle"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-blue-300 hover:text-white border border-slate-700 shadow-2xs transition-all cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>

            {/* Tutor Mode Toggle Switch */}
            <div className="flex items-center bg-slate-800 rounded-lg p-1 border border-slate-700">
              <button
                onClick={() => setIsTutorMode(false)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all ${
                  !isTutorMode
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Vue stagiaire
              </button>
              <button
                onClick={() => setIsTutorMode(true)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all flex items-center gap-1 ${
                  isTutorMode
                    ? 'bg-emerald-600 text-white shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Mode tuteur</span>
              </button>
            </div>

            {/* Profile Switcher */}
            <div className="flex items-center gap-2">
              <select
                value={currentProfile.id}
                onChange={(e) => onSelectProfile(e.target.value)}
                className="bg-slate-800 text-slate-200 text-xs font-medium py-1.5 px-3 rounded-lg border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 max-w-[180px] sm:max-w-[220px] truncate"
              >
                {profiles.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.info.nomPrenoms || 'Nouveau stagiaire'}
                  </option>
                ))}
              </select>

              <button
                onClick={onOpenNewInternModal}
                title="Ajouter un nouveau stagiaire"
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition"
              >
                <PlusCircle className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 sm:space-x-4 overflow-x-auto py-2 text-xs sm:text-sm no-scrollbar">
          <button
            onClick={() => setActiveTab('guide')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'guide'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Mode d'emploi</span>
          </button>

          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'dashboard'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Tableau de bord</span>
          </button>

          <button
            onClick={() => setActiveTab('roadmap')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'roadmap'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            <span>Feuille de route (8 phases)</span>
          </button>

          <button
            onClick={() => setActiveTab('softskills')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'softskills'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Compétences comportementales</span>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'reviews'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <MessageSquareText className="w-4 h-4" />
            <span>Entretiens & bilan</span>
          </button>

          <button
            onClick={() => setActiveTab('coach')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'coach'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm font-bold'
                : 'text-indigo-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            <span>Coach IA intégration</span>
          </button>

          <button
            onClick={() => setActiveTab('print')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
              activeTab === 'print'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Printer className="w-4 h-4" />
            <span>Livret imprimable (PDF)</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
