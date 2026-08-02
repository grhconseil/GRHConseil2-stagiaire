import React, { useState } from 'react';
import { 
  BookOpen, 
  HelpCircle, 
  CheckCircle2, 
  UserCheck, 
  Sparkles, 
  LayoutDashboard, 
  CheckSquare, 
  Award, 
  MessageSquareText, 
  FileDown, 
  Printer, 
  Clock, 
  AlertTriangle, 
  Search, 
  Lightbulb, 
  FileText,
  User,
  Zap,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface UserGuideViewProps {
  onNavigateTab: (tab: string) => void;
}

export const UserGuideView: React.FC<UserGuideViewProps> = ({ onNavigateTab }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const sections = [
    {
      id: 'philosophie',
      icon: '🎯',
      title: "1. Objectif et philosophie de l'application",
      badge: "Introduction",
      content: (
        <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
          <p>
            Bienvenue dans l'application d'intégration du cabinet <strong>GRH Conseil</strong>. 
            Cet outil a été conçu spécifiquement pour vous guider pas à pas dès votre premier jour de stage 
            jusqu'à sa finalisation administrative et professionnelle.
          </p>
          <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-blue-950 text-xs sm:text-sm">L'esprit de proactivité</p>
              <p className="text-xs text-blue-900 mt-1">
                L'application n'est pas un simple outil de contrôle, mais un guide interactif. 
                Elle vous permet de prendre l'initiative de vos apprentissages, de suivre votre progression en toute transparence 
                et de préparer activement vos entretiens avec votre tuteur.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'modes',
      icon: '👤',
      title: "2. Les deux modes de lecture : vue stagiaire et mode tuteur",
      badge: "Accès & Rôles",
      content: (
        <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
          <p>
            En haut à droite de l'écran, vous trouverez un commutateur de mode qui adapte l'interface selon l'utilisateur :
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
            <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-2xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-blue-600 text-white text-[11px] font-bold rounded-md">
                  Vue stagiaire
                </span>
                <span className="text-xs text-slate-500 font-medium">(Mode par défaut)</span>
              </div>
              <ul className="text-xs space-y-1.5 text-slate-600 list-disc pl-4">
                <li>consultation de votre feuille de route et de vos tâches ;</li>
                <li>saisie de vos observations et suivi de votre avancement ;</li>
                <li>saisie de vos bilans hebdomadaires d'entretien ;</li>
                <li>échange direct avec le coach par intelligence artificielle.</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 shadow-2xs">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 bg-emerald-600 text-white text-[11px] font-bold rounded-md flex items-center gap-1">
                  <UserCheck className="w-3 h-3" />
                  Mode tuteur
                </span>
                <span className="text-xs text-emerald-800 font-medium">(Encadrement)</span>
              </div>
              <ul className="text-xs space-y-1.5 text-emerald-900 list-disc pl-4">
                <li>validation formelle et signature des tâches réalisées ;</li>
                <li>évaluation des compétences comportementales (soft skills) ;</li>
                <li>ajout des remarques du tuteur lors des bilans hebdomadaires ;</li>
                <li>signature électronique de la validation finale du stage.</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'dashboard',
      icon: '📊',
      title: "3. Le tableau de bord principal",
      badge: "Vue d'ensemble",
      content: (
        <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
          <p>
            Le <strong>Tableau de bord</strong> constitue votre point d'ancrage quotidien. Il rassemble toutes les données clés de votre stage :
          </p>
          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold shrink-0">▪</span>
              <span><strong>Informations administratives :</strong> fiche résumant votre nom, votre poste (<em>Assistant RH stagiaire</em>), les coordonnées du tuteur, la date d'arrivée et la période de stage. Vous pouvez modifier ces informations ou importer votre photo en cliquant sur l'icône de modification.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold shrink-0">▪</span>
              <span><strong>Alerte de fin de stage (rappel à moins de 15 jours) :</strong> un bandeau d'avertissement orange/ambre s'affiche automatiquement dès qu'il reste 15 jours ou moins avant la fin de votre stage pour vous inciter à finaliser le bilan et l'entretien de clôture.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold shrink-0">▪</span>
              <span><strong>Jauges de progression :</strong> suivi visuel du pourcentage de réalisation globale des tâches ainsi que du taux de validation par le tuteur.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold shrink-0">▪</span>
              <span><strong>Sélecteur de profil :</strong> permet à l'équipe encadrante de gérer plusieurs stagiaires au sein du cabinet.</span>
            </li>
          </ul>
        </div>
      )
    },
    {
      id: 'roadmap',
      icon: '🗺️',
      title: "4. La feuille de route en huit phases",
      badge: "Parcours opérationnel",
      content: (
        <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
          <p>
            L'onglet <strong>Feuille de route (8 phases)</strong> découpe l'ensemble de votre mission en étapes claires et chronologiques :
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs my-2">
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900">Phase 1 :</span> Prise de contact & logistique
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900">Phase 2 :</span> Accueil & cadrage initial
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900">Phase 3 :</span> Immersion & observation
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900">Phase 4 :</span> Prise en main accompagnée
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900">Phase 5 :</span> Autonomie & mise en pratique
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900">Phase 6 :</span> Approfondissement & projet
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900">Phase 7 :</span> Bilan & compétences
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <span className="font-bold text-slate-900">Phase 8 :</span> Clôture & valorisation (ex : création de la page LinkedIn)
            </div>
          </div>
          <p className="text-xs text-slate-600">
            Chaque tâche possède un statut lumineux (en attente, en cours, validée). Vous pouvez y ajouter des notes personnelles pour garder une trace de vos réalisations.
          </p>
        </div>
      )
    },
    {
      id: 'softskills',
      icon: '🌟',
      title: "5. Les compétences comportementales (soft skills)",
      badge: "Savoir-être",
      content: (
        <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
          <p>
            Outre les compétences techniques, le cabinet accorde une importance primordiale au savoir-être professionnel. 
            L'onglet <strong>Compétences comportementales</strong> permet d'évaluer 8 aptitudes fondamentales :
          </p>
          <div className="p-3 rounded-xl bg-purple-50/70 border border-purple-100 text-xs text-purple-950">
            <p className="font-bold mb-1">Les 4 niveaux d'évaluation :</p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-1 rounded bg-rose-100 text-rose-800 font-semibold">À renforcer</span>
              <span className="px-2 py-1 rounded bg-amber-100 text-amber-800 font-semibold">En cours d'acquisition</span>
              <span className="px-2 py-1 rounded bg-blue-100 text-blue-800 font-semibold">Acquis</span>
              <span className="px-2 py-1 rounded bg-emerald-100 text-emerald-800 font-semibold">Maîtrisé</span>
            </div>
          </div>
          <p className="text-xs text-slate-600">
            Utilisez ce tableau lors de vos points avec votre tuteur pour mesurer votre progression comportementale au fil des semaines.
          </p>
        </div>
      )
    },
    {
      id: 'reviews',
      icon: '📝',
      title: "6. Les entretiens hebdomadaires et le bilan final",
      badge: "Suivi & Évaluation",
      content: (
        <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
          <p>
            L'onglet <strong>Entretiens & bilan</strong> est dédié au suivi régulier de votre expérience :
          </p>
          <ul className="space-y-2 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold shrink-0">▪</span>
              <span><strong>Fiches hebdomadaires :</strong> vous y renseignez chaque semaine vos réussites marquantes et vos points d'amélioration. Votre tuteur y ajoute ses observations avant la signature conjointe.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600 font-bold shrink-0">▪</span>
              <span><strong>Validation finale de stage :</strong> en fin de parcours, un bilan complet récapitule l'ensemble du stage avec décision d'approbation et signature officielle.</span>
            </li>
          </ul>
        </div>
      )
    },
    {
      id: 'coach',
      icon: '🤖',
      title: "7. Le coach par intelligence artificielle et l'espace de connaissances",
      badge: "Assistance 24/7",
      content: (
        <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
          <p>
            L'application intègre un module d'accompagnement virtuel propulsé par l'intelligence artificielle :
          </p>
          <div className="p-4 rounded-xl bg-gradient-to-r from-indigo-900 to-purple-900 text-white space-y-2 shadow-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
              <h4 className="font-bold text-sm">Le Coach IA d'intégration</h4>
            </div>
            <p className="text-xs text-indigo-100 leading-relaxed">
              Disponible à tout moment via le bouton en haut de page ou l'onglet dédié, le coach répond à vos interrogations sur la méthodologie RH, la rédaction de documents, l'organisation du travail ou la préparation de vos entretiens.
            </p>
          </div>
          <p className="text-xs text-slate-600">
            Vous y trouverez également une base de connaissances avec FAQ thématiques et fiches pratiques téléchargeables.
          </p>
        </div>
      )
    },
    {
      id: 'pdf',
      icon: '🖨️',
      title: "8. L'export au format PDF et le livret imprimable",
      badge: "Archivage & Impression",
      content: (
        <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
          <p>
            Pour conservez une trace papier ou transmettre votre bilan aux services RH ou à votre établissement d'enseignement :
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-xs mb-1">
                <FileDown className="w-4 h-4 text-blue-600" />
                Export PDF direct
              </div>
              <p className="text-xs text-slate-600">
                Cliquez sur le bouton <strong>Export PDF</strong> en haut de l'écran pour télécharger un document mis en page avec votre photo, l'avancement et les signatures.
              </p>
            </div>
            <div className="flex-1 p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 font-bold text-slate-900 text-xs mb-1">
                <Printer className="w-4 h-4 text-indigo-600" />
                Livret imprimable
              </div>
              <p className="text-xs text-slate-600">
                Consultez l'onglet <strong>Livret imprimable (PDF)</strong> pour prévisualiser la mise en page d'impression et lancer l'impression directement depuis votre navigateur.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'conseils',
      icon: '💡',
      title: "9. Recommandations pour réussir votre stage chez GRH Conseil",
      badge: "Bonnes pratiques",
      content: (
        <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
            <p className="font-bold text-emerald-950 text-xs sm:text-sm flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Les trois clés du succès :
            </p>
            <ol className="text-xs text-emerald-900 space-y-1.5 list-decimal pl-5">
              <li><strong>Régularité :</strong> mettez à jour votre feuille de route et vos notes chaque semaine.</li>
              <li><strong>Dialogue :</strong> utilisez les fiches d'entretien pour échanger ouvertement avec votre tuteur.</li>
              <li><strong>Curiosité :</strong> formulez vos questions au coach IA et explorez la base de connaissances.</li>
            </ol>
          </div>
        </div>
      )
    }
  ];

  const filteredSections = sections.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.badge.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden border border-slate-800">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-semibold backdrop-blur-md">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Guide d'utilisation officiel</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            📖 Mode d'emploi de l'application d'intégration
          </h1>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl">
            Ce mode d'emploi a été rédigé à votre attention pour vous aider à comprendre l'ergonomie, 
            les fonctionnalités et la philosophie de votre livret d'accueil digital au sein du cabinet <strong>GRH Conseil</strong>.
          </p>

          {/* Search bar */}
          <div className="pt-2 max-w-md">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher une section (ex : tuteur, PDF, soft skills)..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-800/90 text-white placeholder-slate-400 text-xs rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-inner"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Access Menu */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <Zap className="w-4 h-4 text-amber-500" />
          Sommaire & accès rapide
        </h3>
        <div className="flex flex-wrap gap-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setActiveSection(s.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all border ${
                activeSection === s.id
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              <span>{s.icon}</span>
              <span>{s.title.split('.')[1] || s.title}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Main Sections Accordion / Cards List */}
      <div className="space-y-4">
        {filteredSections.map((s) => (
          <div
            key={s.id}
            id={s.id}
            className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden scroll-mt-24 transition-all hover:border-slate-300"
          >
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl sm:text-3xl p-2.5 bg-slate-100/80 rounded-2xl shrink-0">
                    {s.icon}
                  </span>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-100">
                      {s.badge}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                      {s.title}
                    </h2>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100">
                {s.content}
              </div>
            </div>
          </div>
        ))}

        {filteredSections.length === 0 && (
          <div className="p-8 text-center bg-white rounded-2xl border border-slate-200">
            <HelpCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-xs text-slate-500 font-medium">Aucune section ne correspond à votre recherche.</p>
          </div>
        )}
      </div>

      {/* Navigation Shortcut Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
        <div>
          <h3 className="font-bold text-sm sm:text-base">Prêt(e) à commencer votre intégration ?</h3>
          <p className="text-xs text-blue-100 mt-0.5">
            Accédez directement à votre tableau de bord ou explorez votre feuille de route.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onNavigateTab('dashboard')}
            className="px-4 py-2 bg-white text-blue-900 hover:bg-blue-50 text-xs font-bold rounded-xl transition shadow-xs cursor-pointer"
          >
            Tableau de bord
          </button>
          <button
            onClick={() => onNavigateTab('roadmap')}
            className="px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-1"
          >
            <span>Feuille de route</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
