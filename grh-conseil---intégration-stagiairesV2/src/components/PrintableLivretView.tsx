import React from 'react';
import { InternProfile } from '../types';
import { Printer, Download, Check, FileDown } from 'lucide-react';
import { RHLogo } from './RHLogo';
import { generateInternProfilePDF } from '../utils/exportPdf';

interface PrintableLivretViewProps {
  profile: InternProfile;
}

export const PrintableLivretView: React.FC<PrintableLivretViewProps> = ({ profile }) => {
  const handlePrint = () => {
    window.print();
  };

  const handleExportPDF = () => {
    generateInternProfilePDF(profile);
  };

  return (
    <div className="space-y-6">
      {/* Print Trigger Top Control */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
        <div>
          <h2 className="font-bold text-slate-900 text-sm">
            Document officiel imprimable - Guide d'intégration GRH Conseil
          </h2>
          <p className="text-xs text-slate-500">
            Générez un fichier PDF structuré complet pour l'archivage RH ou imprimez le livret.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportPDF}
            className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-2xs transition cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>Télécharger l'archive PDF</span>
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs px-4 py-2 rounded-xl shadow-2xs transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimer</span>
          </button>
        </div>
      </div>

      {/* Printable Document Container */}
      <div className="bg-white p-8 sm:p-12 border border-slate-200 shadow-lg rounded-2xl print:shadow-none print:border-none print:p-0 max-w-4xl mx-auto text-slate-900 font-sans text-xs sm:text-sm">
        {/* GRH Conseil Document Title */}
        <div className="text-center space-y-3 pb-6 border-b-2 border-slate-900">
          <div className="flex items-center justify-center gap-2 text-indigo-900 font-black text-xl tracking-wider">
            <RHLogo className="w-8 h-8" />
            <span>GRH CONSEIL</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 uppercase tracking-tight max-w-2xl mx-auto">
            GUIDE D'INTÉGRATION AU CABINET : OPTIMISER SA RÉUSSITE PAR LA PROACTIVITÉ
          </h1>
        </div>

        {/* Welcome Intro */}
        <div className="py-6 space-y-3 text-slate-700 leading-relaxed text-xs sm:text-sm">
          <p>
            Bienvenue au sein de notre cabinet. Ce document constitue votre fil conducteur tout au long de votre parcours d'intégration. Conçu spécifiquement pour vous aider à prendre vos repères rapidement, il détaille les actions concrètes que vous devez mener à chaque étape de votre stage.
          </p>
          <p>
            L'autonomie et la prise d'initiative sont des valeurs clés au sein de nos équipes. Nous vous encourageons à utiliser ce guide non pas comme une simple liste de tâches passives, mais comme un levier pour devancer les attentes, poser des questions pertinentes et proposer des solutions. Votre capacité à anticiper et votre engagement seront les meilleurs garants de la réussite de cette expérience.
          </p>
        </div>

        {/* Administrative Table */}
        <div className="mb-8">
          <h2 className="font-bold text-xs uppercase tracking-wider bg-slate-900 text-white p-2 text-center">
            Informations administratives du stagiaire
          </h2>
          <table className="w-full border-collapse border border-slate-400 text-xs text-left">
            <tbody>
              <tr>
                <th className="border border-slate-400 p-2.5 bg-slate-100 w-1/3 font-bold">Nom et prénoms du stagiaire</th>
                <td className="border border-slate-400 p-2.5 font-semibold text-slate-900">{profile.info.nomPrenoms}</td>
              </tr>
              <tr>
                <th className="border border-slate-400 p-2.5 bg-slate-100 font-bold">Nom du/des tuteur(s) de stage</th>
                <td className="border border-slate-400 p-2.5">{profile.info.tuteur}</td>
              </tr>
              <tr>
                <th className="border border-slate-400 p-2.5 bg-slate-100 font-bold">Période de stage</th>
                <td className="border border-slate-400 p-2.5">{profile.info.periodeStage}</td>
              </tr>
              <tr>
                <th className="border border-slate-400 p-2.5 bg-slate-100 font-bold">Date d'arrivée effective</th>
                <td className="border border-slate-400 p-2.5">{profile.info.dateArriveeEffective}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Roadmap Table */}
        <div className="mb-8 space-y-2">
          <h2 className="font-bold text-sm uppercase tracking-wider text-slate-900 pb-1 border-b-2 border-slate-800">
            Feuille de route et suivi des actions
          </h2>
          <p className="text-xs text-slate-600 mb-4">
            Ce tableau récapitule l'ensemble des actions indispensables à votre intégration.
          </p>

          <table className="w-full border-collapse border border-slate-400 text-xs">
            <thead>
              <tr className="bg-slate-200 text-slate-900 font-bold">
                <th className="border border-slate-400 p-2 text-center w-12">N°</th>
                <th className="border border-slate-400 p-2 text-left">ACTION</th>
                <th className="border border-slate-400 p-2 text-center w-24">DATE</th>
                <th className="border border-slate-400 p-2 text-center w-32">SIGNATURE TUTEUR</th>
              </tr>
            </thead>
            <tbody>
              {profile.phases.map((phase) => (
                <React.Fragment key={phase.id}>
                  <tr className="bg-slate-100 font-bold">
                    <td colSpan={4} className="border border-slate-400 p-2 text-slate-900">
                      {phase.title}
                    </td>
                  </tr>
                  {phase.tasks.map((task) => (
                    <tr key={task.id} className="hover:bg-slate-50">
                      <td className="border border-slate-400 p-2 text-center font-bold text-slate-700">{task.code}</td>
                      <td className="border border-slate-400 p-2">{task.label}</td>
                      <td className="border border-slate-400 p-2 text-center">{task.dateDone || task.datePlanned || ''}</td>
                      <td className="border border-slate-400 p-2 text-center font-semibold text-emerald-800">
                        {task.signatureTutor ? '✓ Signé' : task.status === 'validated' ? 'Validé' : ''}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Soft Skills Page 6 Layout */}
        <div className="mb-8 space-y-3 page-break-before">
          <h2 className="font-bold text-sm uppercase tracking-wider text-slate-900 pb-1 border-b-2 border-slate-800">
            Évaluation des compétences comportementales
          </h2>
          <p className="text-xs text-slate-600">
            Le savoir-être est tout aussi important que le savoir-faire pour s'intégrer durablement au sein de notre équipe.
          </p>

          <table className="w-full border-collapse border border-slate-400 text-xs">
            <thead>
              <tr className="bg-slate-200 text-slate-900 font-bold">
                <th className="border border-slate-400 p-2 text-left">Compétence comportementale</th>
                <th className="border border-slate-400 p-2 text-center w-20">À renforcer</th>
                <th className="border border-slate-400 p-2 text-center w-20">En cours</th>
                <th className="border border-slate-400 p-2 text-center w-20">Acquis</th>
                <th className="border border-slate-400 p-2 text-center w-20">Maîtrisé</th>
              </tr>
            </thead>
            <tbody>
              {profile.softSkills.map((skill) => (
                <tr key={skill.id}>
                  <td className="border border-slate-400 p-2 font-medium">{skill.label}</td>
                  <td className="border border-slate-400 p-2 text-center">{skill.rating === 'to_reinforce' ? '■' : '☐'}</td>
                  <td className="border border-slate-400 p-2 text-center">{skill.rating === 'in_progress' ? '■' : '☐'}</td>
                  <td className="border border-slate-400 p-2 text-center">{skill.rating === 'acquired' ? '■' : '☐'}</td>
                  <td className="border border-slate-400 p-2 text-center">{skill.rating === 'mastered' ? '■' : '☐'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Observations & Progress Lines */}
        <div className="mb-8 space-y-2">
          <h2 className="font-bold text-sm uppercase tracking-wider text-slate-900 pb-1 border-b-2 border-slate-800">
            Observations libres et axes de progrès
          </h2>
          <p className="text-xs text-slate-600 mb-2">
            Cet espace est destiné à recueillir vos commentaires ainsi que les conseils d'évolution rédigés par votre tuteur de stage.
          </p>

          <div className="p-4 border border-slate-400 rounded-lg bg-slate-50 min-h-[120px] text-xs leading-relaxed space-y-2">
            {profile.weeklyReviews.map((rev) => (
              <div key={rev.id} className="pb-2 border-b border-slate-200 last:border-none">
                <p className="font-bold text-slate-900">Semaine {rev.weekNumber} ({rev.date}) :</p>
                <p className="text-slate-800">{rev.tutorObservations || rev.successes}</p>
              </div>
            ))}
            {profile.weeklyReviews.length === 0 && (
              <p className="text-slate-400 italic">Espace réservé aux remarques hebdomadaires...</p>
            )}
          </div>
        </div>

        {/* Validation finale */}
        <div className="pt-6 border-t-2 border-slate-900 space-y-6">
          <h2 className="font-bold text-sm uppercase tracking-wider text-slate-900">
            Validation finale du parcours d'intégration
          </h2>
          <p className="text-xs text-slate-700">
            La signature de ce document atteste que l'ensemble des notions théoriques et des outils pratiques présentés dans ce guide ont été abordés, compris et mis en application de manière satisfaisante.
          </p>

          <p className="text-xs font-semibold text-slate-900">
            Date de validation globale : {profile.finalValidation.validationDate || '____ / ____ / ________'}
          </p>

          <div className="grid grid-cols-2 gap-8 pt-6">
            <div className="border border-slate-400 p-4 rounded-lg h-32 flex flex-col justify-between">
              <span className="font-bold text-xs uppercase">Signature du tuteur de stage</span>
              <span className="text-xs font-semibold text-slate-800">{profile.finalValidation.tutorSignatureName || profile.info.tuteur}</span>
            </div>

            <div className="border border-slate-400 p-4 rounded-lg h-32 flex flex-col justify-between">
              <span className="font-bold text-xs uppercase">Signature du stagiaire</span>
              <span className="text-xs font-semibold text-slate-800">{profile.info.nomPrenoms}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
