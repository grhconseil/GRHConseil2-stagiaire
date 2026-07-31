import React, { useState } from 'react';
import { InternProfile, KnowledgeDocument, FAQItem } from '../types';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  BookOpen, 
  HelpCircle, 
  Plus, 
  Trash2, 
  Upload, 
  CheckCircle2, 
  Search, 
  FileText, 
  Lightbulb, 
  RefreshCw,
  ExternalLink,
  Linkedin
} from 'lucide-react';

interface CoachIAFreeSpaceProps {
  profile: InternProfile;
  onUpdateProfile: (updated: InternProfile) => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const DEFAULT_FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: "Quels sont les horaires de travail et la politique de flexibilité du cabinet ?",
    answer: "Le cabinet GRH Conseil applique une durée légale de 35h/semaine (du lundi au vendredi, 9h-17h30 avec 1h30 de pause déjeuner). Le télétravail est possible jusqu'à 1 jour par semaine à partir du 2ème mois de stage, en accord avec votre tuteur.",
    category: "Horaires & organisation"
  },
  {
    id: 'faq-2',
    question: "Comment créer ma page LinkedIn professionnelle pour mon intégration (Tâche 8.11) ?",
    answer: "1. Indiquez votre poste exact (ex: Assistant RH stagiaire @ GRH Conseil).\n2. Ajoutez une photo pro et la bannière officielle GRH Conseil.\n3. Mentionnez vos missions d'intégration (Veille RH, Google Workspace, support client).\n4. Connectez-vous avec les membres de l'équipe et suivez la page entreprise GRH Conseil.",
    category: "Réseaux & image pro"
  },
  {
    id: 'faq-3',
    question: "Où puis-je trouver les fiches de procédures et modèles de documents ?",
    answer: "Tous les modèles officiels (compte-rendu, note de frais, charte graphique) sont stockés dans le dossier partagé Google Drive '01_MODELES_OFFICIELS_GRH' et consultables dans l'onglet Documents du Coach IA.",
    category: "Outils & drive"
  },
  {
    id: 'faq-4',
    question: "Comment sont validés les entretiens hebdomadaires et les fiches Soft Skills ?",
    answer: "Chaque vendredi en fin d'après-midi, remplissez le bilan de la semaine. Votre tuteur repassera en revue les réussites et axes de progrès, puis signera la fiche en Mode Tuteur.",
    category: "Suivi & évaluation"
  }
];

