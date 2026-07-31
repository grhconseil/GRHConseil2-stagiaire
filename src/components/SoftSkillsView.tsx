import React from 'react';
import { InternProfile, SoftSkillLevel, SoftSkillEvaluation } from '../types';
import { Award, ShieldCheck, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface SoftSkillsViewProps {
  profile: InternProfile;
  onUpdateProfile: (updated: InternProfile) => void;
  isTutorMode: boolean;
}

const RATING_VALUES: Record<SoftSkillLevel, number> = {
  to_reinforce: 1,
  in_progress: 2,
  acquired: 3,
  mastered: 4,
};

const RATING_LABELS: Record<SoftSkillLevel, string> = {
  to_reinforce: 'À renforcer',
  in_progress: 'En cours',
  acquired: 'Acquis',
  mastered: 'Maîtrisé',
};

const RATING_COLORS: Record<SoftSkillLevel, string> = {
  to_reinforce: 'bg-rose-100 text-rose-800 border-rose-200',
  in_progress: 'bg-amber-100 text-amber-800 border-amber-200',
  acquired: 'bg-blue-100 text-blue-800 border-blue-200',
  mastered: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

export const SoftSkillsView: React.FC<SoftSkillsViewProps> = ({
  profile,
  onUpdateProfile,
  isTutorMode,
}) => {
  const handleUpdateRating = (skillId: string, rating: SoftSkillLevel) => {
    const updatedSkills = profile.softSkills.map((sk) =>
      sk.id === skillId ? { ...sk, rating } : sk
    );
    onUpdateProfile({
      ...profile,
      softSkills: updatedSkills,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleUpdateComments = (skillId: string, comments: string) => {
    const updatedSkills = profile.softSkills.map((sk) =>
      sk.id === skillId ? { ...sk, comments } : sk
    );
    onUpdateProfile({
      ...profile,
      softSkills: updatedSkills,
      updatedAt: new Date().toISOString(),
    });
  };

  // Prepare chart data
  const chartData = profile.softSkills.map((sk) => ({
    subject: sk.label.length > 22 ? sk.label.substring(0, 20) + '...' : sk.label,
    fullName: sk.label,
    value: RATING_VALUES[sk.rating],
    ratingText: RATING_LABELS[sk.rating],
  }));

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Évaluation des compétences comportementales
            </h2>
            <p className="text-xs text-slate-500">
              Le savoir-être est tout aussi important que le savoir-faire pour s'intégrer durablement au sein de l'équipe GRH Conseil.
            </p>
          </div>
        </div>
      </div>

      {/* Visual Chart Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600" />
            <span>Profil de maturité comportementale (radar)</span>
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 4]} tick={false} />
                <Radar
                  name="Maturité"
                  dataKey="value"
                  stroke="#4f46e5"
                  fill="#6366f1"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Répartition par niveau (barres)</span>
          </h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                <XAxis type="number" domain={[0, 4]} ticks={[1, 2, 3, 4]} />
                <YAxis dataKey="subject" type="category" width={110} tick={{ fontSize: 10, fill: '#334155' }} />
                <Tooltip
                  formatter={(value: any) => [
                    value === 4 ? 'Maîtrisé' : value === 3 ? 'Acquis' : value === 2 ? 'En cours' : 'À renforcer',
                    'Niveau'
                  ]}
                />
                <Bar dataKey="value" fill="#3b82f6" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Grid of 10 Competences */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-base">
            Grille d'auto-évaluation et suivi tuteur
          </h3>
          <span className="text-xs text-slate-500 font-medium">10 compétences officielles</span>
        </div>

        <div className="space-y-4">
          {profile.softSkills.map((skill, index) => (
            <div
              key={skill.id}
              className="p-4 rounded-xl border border-slate-100 bg-slate-50/60 hover:bg-slate-50 transition space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0">
                    {index + 1}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm">{skill.label}</h4>
                </div>

                {/* Rating Level Selector Radio Pills */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(['to_reinforce', 'in_progress', 'acquired', 'mastered'] as const).map((level) => (
                    <button
                      key={level}
                      onClick={() => handleUpdateRating(skill.id, level)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                        skill.rating === level
                          ? RATING_COLORS[level] + ' shadow-2xs font-bold scale-105'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {RATING_LABELS[level]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment / Observations Text */}
              <div className="pt-2 border-t border-slate-200/60 flex items-start gap-2">
                <MessageSquare className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                <input
                  type="text"
                  value={skill.comments || ''}
                  onChange={(e) => handleUpdateComments(skill.id, e.target.value)}
                  placeholder="Observations / Exemples concrets d'illustration..."
                  className="w-full text-xs bg-white px-3 py-1.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
