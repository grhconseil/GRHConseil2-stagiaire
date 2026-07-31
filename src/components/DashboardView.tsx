import React, { useState } from 'react';
import { InternProfile, TaskStatus } from '../types';
import { InternInfoCard } from './InternInfoCard';
import { generateInternProfilePDF } from '../utils/exportPdf';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Award, 
  TrendingUp, 
  ArrowRight, 
  CheckSquare, 
  ShieldCheck, 
  Sparkles,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  BarChart3,
  AlertTriangle,
  BellRing,
  Calendar,
  CalendarDays,
  Check,
  Search,
  Filter,
  FileDown,
  UserPlus,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { calculateEndDate, getDaysUntilEnd } from '../utils/dateUtils';
import {
  ResponsiveContainer,
  ComposedChart,
  BarChart,
  Bar,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell
} from 'recharts';

interface DashboardViewProps {
  profile: InternProfile;
  profiles?: InternProfile[];
  onSelectProfile?: (id: string) => void;
  onUpdateProfile: (updated: InternProfile) => void;
  onNavigateToTab: (tab: string, phaseNumber?: number) => void;
  isTutorMode: boolean;
  onOpenNewInternModal?: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  profile,
  profiles = [],
  onSelectProfile,
  onUpdateProfile,
  onNavigateToTab,
  isTutorMode,
  onOpenNewInternModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const allProfiles = profiles.length > 0 ? profiles : [profile];

