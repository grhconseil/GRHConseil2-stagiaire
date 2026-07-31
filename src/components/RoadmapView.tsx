import React, { useState } from 'react';
import { InternProfile, TaskStatus } from '../types';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Search, 
  Filter, 
  Calendar, 
  CheckSquare, 
  UserCheck, 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  Check, 
  MessageSquare
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RoadmapViewProps {
  profile: InternProfile;
  onUpdateProfile: (updated: InternProfile) => void;
  isTutorMode: boolean;
  selectedPhaseNumber?: number;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  profile,
  onUpdateProfile,
  isTutorMode,
  selectedPhaseNumber,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | TaskStatus>('all');
  const [expandedPhases, setExpandedPhases] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    profile.phases.forEach(p => {
      // Masquer le détail des actions de chaque phase par défaut (repliées)
      initial[p.id] = selectedPhaseNumber ? p.number === selectedPhaseNumber : false;
    });
    return initial;
  });

  const expandAllPhases = () => {
    const nextState: Record<string, boolean> = {};
    profile.phases.forEach(p => {
      nextState[p.id] = true;
    });
    setExpandedPhases(nextState);
  };

  const collapseAllPhases = () => {
    const nextState: Record<string, boolean> = {};
    profile.phases.forEach(p => {
      nextState[p.id] = false;
    });
    setExpandedPhases(nextState);
  };

  const [activeTaskNoteModal, setActiveTaskNoteModal] = useState<{
    phaseId: string;
    taskId: string;
    notes: string;
  } | null>(null);

  const togglePhase = (phaseId: string) => {
    setExpandedPhases(prev => ({ ...prev, [phaseId]: !prev[phaseId] }));
  };

  const handleUpdateTask = (
    phaseId: string,
    taskId: string,
    updates: Partial<{
      status: TaskStatus;
      datePlanned: string;
      dateDone: string;
      signatureTutor: boolean;
      tutorValidatorName: string;
      notes: string;
    }>
  ) => {
    const updatedPhases = profile.phases.map(p => {
      if (p.id !== phaseId) return p;
      return {
        ...p,
        tasks: p.tasks.map(t => {
          if (t.id !== taskId) return t;

          let newStatus = updates.status !== undefined ? updates.status : t.status;
          let newDateDone = updates.dateDone !== undefined ? updates.dateDone : t.dateDone;

          if (updates.status === 'validated' && !newDateDone) {
            newDateDone = new Date().toISOString().split('T')[0];
          }

          let newSignature = updates.signatureTutor !== undefined ? updates.signatureTutor : t.signatureTutor;
          let newValidator = updates.tutorValidatorName !== undefined ? updates.tutorValidatorName : t.tutorValidatorName;

          if (isTutorMode && updates.status === 'validated') {
            newSignature = true;
            newValidator = profile.info.tuteur || 'Tuteur GRH Conseil';
          }

          return {
            ...t,
            ...updates,
            status: newStatus,
            dateDone: newDateDone,
            signatureTutor: newSignature,
            tutorValidatorName: newValidator
          };
        })
      };
    });

    onUpdateProfile({
      ...profile,
      phases: updatedPhases,
      updatedAt: new Date().toISOString()
    });

    // Check if phase was just 100% completed to trigger confetti
    const updatedPhase = updatedPhases.find(p => p.id === phaseId);
    if (updatedPhase && updatedPhase.tasks.every(t => t.status === 'validated')) {
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
    }
  };

  const handleValidateEntirePhase = (phaseId: string) => {
    const updatedPhases = profile.phases.map(p => {
      if (p.id !== phaseId) return p;
      return {
        ...p,
        tasks: p.tasks.map(t => ({
          ...t,
          status: 'validated' as TaskStatus,
          dateDone: t.dateDone || new Date().toISOString().split('T')[0],
          signatureTutor: true,
          tutorValidatorName: profile.info.tuteur || 'Tuteur GRH Conseil'
        }))
      };
    });

    onUpdateProfile({
      ...profile,
      phases: updatedPhases,
      updatedAt: new Date().toISOString()
    });

    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
  };

  const getStatusBadge = (status: TaskStatus) => {
    switch (status) {
      case 'validated':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Validé
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-100 px-2.5 py-1 rounded-full border border-amber-200">
            <Clock className="w-3.5 h-3.5" />
            En cours
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
            <AlertCircle className="w-3.5 h-3.5 text-slate-400" />
            À faire
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar with Filters */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-blue-600" />
              <span>Feuille de route et suivi des actions (39 actions)</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Planifiez les dates et faites valider chaque étape par votre tuteur ou formateur.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher une action ou un outil..."
              className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Status Filters & Global View Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-1.5 flex-wrap">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-slate-600 mr-1">Filtrer par statut :</span>
            {(['all', 'pending', 'in_progress', 'validated'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-lg font-medium capitalize transition cursor-pointer ${
                  statusFilter === st
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st === 'all'
                  ? 'Tous'
                  : st === 'validated'
                  ? 'Validés'
                  : st === 'in_progress'
                  ? 'En cours'
                  : 'À faire'}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={expandAllPhases}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg border border-slate-300 transition cursor-pointer flex items-center gap-1"
            >
              <ChevronDown className="w-3.5 h-3.5 text-blue-600" />
              <span>Tout développer</span>
            </button>
            <button
              onClick={collapseAllPhases}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg border border-slate-300 transition cursor-pointer flex items-center gap-1"
            >
              <ChevronUp className="w-3.5 h-3.5 text-slate-600" />
              <span>Tout replier</span>
            </button>

            {isTutorMode && (
              <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-lg flex items-center gap-1.5 font-semibold">
                <UserCheck className="w-4 h-4 text-emerald-600" />
                <span>Mode tuteur actif</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Phases List */}
      <div className="space-y-4">
        {profile.phases.map((phase) => {
          const filteredTasks = phase.tasks.filter((t) => {
            const matchesSearch =
              t.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
              t.code.includes(searchTerm) ||
              (t.notes && t.notes.toLowerCase().includes(searchTerm.toLowerCase()));

            const matchesStatus =
              statusFilter === 'all' ? true : t.status === statusFilter;

            return matchesSearch && matchesStatus;
          });

          if (filteredTasks.length === 0 && (searchTerm || statusFilter !== 'all')) {
            return null;
          }

          const isExpanded = expandedPhases[phase.id] ?? false;
          const phaseDoneCount = phase.tasks.filter(t => t.status === 'validated').length;
          const phaseTotal = phase.tasks.length;
          const phasePct = Math.round((phaseDoneCount / (phaseTotal || 1)) * 100);

          return (
            <div
              key={phase.id}
              className={`rounded-2xl border shadow-sm overflow-hidden transition-all ${
                isExpanded ? 'bg-white border-blue-300 ring-1 ring-blue-100' : 'bg-white border-slate-300'
              }`}
            >
              {/* Phase Header Accordion - High Contrast */}
              <div
                onClick={() => togglePhase(phase.id)}
                className={`p-4 sm:p-5 transition flex items-start sm:items-center justify-between gap-4 cursor-pointer select-none border-b ${
                  isExpanded
                    ? 'bg-gradient-to-r from-blue-50/90 via-slate-50 to-indigo-50/60 border-blue-200'
                    : 'bg-slate-100/90 hover:bg-slate-200/80 border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl font-extrabold flex items-center justify-center text-sm shadow-sm border ${
                      phasePct === 100
                        ? 'bg-emerald-600 text-white border-emerald-700'
                        : 'bg-blue-700 text-white border-blue-800'
                    }`}
                  >
                    {phase.number}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                      <span>{phase.title}</span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-800 border border-slate-300">
                        {phaseDoneCount}/{phaseTotal} actions
                      </span>
                    </h3>
                    <p className="text-xs text-slate-600 font-medium mt-0.5">{phase.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <span className="text-xs font-bold text-slate-800">
                      {phasePct}% accompli
                    </span>
                    <div className="w-28 bg-slate-300 rounded-full h-2 mt-1 overflow-hidden border border-slate-300">
                      <div
                        className="bg-emerald-500 h-full transition-all duration-300"
                        style={{ width: `${phasePct}%` }}
                      />
                    </div>
                  </div>

                  {isTutorMode && phaseDoneCount < phaseTotal && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleValidateEntirePhase(phase.id);
                      }}
                      className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs transition cursor-pointer hidden md:inline-flex items-center gap-1 border border-emerald-700"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Tout valider</span>
                    </button>
                  )}

                  {/* Bouton d'action à haut contraste pour afficher/masquer */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePhase(phase.id);
                    }}
                    className={`px-3 py-1.5 rounded-xl font-extrabold text-xs transition-all flex items-center gap-1.5 shadow-xs border cursor-pointer ${
                      isExpanded
                        ? 'bg-slate-900 border-slate-900 text-white hover:bg-slate-800'
                        : 'bg-blue-600 border-blue-700 text-white hover:bg-blue-700'
                    }`}
                  >
                    <span>{isExpanded ? 'Masquer' : 'Voir les actions'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-white" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-white" />
                    )}
                  </button>
                </div>
              </div>

              {/* Tasks List Table / Cards */}
              {isExpanded && (
                <div className="divide-y divide-slate-100">
                  {filteredTasks.map((task) => (
                    <div
                      key={task.id}
                      className={`p-4 transition hover:bg-slate-50/80 ${
                        task.status === 'validated' ? 'bg-slate-50/40' : 'bg-white'
                      }`}
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        {/* Task Code & Label */}
                        <div className="flex items-start gap-3 flex-1">
                          <span className="font-bold text-slate-700 text-xs bg-slate-100 px-2 py-1 rounded-md border border-slate-200 shrink-0">
                            N° {task.code}
                          </span>
                          <div className="space-y-1">
                            <p className={`text-xs sm:text-sm font-medium ${
                              task.status === 'validated' ? 'text-slate-600 line-through' : 'text-slate-900'
                            }`}>
                              {task.label}
                            </p>

                            {/* Task Notes Preview */}
                            {task.notes && (
                              <p className="text-xs text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md flex items-center gap-1 font-medium">
                                <MessageSquare className="w-3 h-3 text-blue-500" />
                                <span>Note: {task.notes}</span>
                              </p>
                            )}

                            {/* Tutor Signature Banner */}
                            {task.signatureTutor && (
                              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                                <Check className="w-3 h-3 text-emerald-600" />
                                Signé par tuteur : {task.tutorValidatorName || 'GRH Conseil'}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Controls (Dates, Status Toggles, Tutor Sign) */}
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0 text-xs">
                          {/* Date Planned */}
                          <div className="flex items-center gap-1 text-slate-500 bg-slate-100 px-2 py-1 rounded-lg border border-slate-200">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <input
                              type="date"
                              value={task.datePlanned || ''}
                              onChange={(e) =>
                                handleUpdateTask(phase.id, task.id, { datePlanned: e.target.value })
                              }
                              className="bg-transparent border-none text-[11px] font-medium text-slate-800 focus:outline-none p-0 cursor-pointer"
                              title="Date prévue"
                            />
                          </div>

                          {/* Status Selector Dropdown or Buttons */}
                          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                            <button
                              onClick={() => handleUpdateTask(phase.id, task.id, { status: 'pending' })}
                              className={`px-2 py-1 rounded text-[11px] font-medium transition ${
                                task.status === 'pending'
                                  ? 'bg-white text-slate-900 shadow-2xs font-bold'
                                  : 'text-slate-500 hover:text-slate-900'
                              }`}
                            >
                              À faire
                            </button>
                            <button
                              onClick={() => handleUpdateTask(phase.id, task.id, { status: 'in_progress' })}
                              className={`px-2 py-1 rounded text-[11px] font-medium transition ${
                                task.status === 'in_progress'
                                  ? 'bg-amber-500 text-white shadow-2xs font-bold'
                                  : 'text-slate-500 hover:text-slate-900'
                              }`}
                            >
                              En cours
                            </button>
                            <button
                              onClick={() => handleUpdateTask(phase.id, task.id, { status: 'validated' })}
                              className={`px-2 py-1 rounded text-[11px] font-medium transition ${
                                task.status === 'validated'
                                  ? 'bg-emerald-600 text-white shadow-2xs font-bold'
                                  : 'text-slate-500 hover:text-slate-900'
                              }`}
                            >
                              Validé
                            </button>
                          </div>

                          {/* Add/Edit Note Button */}
                          <button
                            onClick={() =>
                              setActiveTaskNoteModal({
                                phaseId: phase.id,
                                taskId: task.id,
                                notes: task.notes || ''
                              })
                            }
                            className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg border border-slate-200 transition"
                            title="Ajouter une observation ou preuve"
                          >
                            <FileText className="w-4 h-4" />
                          </button>

                          {/* Tutor Sign-off Toggle (If Tutor Mode) */}
                          {isTutorMode && (
                            <button
                              onClick={() =>
                                handleUpdateTask(phase.id, task.id, {
                                  signatureTutor: !task.signatureTutor,
                                  tutorValidatorName: !task.signatureTutor ? (profile.info.tuteur || 'Tuteur') : '',
                                  status: !task.signatureTutor ? 'validated' : task.status
                                })
                              }
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition flex items-center gap-1 ${
                                task.signatureTutor
                                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                              }`}
                            >
                              <UserCheck className="w-3.5 h-3.5" />
                              <span>{task.signatureTutor ? 'Signé Tuteur' : 'Signer'}</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {phase.evaluationNote && (
                <div className="bg-amber-50/60 p-3 px-5 border-t border-amber-100 flex items-center justify-between text-xs text-amber-900 font-semibold">
                  <span>{phase.evaluationNote}</span>
                  <span className="text-[11px] font-normal text-amber-700">Point d'évaluation officiel</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Note / Proof Modal */}
      {activeTaskNoteModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-md w-full p-6 space-y-4">
            <h3 className="font-bold text-slate-900 text-base">Observation / Preuve de réalisation</h3>
            <p className="text-xs text-slate-500">
              Inscrivez des retours d'expériences, liens vers documents ou observations pour cette action.
            </p>

            <textarea
              value={activeTaskNoteModal.notes}
              onChange={(e) =>
                setActiveTaskNoteModal({ ...activeTaskNoteModal, notes: e.target.value })
              }
              rows={4}
              placeholder="Ex: Document Word mis en forme conforme à la charte GRH Conseil. Validé lors du Daily Scrum."
              className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setActiveTaskNoteModal(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
              >
                Annuler
              </button>
              <button
                onClick={() => {
                  handleUpdateTask(activeTaskNoteModal.phaseId, activeTaskNoteModal.taskId, {
                    notes: activeTaskNoteModal.notes
                  });
                  setActiveTaskNoteModal(null);
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow cursor-pointer"
              >
                Sauvegarder
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