export const CoachIAFreeSpace: React.FC<CoachIAFreeSpaceProps> = ({
  profile,
  onUpdateProfile
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'docs' | 'faq'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: `Bonjour **${profile.info.nomPrenoms || 'Stagiaire'}** ! 👋\n\nJe suis votre **Coach IA Intégration** chez **GRH Conseil**.\n\nVous pouvez me poser n'importe quelle question sur vos tâches (ex: *créer votre page LinkedIn - Tâche 8.11*), les règles internes du cabinet, l'utilisation de la suite Google, ou me demander des conseils pour réussir vos entretiens hebdomadaires avec **${profile.info.tuteur || 'votre tuteur'}**.\n\nComment puis-je vous aider aujourd'hui ?`,
      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Document upload local form state
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] = useState('Procédure RH');
  const [docContent, setDocContent] = useState('');

  // FAQ addition local form state
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');
  const [newCategory, setNewCategory] = useState('Général');

  // Search filter in FAQ/Docs
  const [searchTerm, setSearchTerm] = useState('');

  const currentDocs = profile.knowledgeDocs || [];
  const currentFaqs = profile.customFaqItems || DEFAULT_FAQ_ITEMS;

  const handleSendMessage = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!queryText) setInputQuery('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          profile,
          knowledgeDocs: currentDocs,
          faqItems: currentFaqs
        })
      });

      if (!response.ok) {
        throw new Error('Erreur de réponse serveur AI');
      }

      const data = await response.json();
      const aiReply = data.reply || "Désolé, je n'ai pas pu générer de réponse pour le moment.";

      const assistantMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: aiReply,
        timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error('Erreur appel AI Coach:', err);
      // Fallback offline intelligent response
      let fallbackText = `En tant que **Coach IA Intégration**, voici quelques repères pour votre question :\n\n`;
      const lower = textToSend.toLowerCase();

      if (lower.includes('linkedin') || lower.includes('8.11') || lower.includes('réseau')) {
        fallbackText += `Pour réaliser la **tâche 8.11 (Créer sa page LinkedIn)** :\n1. Rendez-vous sur [LinkedIn](https://linkedin.com)\n2. Indiquez votre titre : *${profile.info.poste || 'Stagiaire RH'} chez GRH Conseil*\n3. Ajoutez votre diplôme (${profile.info.dernierDiplome || 'en cours'}) et votre établissement (${profile.info.etablissementDelivrance || 'votre école'})\n4. Renseignez l'URL dans votre fiche administrative sous votre profil !`;
      } else if (lower.includes('horaire') || lower.includes('retard') || lower.includes('présence')) {
        fallbackText += `Au cabinet GRH Conseil, la journée type débute à 9h00. N'hésitez pas à prévenir votre tuteur (${profile.info.tuteur}) par e-mail ou téléphone en cas d'imprévu.`;
      } else {
        fallbackText += `Je réponds à vos questions en m'appuyant sur les documents du cabinet et votre feuille de route d'intégration (Phase 1 à 8). Pour approfondir, vous pouvez aussi consulter l'onglet *Documents du Cabinet* ou poser des questions directement à **${profile.info.tuteur}**.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-fb-${Date.now()}`,
          sender: 'assistant',
          text: fallbackText,
          timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle.trim() || !docContent.trim()) return;

    const newDoc: KnowledgeDocument = {
      id: `doc-${Date.now()}`,
      title: docTitle.trim(),
      category: docCategory,
      content: docContent.trim(),
      uploadedAt: new Date().toLocaleDateString('fr-FR')
    };

    const updatedDocs = [newDoc, ...currentDocs];
    onUpdateProfile({ ...profile, knowledgeDocs: updatedDocs });

    setDocTitle('');
    setDocContent('');
  };

  const handleDeleteDocument = (docId: string) => {
    const updatedDocs = currentDocs.filter((d) => d.id !== docId);
    onUpdateProfile({ ...profile, knowledgeDocs: updatedDocs });
  };

  const handleAddFAQ = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim() || !newAnswer.trim()) return;

    const newItem: FAQItem = {
      id: `faq-${Date.now()}`,
      question: newQuestion.trim(),
      answer: newAnswer.trim(),
      category: newCategory
    };

    const updatedFaqs = [newItem, ...currentFaqs];
    onUpdateProfile({ ...profile, customFaqItems: updatedFaqs });

    setNewQuestion('');
    setNewAnswer('');
  };

  const handleDeleteFAQ = (faqId: string) => {
    const updatedFaqs = currentFaqs.filter((f) => f.id !== faqId);
    onUpdateProfile({ ...profile, customFaqItems: updatedFaqs });
  };

  const quickPrompts = [
    "Comment valider la tâche 8.11 (Créer sa page LinkedIn) ?",
    "Quelles sont les règles de présence et horaires du cabinet ?",
    "Comment préparer mon entretien de bilan hebdomadaire ?",
    "Procédure pour enregistrer les notes de frais de la semaine ?"
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white rounded-2xl p-6 shadow-xl border border-indigo-900/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 p-0.5 shadow-lg flex items-center justify-center shrink-0">
              <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
                <Bot className="w-7 h-7 text-indigo-400 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight">Espace libre - Coach IA intégration</h1>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  Interactif
                </span>
              </div>
              <p className="text-xs text-indigo-200 mt-1 max-w-2xl">
                Espace d'échange interactif et de consultation pour le stagiaire ({profile.info.nomPrenoms || 'Stagiaire'}) et son tuteur ({profile.info.tuteur || 'Tuteur'}). Posez vos questions, consultez la base de connaissances RH et alimentez le coach en documents.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/60 self-start md:self-auto">
            <button
              onClick={() => setActiveSubTab('chat')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeSubTab === 'chat'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Discussion libre</span>
            </button>

            <button
              onClick={() => setActiveSubTab('docs')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeSubTab === 'docs'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Documents ({currentDocs.length})</span>
            </button>

            <button
              onClick={() => setActiveSubTab('faq')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
                activeSubTab === 'faq'
                  ? 'bg-indigo-600 text-white shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>FAQ cabinet ({currentFaqs.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub-Tab 1: CHAT INTERACTIF */}
      {activeSubTab === 'chat' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Chat Stream */}
          <div className="lg:col-span-8 bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-[640px] overflow-hidden">
            {/* Chat Header */}
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-indigo-100 text-indigo-700 rounded-lg">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs font-bold text-slate-800">Fil de discussion avec le Coach IA</h2>
                  <p className="text-[10px] text-slate-500">Alimenté par l'IA et le corpus documentaire GRH Conseil</p>
                </div>
              </div>

              <button
                onClick={() =>
                  setMessages([
                    {
                      id: 'msg-reset',
                      sender: 'assistant',
                      text: `Conversation réinitialisée. Comment puis-je vous guider à présent ?`,
                      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
                    }
                  ])
                }
                title="Effacer et recommencer la discussion"
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 rounded-lg transition"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/40">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    msg.sender === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-gradient-to-tr from-indigo-600 to-purple-600 text-white shadow-xs'
                    }`}
                  >
                    {msg.sender === 'user' ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </div>

                  <div
                    className={`max-w-[82%] rounded-2xl p-4 text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-tr-xs shadow-xs'
                        : 'bg-white text-slate-800 border border-slate-200 shadow-xs rounded-tl-xs whitespace-pre-wrap'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4 mb-1 border-b border-slate-100/30 pb-1 text-[10px] opacity-75">
                      <span className="font-semibold">
                        {msg.sender === 'user' ? 'Vous (Stagiaire/Tuteur)' : 'Coach IA Intégration'}
                      </span>
                      <span>{msg.timestamp}</span>
                    </div>
                    <div>{msg.text}</div>
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shrink-0 animate-pulse">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl rounded-tl-xs text-xs text-slate-500 shadow-xs flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-500 animate-spin" />
                    <span>Le Coach IA analyse les documents et formule sa réponse...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Input Form */}
            <div className="p-3 bg-white border-t border-slate-200">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  placeholder="Posez votre question au Coach IA (ex: conseils pour la tâche 8.11 LinkedIn)..."
                  className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                />
                <button
                  type="submit"
                  disabled={!inputQuery.trim() || isLoading}
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-semibold rounded-xl text-xs shadow-md transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Envoyer</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right Sidebar: Quick Prompts & Profile Context */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Prompts Box */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">
              <h3 className="text-xs font-bold text-slate-800 flex items-center gap-2 mb-3">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span>Questions fréquentes suggérées</span>
              </h3>
              <div className="space-y-2">
                {quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(prompt)}
                    className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 hover:border-indigo-200 border border-slate-200 text-xs text-slate-700 hover:text-indigo-900 font-medium transition cursor-pointer flex items-center justify-between group"
                  >
                    <span>{prompt}</span>
                    <Sparkles className="w-3 h-3 text-slate-400 group-hover:text-indigo-600 shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>

            {/* Profile Context Brief */}
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100 space-y-3 text-xs">
              <h3 className="font-bold text-indigo-950 flex items-center gap-2">
                <User className="w-4 h-4 text-indigo-600" />
                <span>Contexte d'Intégration Stagiaire</span>
              </h3>
              <div className="space-y-1.5 text-slate-700">
                <p><strong>Stagiaire :</strong> {profile.info.nomPrenoms || 'Non renseigné'}</p>
                <p><strong>Tuteur :</strong> {profile.info.tuteur || 'Non assigné'}</p>
                <p><strong>Mission :</strong> {profile.info.poste || 'Stagiaire RH'}</p>
                <p><strong>Période :</strong> {profile.info.periodeStage || 'Non renseignée'}</p>
                {profile.info.profilLinkedin && (
                  <p className="flex items-center gap-1 text-blue-700">
                    <Linkedin className="w-3 h-3" />
                    <a href={profile.info.profilLinkedin} target="_blank" rel="noopener noreferrer" className="hover:underline truncate">
                      {profile.info.profilLinkedin}
                    </a>
                  </p>
                )}
              </div>
              <div className="pt-2 border-t border-indigo-200/60 text-[11px] text-indigo-800">
                💡 <em>Le Coach IA adapte ses réponses au profil et aux 8 phases du livret.</em>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sub-Tab 2: DOCUMENTS DU CABINET */}
      {activeSubTab === 'docs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Upload New Document Form */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-4">
            <h2 className="text-xs font-bold text-slate-800 flex items-center gap-2 pb-2 border-b border-slate-100">
              <Upload className="w-4 h-4 text-indigo-600" />
              <span>Alimenter le Coach (Ajouter un document)</span>
            </h2>

            <form onSubmit={handleAddDocument} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Titre du document</label>
                <input
                  type="text"
                  required
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="Ex: Charte des bonnes pratiques RH 2026"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Catégorie</label>
                <select
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value="Procédure RH">Procédure RH</option>
                  <option value="Guide Interne">Guide Interne</option>
                  <option value="Charte Graphique & Outils">Charte Graphique & Outils</option>
                  <option value="Modèles de Fichiers">Modèles de Fichiers</option>
                  <option value="Autre Document">Autre Document</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Contenu / Résumé du document</label>
                <textarea
                  required
                  rows={6}
                  value={docContent}
                  onChange={(e) => setDocContent(e.target.value)}
                  placeholder="Collez ici le texte ou les consignes clés du document afin d'alimenter le Coach IA..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter à la Base du Coach IA</span>
              </button>
            </form>
          </div>

          {/* List of Knowledge Documents */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h2 className="text-xs font-bold text-slate-800 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Base de Connaissances du Cabinet ({currentDocs.length})</span>
              </h2>

              <div className="relative w-48">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Rechercher..."
                  className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                />
              </div>
            </div>

            {currentDocs.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                <BookOpen className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-600">Aucun document personnalisé importé</p>
                <p className="text-[11px] text-slate-400 mt-1">
                  Ajoutez les règlements internes, chartes ou guides du cabinet pour enrichir les réponses du Coach IA.
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
                {currentDocs
                  .filter(
                    (d) =>
                      d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      d.content.toLowerCase().includes(searchTerm.toLowerCase())
                  )
                  .map((doc) => (
                    <div
                      key={doc.id}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-200 transition space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">{doc.title}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-indigo-100 text-indigo-800">
                            {doc.category}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDeleteDocument(doc.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-slate-600 line-clamp-3 text-[11px] leading-relaxed bg-white p-2.5 rounded-lg border border-slate-200/80">
                        {doc.content}
                      </p>
                      <div className="text-[10px] text-slate-400">Ajouté le {doc.uploadedAt}</div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sub-Tab 3: FAQ DU CABINET */}
      {activeSubTab === 'faq' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Add FAQ Form */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-4">
            <h2 className="text-xs font-bold text-slate-800 flex items-center gap-2 pb-2 border-b border-slate-100">
              <Plus className="w-4 h-4 text-emerald-600" />
              <span>Enrichir la FAQ (Nouvelle Question / Réponse)</span>
            </h2>

            <form onSubmit={handleAddFAQ} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Question récurrente</label>
                <input
                  type="text"
                  required
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder="Ex: Quelle est la procédure pour la demande de matériel ?"
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Catégorie</label>
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Ex: Matériel & IT, RH, Procédures..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Réponse explicative</label>
                <textarea
                  required
                  rows={5}
                  value={newAnswer}
                  onChange={(e) => setNewAnswer(e.target.value)}
                  placeholder="Rédigez la réponse officielle du cabinet..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Enregistrer dans la FAQ</span>
              </button>
            </form>
          </div>

          {/* List of FAQ Items */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-5 shadow-sm border border-slate-200 space-y-4">
            <h2 className="text-xs font-bold text-slate-800 flex items-center gap-2 pb-2 border-b border-slate-100">
              <HelpCircle className="w-4 h-4 text-indigo-600" />
              <span>Foire Aux Questions Réglementaire GRH Conseil ({currentFaqs.length})</span>
            </h2>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {currentFaqs.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-200 transition space-y-2 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span>{item.question}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-200 text-slate-700">
                        {item.category}
                      </span>
                      <button
                        onClick={() => handleDeleteFAQ(item.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-lg border border-slate-200 text-slate-700 leading-relaxed text-xs whitespace-pre-wrap">
                    {item.answer}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