  const filteredProfiles = allProfiles.filter((p) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    const name = (p.info.nomPrenoms || '').toLowerCase();
    const poste = (p.info.poste || '').toLowerCase();
    return name.includes(q) || poste.includes(q);
  });

  const getProfileProgress = (p: InternProfile) => {
    const tasks = p.phases.flatMap((phase) => phase.tasks);
    const validated = tasks.filter((t) => t.status === 'validated').length;
    return Math.round((validated / (tasks.length || 1)) * 100);
  };
  // Calculations
  const allTasks = profile.phases.flatMap(p => p.tasks);
  const totalTasks = allTasks.length;
  const validatedTasks = allTasks.filter(t => t.status === 'validated').length;
  const inProgressTasks = allTasks.filter(t => t.status === 'in_progress').length;
  const pendingTasks = allTasks.filter(t => t.status === 'pending').length;

  const globalPercentage = Math.round((validatedTasks / (totalTasks || 1)) * 100);

  // Soft Skills breakdown
  const softSkillsCount = {
    mastered: profile.softSkills.filter(s => s.rating === 'mastered').length,
    acquired: profile.softSkills.filter(s => s.rating === 'acquired').length,
    in_progress: profile.softSkills.filter(s => s.rating === 'in_progress').length,
    to_reinforce: profile.softSkills.filter(s => s.rating === 'to_reinforce').length,
  };

  // Overdue Task Calculation & Notifications System
  const todayStr = new Date().toISOString().split('T')[0];

  const getDaysOverdue = (datePlannedStr: string): number => {
    const planned = new Date(datePlannedStr);
    const today = new Date();
    planned.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const diffTime = today.getTime() - planned.getTime();
    return Math.max(1, Math.floor(diffTime / (1000 * 60 * 60 * 24)));
  };

  const overdueTasks = profile.phases.flatMap(phase =>
    phase.tasks
      .filter(t => t.status !== 'validated' && t.datePlanned && t.datePlanned < todayStr)
      .map(t => ({
        phaseId: phase.id,
        phaseNumber: phase.number,
        phaseTitle: phase.title.replace(`Phase ${phase.number} - `, ''),
        taskId: t.id,
        taskCode: t.code,
        taskLabel: t.label,
        status: t.status,
        datePlanned: t.datePlanned!,
        daysOverdue: getDaysOverdue(t.datePlanned!)
      }))
  ).sort((a, b) => b.daysOverdue - a.daysOverdue);

  const [overdueFilter, setOverdueFilter] = useState<'all' | 'critical'>('all');
  const [overdueSearch, setOverdueSearch] = useState('');
  const [isOverdueSectionCollapsed, setIsOverdueSectionCollapsed] = useState(false);

  const filteredOverdueTasks = overdueTasks.filter(t => {
    const matchesFilter = overdueFilter === 'all' || t.daysOverdue >= 5;
    const matchesSearch = t.taskLabel.toLowerCase().includes(overdueSearch.toLowerCase()) ||
                          t.taskCode.toLowerCase().includes(overdueSearch.toLowerCase()) ||
                          t.phaseTitle.toLowerCase().includes(overdueSearch.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleValidateOverdueTask = (phaseId: string, taskId: string) => {
    const nowStr = new Date().toISOString().split('T')[0];
    const updatedPhases = profile.phases.map(p => {
      if (p.id !== phaseId) return p;
      return {
        ...p,
        tasks: p.tasks.map(t => {
          if (t.id !== taskId) return t;
          return {
            ...t,
            status: 'validated' as TaskStatus,
            dateDone: nowStr,
            signatureTutor: isTutorMode ? true : t.signatureTutor,
            tutorValidatorName: isTutorMode ? (profile.info.tuteur || 'Tuteur GRH Conseil') : t.tutorValidatorName
          };
        })
      };
    });
    onUpdateProfile({ ...profile, phases: updatedPhases, updatedAt: new Date().toISOString() });
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
  };

  const handleQuickReschedule = (phaseId: string, taskId: string, addDays: number) => {
    const d = new Date();
    d.setDate(d.getDate() + addDays);
    const newDateStr = d.toISOString().split('T')[0];

    const updatedPhases = profile.phases.map(p => {
      if (p.id !== phaseId) return p;
      return {
        ...p,
        tasks: p.tasks.map(t => {
          if (t.id !== taskId) return t;
          return {
            ...t,
            datePlanned: newDateStr
          };
        })
      };
    });
    onUpdateProfile({ ...profile, phases: updatedPhases, updatedAt: new Date().toISOString() });
  };

  // Recharts Data calculation
  let cumulativeValidated = 0;
  let cumulativeTotal = 0;

  const chartData = profile.phases.map((phase) => {
    const total = phase.tasks.length;
    const validated = phase.tasks.filter(t => t.status === 'validated').length;
    const inProgress = phase.tasks.filter(t => t.status === 'in_progress').length;
    const pending = phase.tasks.filter(t => t.status === 'pending').length;
    const completionPct = Math.round((validated / (total || 1)) * 100);

    cumulativeValidated += validated;
    cumulativeTotal += total;
    const cumulativePct = Math.round((cumulativeValidated / (cumulativeTotal || 1)) * 100);

    return {
      phaseNumber: phase.number,
      name: `Phase ${phase.number}`,
      shortName: `P${phase.number}`,
      cleanTitle: phase.title.replace(`Phase ${phase.number} - `, ''),
      completionPct,
      cumulativePct,
      validated,
      inProgress,
      pending,
      total,
    };
  });

  const [chartViewMode, setChartViewMode] = useState<'combined' | 'phase' | 'cumulative'>('combined');

  const handleCelebrate = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Interns Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <span>Recherche & filtrage des stagiaires</span>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                  {filteredProfiles.length} / {allProfiles.length}
                </span>
              </h2>
              <p className="text-xs text-slate-500">
                Filtrer par nom, prénom ou intitulé de poste pour sélectionner un profil.
              </p>
            </div>
          </div>

          {onOpenNewInternModal && (
            <button
              onClick={onOpenNewInternModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-2xs transition shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <UserPlus className="w-4 h-4" />
              <span>Nouveau stagiaire</span>
            </button>
          )}
        </div>

        {/* Input Field */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par nom, prénom (ex: Thomas Dubois, Sarah) ou intitulé de poste (ex: Assistant RH)..."
            className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-md transition"
              title="Effacer la recherche"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Results list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
          {filteredProfiles.map((p) => {
            const isSelected = p.id === profile.id;
            const progress = getProfileProgress(p);
            const pDaysLeft = getDaysUntilEnd(p.info.dateFinStage, p.info.dateArriveeEffective, p.info.dureeStage);
            const pEndingSoon = pDaysLeft !== null && pDaysLeft <= 15;

            return (
              <div
                key={p.id}
                onClick={() => onSelectProfile && onSelectProfile(p.id)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-3 relative ${
                  isSelected
                    ? 'bg-blue-50/80 border-blue-400 shadow-xs ring-1 ring-blue-400'
                    : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                {p.info.photoUrl ? (
                  <img
                    src={p.info.photoUrl}
                    alt={p.info.nomPrenoms}
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs shrink-0">
                    {p.info.nomPrenoms?.substring(0, 2).toUpperCase() || 'ST'}
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h3 className={`text-xs font-bold truncate ${isSelected ? 'text-blue-900' : 'text-slate-900'}`}>
                      {p.info.nomPrenoms || 'Stagiaire sans nom'}
                    </h3>
                    <div className="flex items-center gap-1 shrink-0">
                      {pEndingSoon && (
                        <span
                          className="inline-flex items-center gap-0.5 text-[9px] font-black px-1.5 py-0.5 bg-amber-500 text-white rounded-md animate-pulse shadow-2xs"
                          title={`Date de fin de stage proche (moins de 15j): ${pDaysLeft <= 0 ? 'Fin atteinte' : `dans ${pDaysLeft}j`}`}
                        >
                          <AlertTriangle className="w-2.5 h-2.5" />
                          {pDaysLeft <= 0 ? 'Exp' : `J-${pDaysLeft}`}
                        </span>
                      )}
                      {isSelected && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 bg-blue-600 text-white rounded-md shrink-0">
                          <Check className="w-3 h-3" />
                          Actif
                        </span>
                      )}
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {p.info.poste || 'Assistant RH stagiaire'}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex-1 bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-blue-600 h-full rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-semibold text-slate-600">{progress}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProfiles.length === 0 && (
          <div className="p-4 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200 space-y-2">
            <p className="text-xs text-slate-500 font-medium">
              Aucun stagiaire ne correspond à « <span className="font-bold text-slate-700">{searchQuery}</span> »
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700 underline cursor-pointer"
            >
              Réinitialiser la recherche
            </button>
          </div>
        )}
      </div>

      {/* End of Stage Alert Banner (when < 15 days remaining) */}
      {(() => {
        const activeDaysLeft = getDaysUntilEnd(profile.info.dateFinStage, profile.info.dateArriveeEffective, profile.info.dureeStage);
        if (activeDaysLeft === null || activeDaysLeft > 15) return null;

        const isExpired = activeDaysLeft <= 0;
        const endDateDisplay = profile.info.dateFinStage || calculateEndDate(profile.info.dateArriveeEffective, profile.info.dureeStage || '6 mois') || 'Prochainement';

        return (
          <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-2xl p-4 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-amber-400/50">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="p-2.5 bg-white/20 backdrop-blur-md rounded-xl shrink-0">
                <AlertTriangle className="w-6 h-6 text-white animate-bounce" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-extrabold text-sm sm:text-base tracking-tight">
                    {isExpired ? "⚠️ Date de fin de stage atteinte ou dépassée !" : `⚠️ Rappel : Fin de stage dans ${activeDaysLeft} jour${activeDaysLeft > 1 ? 's' : ''} !`}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-white text-amber-900 shadow-2xs">
                    Rappel -15 jours
                  </span>
                </div>
                <p className="text-xs text-amber-50 mt-1 leading-relaxed">
                  Le stage de <strong>{profile.info.nomPrenoms || 'ce stagiaire'}</strong> se termine le <strong>{endDateDisplay}</strong>. 
                  Pensez à planifier l'entretien final, valider les compétences et finaliser le livret d'intégration.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigateToTab('final-validation')}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-white hover:bg-amber-50 text-amber-900 text-xs font-bold rounded-xl shadow transition shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <span>Accéder à la validation finale</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })()}

      {/* Administrative Info Card */}
      <InternInfoCard
        info={profile.info}
        onUpdateInfo={(updatedInfo) => {
          onUpdateProfile({ ...profile, info: updatedInfo, updatedAt: new Date().toISOString() });
        }}
        isTutorMode={isTutorMode}
      />

      {/* Hero Progression Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Parcours d'intégration GRH Conseil</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Abonné(e) à la proactivité
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              L'autonomie et la prise d'initiative sont les clés de votre réussite. Suivez vos validations phase par phase, évaluez vos soft skills et échangez avec votre tuteur.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigateToTab('roadmap')}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-4 py-2 rounded-xl transition shadow cursor-pointer"
              >
                <span>Accéder aux 8 phases</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => generateInternProfilePDF(profile)}
                title="Télécharger le rapport d'archive PDF complet"
                className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-blue-200 hover:text-white font-semibold text-xs px-3.5 py-2 rounded-xl border border-slate-700 transition cursor-pointer shadow-2xs"
              >
                <FileDown className="w-4 h-4 text-blue-400" />
                <span>Exporter le PDF d'archive</span>
              </button>

              {globalPercentage === 100 && (
                <button
                  onClick={handleCelebrate}
                  className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold text-xs px-3.5 py-2 rounded-xl shadow transition cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Célébrer la réussite !</span>
                </button>
              )}
            </div>
          </div>

          {/* Progress Circular Display */}
          <div className="flex flex-col items-center justify-center bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10 min-w-[200px]">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.5"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-blue-500 transition-all duration-1000 ease-out"
                  strokeDasharray={`${globalPercentage}, 100`}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-white">{globalPercentage}%</span>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-medium">Complété</span>
              </div>
            </div>
            <p className="text-xs text-slate-300 font-medium mt-3">
              {validatedTasks} sur {totalTasks} actions validées
            </p>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Actions validées</p>
            <p className="text-xl font-bold text-slate-900">{validatedTasks}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">En cours</p>
            <p className="text-xl font-bold text-slate-900">{inProgressTasks}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
          <div className="p-3 bg-slate-100 rounded-xl text-slate-600">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">À planifier</p>
            <p className="text-xl font-bold text-slate-900">{pendingTasks}</p>
          </div>
        </div>

        <div className={`p-4 rounded-xl border shadow-sm flex items-center gap-3 transition-all ${
          overdueTasks.length > 0 
            ? 'bg-rose-50/90 border-rose-200 text-rose-900' 
            : 'bg-white border-slate-200'
        }`}>
          <div className={`p-3 rounded-xl ${overdueTasks.length > 0 ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">En retard</p>
            <div className="flex items-center gap-1.5">
              <p className={`text-xl font-bold ${overdueTasks.length > 0 ? 'text-rose-700' : 'text-slate-900'}`}>
                {overdueTasks.length}
              </p>
              {overdueTasks.length > 0 && (
                <span className="text-[10px] font-bold bg-rose-200 text-rose-800 px-1.5 py-0.5 rounded-full">
                  Alerte
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3 col-span-2 sm:col-span-1">
          <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-medium">Compétences comportementales acquises</p>
            <p className="text-xl font-bold text-slate-900">
              {softSkillsCount.mastered + softSkillsCount.acquired} / 10
            </p>
          </div>
        </div>
      </div>

      {/* AI Coach Integration Banner / Quick Access Card */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 rounded-2xl p-5 text-white shadow-lg border border-indigo-700/50 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-3 bg-indigo-600/80 rounded-2xl border border-indigo-400/30 text-amber-300 shadow-md shrink-0">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-base">Espace libre - Coach IA intégration</h3>
              <span className="bg-amber-400/20 text-amber-200 border border-amber-400/40 text-[10px] font-bold px-2 py-0.5 rounded-full">
                IA RH active
              </span>
            </div>
            <p className="text-xs text-indigo-100 max-w-2xl leading-relaxed">
              Un espace libre dédié pour poser vos questions au Coach IA, consulter les documents du cabinet, vous faire guider pour la <strong>tâche 8.11 (Créer sa page LinkedIn)</strong> ou préparer vos entretiens tuteur.
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigateToTab('coach')}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition hover:scale-[1.02] cursor-pointer shrink-0 self-start md:self-center"
        >
          <Sparkles className="w-4 h-4 text-slate-950" />
          <span>Accéder à l'espace libre Coach IA</span>
          <ArrowRight className="w-4 h-4 text-slate-950" />
        </button>
      </div>
      <div className={`rounded-2xl border transition-all duration-300 shadow-sm overflow-hidden ${
        overdueTasks.length > 0
          ? 'bg-gradient-to-br from-rose-50/90 via-white to-amber-50/40 border-rose-200'
          : 'bg-gradient-to-r from-emerald-50/80 via-white to-teal-50/40 border-emerald-200'
      }`}>
        <div className="p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/60">
            <div className="flex items-start gap-3">
              <div className={`p-2.5 rounded-xl text-white shadow-sm shrink-0 ${
                overdueTasks.length > 0 ? 'bg-rose-600' : 'bg-emerald-600'
              }`}>
                {overdueTasks.length > 0 ? (
                  <BellRing className="w-5 h-5" />
                ) : (
                  <CheckCircle2 className="w-5 h-5" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-extrabold text-slate-900 text-base">
                    {overdueTasks.length > 0
                      ? 'Alertes & actions en retard d\'échéance'
                      : 'Suivi des échéances : tout est à jour'}
                  </h3>
                  {overdueTasks.length > 0 && (
                    <span className="bg-rose-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
                      {overdueTasks.length} {overdueTasks.length === 1 ? 'action en retard' : 'actions en retard'}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 mt-0.5">
                  {overdueTasks.length > 0
                    ? 'Détection automatique des tâches non validées dont la date d\'échéance prévue est dépassée.'
                    : 'Toutes vos actions planifiées respectent le calendrier prévisionnel d\'intégration.'}
                </p>
              </div>
            </div>

            {overdueTasks.length > 0 && (
              <button
                onClick={() => setIsOverdueSectionCollapsed(!isOverdueSectionCollapsed)}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1 self-start sm:self-auto bg-white/80 px-3 py-1.5 rounded-lg border border-slate-200 cursor-pointer shadow-2xs"
              >
                <span>{isOverdueSectionCollapsed ? 'Afficher les alertes' : 'Masquer le panneau'}</span>
                {isOverdueSectionCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </button>
            )}
          </div>

          {overdueTasks.length > 0 && !isOverdueSectionCollapsed && (
            <div className="space-y-3 pt-1">
              {/* Controls bar: Filters & Search */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 bg-white/80 p-2 rounded-xl border border-rose-100">
                <div className="flex items-center gap-1 bg-slate-100/80 p-1 rounded-lg">
                  <button
                    onClick={() => setOverdueFilter('all')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition cursor-pointer ${
                      overdueFilter === 'all'
                        ? 'bg-white text-rose-700 shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Toutes ({overdueTasks.length})
                  </button>
                  <button
                    onClick={() => setOverdueFilter('critical')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition cursor-pointer ${
                      overdueFilter === 'critical'
                        ? 'bg-rose-600 text-white shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Urgentes (&gt;5j) ({overdueTasks.filter(t => t.daysOverdue >= 5).length})
                  </button>
                </div>

                <div className="relative flex-1 max-w-xs">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Rechercher une alerte..."
                    value={overdueSearch}
                    onChange={(e) => setOverdueSearch(e.target.value)}
                    className="w-full pl-8 pr-3 py-1 text-xs bg-white rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-rose-400"
                  />
                </div>
              </div>

              {/* Overdue Task Cards List */}
              <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                {filteredOverdueTasks.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4 text-center bg-white/50 rounded-xl border border-dashed border-slate-200">
                    Aucune alerte ne correspond à vos filtres de recherche.
                  </p>
                ) : (
                  filteredOverdueTasks.map((task) => (
                    <div
                      key={`${task.phaseId}-${task.taskId}`}
                      className="bg-white p-3.5 rounded-xl border border-rose-100 shadow-2xs hover:shadow-sm transition flex flex-col md:flex-row md:items-center justify-between gap-3 group"
                    >
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
                            Phase {task.phaseNumber}
                          </span>
                          <span className="text-[10px] font-mono font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
                            Action {task.taskCode}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                            task.daysOverdue >= 5
                              ? 'bg-rose-100 text-rose-800 border-rose-200'
                              : 'bg-amber-100 text-amber-800 border-amber-200'
                          }`}>
                            <AlertCircle className="w-3 h-3 inline mr-1" />
                            Retard de {task.daysOverdue} {task.daysOverdue === 1 ? 'jour' : 'jours'}
                          </span>
                          <span className="text-[10px] text-slate-500 flex items-center gap-1 ml-auto md:ml-0">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            Échéance : <strong className="text-slate-700">{task.datePlanned}</strong>
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm font-medium text-slate-800">
                          {task.taskLabel}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {task.phaseTitle}
                        </p>
                      </div>

                      {/* Quick Actions */}
                      <div className="flex items-center gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
                        <button
                          onClick={() => handleValidateOverdueTask(task.phaseId, task.taskId)}
                          title="Valider l'action directement"
                          className="px-3 py-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition shadow-2xs flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Valider</span>
                        </button>

                        <button
                          onClick={() => handleQuickReschedule(task.phaseId, task.taskId, 7)}
                          title="Reprogrammer à +7 jours"
                          className="px-2.5 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition flex items-center gap-1 cursor-pointer"
                        >
                          <CalendarDays className="w-3.5 h-3.5 text-slate-500" />
                          <span>+7j</span>
                        </button>

                        <button
                          onClick={() => onNavigateToTab('roadmap', task.phaseNumber)}
                          className="px-3 py-1.5 text-xs font-semibold bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg transition flex items-center gap-1 cursor-pointer"
                        >
                          <span>Accéder</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Recharts Analytics Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-indigo-600" />
              <span>Analyse graphique de la progression</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Taux de réalisation par phase (%) et courbe de trajectoire d'intégration cumulée
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start sm:self-auto border border-slate-200/60">
            <button
              onClick={() => setChartViewMode('combined')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition cursor-pointer ${
                chartViewMode === 'combined'
                  ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Vue combinée
            </button>
            <button
              onClick={() => setChartViewMode('phase')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition cursor-pointer ${
                chartViewMode === 'phase'
                  ? 'bg-white text-blue-700 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Par phase
            </button>
            <button
              onClick={() => setChartViewMode('cumulative')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition cursor-pointer ${
                chartViewMode === 'cumulative'
                  ? 'bg-white text-emerald-700 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Trajectoire
            </button>
          </div>
        </div>

        {/* Chart Container */}
        <div className="w-full h-72 sm:h-80 pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 10 }}
            >
              <defs>
                <linearGradient id="phaseBarGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#1d4ed8" stopOpacity={0.7} />
                </linearGradient>
                <linearGradient id="phaseBarCompletedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#047857" stopOpacity={0.8} />
                </linearGradient>
                <linearGradient id="cumulAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="shortName"
                tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                axisLine={{ stroke: '#e2e8f0' }}
                tickLine={false}
              />
              <YAxis
                domain={[0, 100]}
                unit="%"
                tick={{ fill: '#64748b', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-900 text-white p-3.5 rounded-xl shadow-xl border border-slate-700 text-xs space-y-2 min-w-[220px]">
                        <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
                          <span className="font-extrabold text-blue-300 text-sm">Phase {data.phaseNumber}</span>
                          <span className="text-[10px] font-semibold bg-blue-900/60 text-blue-200 px-2 py-0.5 rounded-full border border-blue-700">
                            {data.completionPct}% Validé
                          </span>
                        </div>
                        <p className="font-medium text-slate-200 text-xs">{data.cleanTitle}</p>
                        <div className="space-y-1 pt-1 border-t border-slate-800 text-[11px]">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">Complétion Phase :</span>
                            <span className="font-bold text-blue-400">{data.completionPct}%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">Progression Cumulée :</span>
                            <span className="font-bold text-indigo-300">{data.cumulativePct}%</span>
                          </div>
                          <div className="flex items-center justify-between text-slate-300 pt-1.5 border-t border-slate-800/80">
                            <span className="text-emerald-400">✓ Validées: {data.validated}/{data.total}</span>
                            <span className="text-amber-400">⏳ En cours: {data.inProgress}</span>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend
                verticalAlign="top"
                align="right"
                wrapperStyle={{ paddingBottom: '10px', fontSize: '12px' }}
              />

              {(chartViewMode === 'combined' || chartViewMode === 'cumulative') && (
                <Area
                  type="monotone"
                  dataKey="cumulativePct"
                  name="Trajectoire cumulée (%)"
                  fill="url(#cumulAreaGrad)"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  activeDot={{ r: 6, fill: '#4f46e5', stroke: '#ffffff', strokeWidth: 2 }}
                />
              )}

              {(chartViewMode === 'combined' || chartViewMode === 'phase') && (
                <Bar
                  dataKey="completionPct"
                  name="Avancement Phase (%)"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={40}
                  onClick={(entry) => {
                    if (entry && entry.phaseNumber) {
                      onNavigateToTab('roadmap', entry.phaseNumber);
                    }
                  }}
                  className="cursor-pointer"
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.completionPct === 100 ? 'url(#phaseBarCompletedGrad)' : 'url(#phaseBarGrad)'}
                    />
                  ))}
                </Bar>
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Chart Sub-legend / Quick Insights */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-blue-600 inline-block" />
              <span>Phase en cours (&lt;100%)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" />
              <span>Phase 100% validée</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-0.5 bg-indigo-600 inline-block" />
              <span>Trajectoire globale</span>
            </div>
          </div>
          <p className="text-slate-500 font-medium">
            Cliquez sur les barres du graphique pour accéder directement à la phase.
          </p>
        </div>
      </div>

      {/* Phase Progression Breakdown */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-blue-600" />
              <span>Progression par phase du guide</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Feuille de route récapitulative des 8 phases d'intégration</p>
          </div>
          <button
            onClick={() => onNavigateToTab('roadmap')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 hover:underline cursor-pointer"
          >
            <span>Voir le détail</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {profile.phases.map((phase) => {
            const phaseTasksCount = phase.tasks.length;
            const phaseDoneCount = phase.tasks.filter(t => t.status === 'validated').length;
            const phasePct = Math.round((phaseDoneCount / (phaseTasksCount || 1)) * 100);

            return (
              <div
                key={phase.id}
                onClick={() => onNavigateToTab('roadmap', phase.number)}
                className="p-4 rounded-xl border border-slate-100 bg-slate-50/70 hover:bg-white hover:border-blue-200 hover:shadow-md transition cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[11px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
                      Phase {phase.number}
                    </span>
                    <h4 className="font-semibold text-slate-800 text-xs sm:text-sm mt-1.5 group-hover:text-blue-600 transition">
                      {phase.title.replace(`Phase ${phase.number} - `, '')}
                    </h4>
                  </div>
                  <span className="text-xs font-bold text-slate-700 bg-white px-2 py-1 rounded-md border border-slate-200 shadow-2xs">
                    {phasePct}%
                  </span>
                </div>

                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden mb-2">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      phasePct === 100
                        ? 'bg-emerald-500'
                        : phasePct > 0
                        ? 'bg-blue-600'
                        : 'bg-slate-300'
                    }`}
                    style={{ width: `${phasePct}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>{phaseDoneCount} / {phaseTasksCount} actions validées</span>
                  {phase.evaluationNote && (
                    <span className="text-amber-700 font-semibold bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                      {phase.evaluationNote}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Soft Skills Overview Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              <span>Synthèse des compétences comportementales</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Auto-évaluation et appréciation sur 10 compétences clés</p>
          </div>
          <button
            onClick={() => onNavigateToTab('softskills')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 hover:underline cursor-pointer"
          >
            <span>Auto-évaluer</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800">
            <span className="text-xl font-bold block">{softSkillsCount.mastered}</span>
            <span className="text-xs font-semibold">Maîtrisé</span>
          </div>

          <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 text-blue-800">
            <span className="text-xl font-bold block">{softSkillsCount.acquired}</span>
            <span className="text-xs font-semibold">Acquis</span>
          </div>

          <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 text-amber-800">
            <span className="text-xl font-bold block">{softSkillsCount.in_progress}</span>
            <span className="text-xs font-semibold">En cours</span>
          </div>

          <div className="p-3 rounded-xl bg-rose-50 border border-rose-100 text-rose-800">
            <span className="text-xl font-bold block">{softSkillsCount.to_reinforce}</span>
            <span className="text-xs font-semibold">À renforcer</span>
          </div>
        </div>
      </div>
    </div>
  );
};
