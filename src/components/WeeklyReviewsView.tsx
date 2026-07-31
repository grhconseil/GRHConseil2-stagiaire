import React, { useState } from 'react';
import { InternProfile, WeeklyReview } from '../types';
import { 
  MessageSquareText, 
  Plus, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  UserCheck, 
  PenTool, 
  Trash2, 
  Award,
  Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface WeeklyReviewsViewProps {
  profile: InternProfile;
  onUpdateProfile: (updated: InternProfile) => void;
  isTutorMode: boolean;
}

export const WeeklyReviewsView: React.FC<WeeklyReviewsViewProps> = ({
  profile,
  onUpdateProfile,
  isTutorMode,
}) => {
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [newReview, setNewReview] = useState<Partial<WeeklyReview>>({
    weekNumber: (profile.weeklyReviews.length || 0) + 1,
    date: new Date().toISOString().split('T')[0],
    successes: '',
    improvementPoints: '',
    tutorObservations: '',
    internSigned: true,
    tutorSigned: isTutorMode,
  });

  const [isAddingNew, setIsAddingNew] = useState(false);

  // AI Feedback Generator Call
  const handleGenerateAIAssessment = async () => {
    setIsGeneratingAI(true);
    try {
      const allTasks = profile.phases.flatMap(p => p.tasks);
      const completedCount = allTasks.filter(t => t.status === 'validated').length;
      const totalCount = allTasks.length;

      const phaseScores = profile.phases.map(p => ({
        phaseNumber: p.number,
        title: p.title,
        completed: p.tasks.filter(t => t.status === 'validated').length,
        total: p.tasks.length,
      }));

      const res = await fetch('/api/ai/generate-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          internName: profile.info.nomPrenoms,
          softSkills: profile.softSkills,
          completedCount,
          totalCount,
          phaseScores,
        }),
      });

      const data = await res.json();
      if (data.feedback) {
        setNewReview(prev => ({
          ...prev,
          tutorObservations: data.feedback,
        }));
      }
    } catch (err) {
      console.error('Error generating AI feedback:', err);
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const handleAddReview = () => {
    if (!newReview.successes && !newReview.tutorObservations) return;

    const reviewToAdd: WeeklyReview = {
      id: `rev-${Date.now()}`,
      weekNumber: newReview.weekNumber || (profile.weeklyReviews.length + 1),
      date: newReview.date || new Date().toISOString().split('T')[0],
      successes: newReview.successes || '',
      improvementPoints: newReview.improvementPoints || '',
      tutorObservations: newReview.tutorObservations || '',
      internSigned: true,
      tutorSigned: isTutorMode || !!newReview.tutorSigned,
    };

    onUpdateProfile({
      ...profile,
      weeklyReviews: [reviewToAdd, ...profile.weeklyReviews],
      updatedAt: new Date().toISOString(),
    });

    setIsAddingNew(false);
    setNewReview({
      weekNumber: profile.weeklyReviews.length + 2,
      date: new Date().toISOString().split('T')[0],
      successes: '',
      improvementPoints: '',
      tutorObservations: '',
      internSigned: true,
      tutorSigned: isTutorMode,
    });
  };

  const handleDeleteReview = (id: string) => {
    const updated = profile.weeklyReviews.filter(r => r.id !== id);
    onUpdateProfile({ ...profile, weeklyReviews: updated, updatedAt: new Date().toISOString() });
  };

  const handleUpdateFinalValidation = (
    updates: Partial<InternProfile['finalValidation']>
  ) => {
    const newFinalValidation = {
      ...profile.finalValidation,
      ...updates,
    };

    onUpdateProfile({
      ...profile,
      finalValidation: newFinalValidation,
      updatedAt: new Date().toISOString(),
    });

    if (updates.isApproved) {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
              <MessageSquareText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Entretiens hebdomadaires & bilan d'intégration
              </h2>
              <p className="text-xs text-slate-500">
                Espace dédié à la consignation des échanges, récapitulatif des réussites et axes de progrès avec le tuteur.
              </p>
            </div>
          </div>

          {!isAddingNew && (
            <button
              onClick={() => setIsAddingNew(true)}
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-xl shadow transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Nouvel entretien hebdomadaire</span>
            </button>
          )}
        </div>
      </div>

      {/* New Review Form Modal/Card */}
      {isAddingNew && (
        <div className="bg-white rounded-2xl border-2 border-blue-500/30 p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>Saisie d'un nouvel entretien (semaine {newReview.weekNumber})</span>
            </h3>

            <button
              onClick={handleGenerateAIAssessment}
              disabled={isGeneratingAI}
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow transition cursor-pointer disabled:opacity-50"
            >
              {isGeneratingAI ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin text-white" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              )}
              <span>Générer bilan IA (tuteur)</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Numéro de semaine</label>
              <input
                type="number"
                min={1}
                max={52}
                value={newReview.weekNumber}
                onChange={(e) => setNewReview({ ...newReview, weekNumber: parseInt(e.target.value) || 1 })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Date de l'entretien</label>
              <input
                type="date"
                value={newReview.date}
                onChange={(e) => setNewReview({ ...newReview, date: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                Points forts & réussites de la semaine (rédigé par le stagiaire)
              </label>
              <textarea
                value={newReview.successes}
                onChange={(e) => setNewReview({ ...newReview, successes: e.target.value })}
                rows={3}
                placeholder="Ex: Prise en main efficace du tableau Trello, bonne gestion des appels visiteurs, ponctualité exemplaire..."
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                Axes d'amélioration & prochaines étapes (rédigé par le stagiaire)
              </label>
              <textarea
                value={newReview.improvementPoints}
                onChange={(e) => setNewReview({ ...newReview, improvementPoints: e.target.value })}
                rows={2}
                placeholder="Ex: Consolider les règles d'archivage des candidatures et la saisie des notes de frais..."
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-800 mb-1">
                Observations libres et conseils d'évolution du tuteur
              </label>
              <textarea
                value={newReview.tutorObservations}
                onChange={(e) => setNewReview({ ...newReview, tutorObservations: e.target.value })}
                rows={3}
                placeholder="Ex: Tuteur : Thomas fait preuve d'une excellente rigueur. Poursuivre dans cette dynamique positive..."
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none bg-slate-50"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <button
              onClick={() => setIsAddingNew(false)}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
            >
              Annuler
            </button>
            <button
              onClick={handleAddReview}
              className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow cursor-pointer"
            >
              Enregistrer l'entretien
            </button>
          </div>
        </div>
      )}

      {/* Existing Reviews List */}
      <div className="space-y-4">
        {profile.weeklyReviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 relative"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="bg-purple-100 text-purple-800 text-xs font-bold px-2.5 py-1 rounded-lg">
                  Semaine {rev.weekNumber}
                </span>
                <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {rev.date}
                </span>
              </div>

              <button
                onClick={() => handleDeleteReview(rev.id)}
                className="text-slate-400 hover:text-rose-600 transition p-1 rounded-lg"
                title="Supprimer la note"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <p className="font-bold text-slate-800">Points forts & réussites :</p>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                  {rev.successes || 'Aucun point saisi.'}
                </p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                <p className="font-bold text-slate-800">Axes d'amélioration :</p>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                  {rev.improvementPoints || 'Aucun point saisi.'}
                </p>
              </div>
            </div>

            {rev.tutorObservations && (
              <div className="p-4 bg-indigo-50/70 border border-indigo-100 rounded-xl text-xs space-y-1 text-indigo-950">
                <p className="font-bold flex items-center gap-1.5 text-indigo-900">
                  <UserCheck className="w-4 h-4 text-indigo-600" />
                  Observations & conseils du tuteur :
                </p>
                <p className="leading-relaxed whitespace-pre-line">{rev.tutorObservations}</p>
              </div>
            )}
          </div>
        ))}

        {profile.weeklyReviews.length === 0 && !isAddingNew && (
          <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 space-y-2">
            <MessageSquareText className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-semibold text-slate-700">Aucun entretien consigné pour le moment.</p>
            <p className="text-xs text-slate-500">Cliquez sur le bouton ci-dessus pour ajouter le premier bilan hebdomadaire.</p>
          </div>
        )}
      </div>

      {/* Validation Finale du Parcours d'Intégration */}
      <div className="bg-gradient-to-br from-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/20 text-amber-300 rounded-xl border border-amber-400/30">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg">
                Validation finale du parcours d'intégration GRH Conseil
              </h3>
              <p className="text-xs text-slate-300">
                La signature de ce document atteste que l'ensemble des notions théoriques et des outils pratiques ont été abordés et maîtrisés.
              </p>
            </div>
          </div>

          <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
            profile.finalValidation.isApproved
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
              : 'bg-amber-500/20 text-amber-300 border-amber-400/30'
          }`}>
            {profile.finalValidation.isApproved ? 'Parcours validé' : 'En cours'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-300 mb-1">Date de validation globale</label>
            <input
              type="date"
              value={profile.finalValidation.validationDate || ''}
              onChange={(e) => handleUpdateFinalValidation({ validationDate: e.target.value })}
              className="w-full px-3 py-2 bg-slate-800 text-white border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-300 mb-1">Signature Tuteur (Nom)</label>
            <input
              type="text"
              value={profile.finalValidation.tutorSignatureName || ''}
              onChange={(e) => handleUpdateFinalValidation({ tutorSignatureName: e.target.value })}
              placeholder="Ex: Marie LAURENT"
              className="w-full px-3 py-2 bg-slate-800 text-white border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-300 mb-1">Appréciation globale de fin d'intégration</label>
            <textarea
              value={profile.finalValidation.globalObservations || ''}
              onChange={(e) => handleUpdateFinalValidation({ globalObservations: e.target.value })}
              rows={3}
              placeholder="Ex: Le stagiaire a fait preuve d'une autonomie exemplaire tout au long des 8 phases d'intégration..."
              className="w-full p-3 bg-slate-800 text-white border border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={profile.finalValidation.isApproved}
              onChange={(e) => handleUpdateFinalValidation({ isApproved: e.target.checked })}
              className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700"
            />
            <span className="text-xs font-bold text-slate-200">
              Valider officiellement la réussite du parcours d'intégration
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};
