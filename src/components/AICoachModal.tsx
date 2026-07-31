import React, { useState } from 'react';
import { InternProfile, KnowledgeDocument, FAQItem } from '../types';
import { DEFAULT_KNOWLEDGE_DOCUMENTS, DEFAULT_FAQ_ITEMS } from '../data/defaultKnowledge';
import { 
  Sparkles, 
  X, 
  Send, 
  Bot, 
  User, 
  Loader2, 
  Lightbulb, 
  FileText, 
  Upload, 
  Plus, 
  Search, 
  Trash2, 
  HelpCircle, 
  BookOpen, 
  MessageSquare, 
  Tag, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  FolderOpen,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

interface AICoachModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: InternProfile;
  onUpdateProfile?: (updatedProfile: InternProfile) => void;
}

export const AICoachModal: React.FC<AICoachModalProps> = ({
  isOpen,
  onClose,
  profile,
  onUpdateProfile,
}) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'docs' | 'faq'>('chat');

  // Combined Knowledge Docs & FAQ Items
  const userDocs = profile.knowledgeDocs || [];
  const allDocs = [...DEFAULT_KNOWLEDGE_DOCUMENTS, ...userDocs];

  const userFaqs = profile.customFaqItems || [];
  const allFaqs = [...DEFAULT_FAQ_ITEMS, ...userFaqs];

  // Chat State
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; time?: string }>>([
    {
      sender: 'ai',
      text: `Bonjour ! Je suis le Coach RH d'Intégration du cabinet **GRH Conseil**.
Je connais l'ensemble du règlement intérieur, la charte graphique, les outils et les ${allDocs.length} documents de travail de l'entreprise.

Comment puis-je vous aider aujourd'hui ?`,
      time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    },
  ]);
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Docs State
  const [docSearch, setDocSearch] = useState('');
  const [docCategory, setDocCategory] = useState<string>('all');
  const [isAddDocOpen, setIsAddDocOpen] = useState(false);
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocCategory, setNewDocCategory] = useState<KnowledgeDocument['category']>('procedure');
  const [newDocContent, setNewDocContent] = useState('');
  const [newDocFileName, setNewDocFileName] = useState('');
  const [newDocFileSize, setNewDocFileSize] = useState('');

  // FAQ State
  const [faqSearch, setFaqSearch] = useState('');
  const [faqCategory, setFaqCategory] = useState<string>('all');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);
  const [isAddFaqOpen, setIsAddFaqOpen] = useState(false);
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');
  const [newFaqCategory, setNewFaqCategory] = useState<FAQItem['category']>('accueil');
  const [newFaqKeywords, setNewFaqKeywords] = useState('');

  if (!isOpen) return null;

  // Handle Send Chat
  const handleSend = async (customText?: string) => {
    const textToSend = customText || prompt;
    if (!textToSend.trim() || isLoading) return;

    const userMsg = textToSend.trim();
    const nowTime = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    
    setMessages((prev) => [...prev, { sender: 'user', text: userMsg, time: nowTime }]);
    if (!customText) setPrompt('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMsg,
          context: {
            internName: profile.info.nomPrenoms,
            tutor: profile.info.tuteur,
            periode: profile.info.periodeStage,
            dateArrivee: profile.info.dateArriveeEffective
          },
          knowledgeDocs: allDocs,
          customFaqs: allFaqs
        }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: data.reply || 'Désolé, une erreur est survenue lors de la génération du conseil.',
          time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        },
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'Impossible de contacter le service de conseil. Veuillez vérifier votre connexion.',
          time: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Upload / File Reader Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setNewDocFileName(file.name);
    const sizeInKB = Math.round(file.size / 1024);
    setNewDocFileSize(`${sizeInKB} KB`);
    if (!newDocTitle) {
      setNewDocTitle(file.name.replace(/\.[^/.]+$/, ''));
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setNewDocContent(content);
      }
    };
    reader.readAsText(file);
  };

  // Add Document
  const handleSaveDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocTitle.trim() || !newDocContent.trim()) return;

    const newDoc: KnowledgeDocument = {
      id: `doc-user-${Date.now()}`,
      title: newDocTitle.trim(),
      category: newDocCategory,
      content: newDocContent.trim(),
      fileName: newDocFileName || `${newDocTitle.trim().toLowerCase().replace(/\s+/g, '_')}.txt`,
      fileSize: newDocFileSize || 'Fichier texte',
      uploadedAt: new Date().toISOString().split('T')[0]
    };

    const updatedDocs = [...(profile.knowledgeDocs || []), newDoc];
    if (onUpdateProfile) {
      onUpdateProfile({
        ...profile,
        knowledgeDocs: updatedDocs,
        updatedAt: new Date().toISOString()
      });
    }

    // Reset Form
    setNewDocTitle('');
    setNewDocContent('');
    setNewDocFileName('');
    setNewDocFileSize('');
    setIsAddDocOpen(false);
  };

  // Delete Custom Document
  const handleDeleteDocument = (docId: string) => {
    const updatedDocs = (profile.knowledgeDocs || []).filter(d => d.id !== docId);
    if (onUpdateProfile) {
      onUpdateProfile({
        ...profile,
        knowledgeDocs: updatedDocs,
        updatedAt: new Date().toISOString()
      });
    }
  };

  // Add FAQ Item
  const handleSaveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQuestion.trim() || !newFaqAnswer.trim()) return;

    const newFaq: FAQItem = {
      id: `faq-user-${Date.now()}`,
      category: newFaqCategory,
      question: newFaqQuestion.trim(),
      answer: newFaqAnswer.trim(),
      keywords: newFaqKeywords.split(',').map(k => k.trim()).filter(Boolean),
      addedBy: 'Tuteur / Cabinet',
      updatedAt: new Date().toISOString().split('T')[0]
    };

    const updatedFaqs = [...(profile.customFaqItems || []), newFaq];
    if (onUpdateProfile) {
      onUpdateProfile({
        ...profile,
        customFaqItems: updatedFaqs,
        updatedAt: new Date().toISOString()
      });
    }

    // Reset
    setNewFaqQuestion('');
    setNewFaqAnswer('');
    setNewFaqKeywords('');
    setIsAddFaqOpen(false);
  };

  // Delete Custom FAQ
  const handleDeleteFaq = (faqId: string) => {
    const updatedFaqs = (profile.customFaqItems || []).filter(f => f.id !== faqId);
    if (onUpdateProfile) {
      onUpdateProfile({
        ...profile,
        customFaqItems: updatedFaqs,
        updatedAt: new Date().toISOString()
      });
    }
  };

  // Filtered Docs
  const filteredDocs = allDocs.filter(d => {
    const matchesCat = docCategory === 'all' || d.category === docCategory;
    const matchesSearch = d.title.toLowerCase().includes(docSearch.toLowerCase()) ||
                          d.content.toLowerCase().includes(docSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Filtered FAQs
  const filteredFaqs = allFaqs.filter(f => {
    const matchesCat = faqCategory === 'all' || f.category === faqCategory;
    const matchesSearch = f.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
                          f.answer.toLowerCase().includes(faqSearch.toLowerCase()) ||
                          (f.keywords && f.keywords.some(k => k.toLowerCase().includes(faqSearch.toLowerCase())));
    return matchesCat && matchesSearch;
  });

  const categoryLabels: Record<string, string> = {
    all: 'Toutes',
    procedure: 'Procédure',
    charte: 'Charte & Normes',
    reglement: 'Règlement Intérieur',
    outils: 'Outils & SI',
    faq: 'FAQ RH',
    accueil: 'Accueil & Intégration',
    rituels: 'Rituels d\'équipe',
    evaluations: 'Évaluations',
    autre: 'Autres'
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-3xl w-full flex flex-col h-[680px] overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-300 border border-purple-400/30">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base">Coach IA RH - GRH Conseil</h3>
                <span className="text-[10px] font-bold bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full border border-amber-400/30">
                  {allDocs.length} Docs & {allFaqs.length} FAQs
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Alimenté par la base documentaire & le règlement officiel du cabinet
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-900 px-4 flex items-center gap-2 border-b border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-4 py-3 flex items-center gap-2 border-b-2 transition cursor-pointer ${
              activeTab === 'chat'
                ? 'border-indigo-400 text-white font-bold bg-slate-800/50'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4 text-indigo-400" />
            <span>Discussion Coach IA</span>
          </button>

          <button
            onClick={() => setActiveTab('docs')}
            className={`px-4 py-3 flex items-center gap-2 border-b-2 transition cursor-pointer ${
              activeTab === 'docs'
                ? 'border-indigo-400 text-white font-bold bg-slate-800/50'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FolderOpen className="w-4 h-4 text-blue-400" />
            <span>Documents du Cabinet ({allDocs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('faq')}
            className={`px-4 py-3 flex items-center gap-2 border-b-2 transition cursor-pointer ${
              activeTab === 'faq'
                ? 'border-indigo-400 text-white font-bold bg-slate-800/50'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            <span>Faq RH Cabinet ({allFaqs.length})</span>
          </button>
        </div>

        {/* TAB 1: CHAT */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col min-h-0 bg-slate-50/50">
            {/* Quick Sample Questions */}
            <div className="p-2.5 bg-white border-b border-slate-200 flex items-center gap-2 overflow-x-auto text-xs no-scrollbar">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span className="text-[11px] text-slate-500 font-semibold shrink-0">Questions rapides:</span>
              {[
                'Quels sont les horaires et la charte de présence ?',
                'Où trouver les modèles Word/PowerPoint du cabinet ?',
                'Procédure de validation des étapes du livret ?',
                'Quelles sont les règles sur les notes de frais ?'
              ].map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 text-[11px] font-medium rounded-full border border-slate-200 shrink-0 transition cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Chat History */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex items-start gap-2.5 ${
                    m.sender === 'user' ? 'flex-row-reverse' : ''
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-white text-xs shadow-2xs ${
                      m.sender === 'user' ? 'bg-blue-600' : 'bg-indigo-800'
                    }`}
                  >
                    {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  <div className="max-w-[85%] space-y-1">
                    <div
                      className={`p-3.5 rounded-2xl leading-relaxed whitespace-pre-line shadow-2xs ${
                        m.sender === 'user'
                          ? 'bg-blue-600 text-white rounded-tr-none font-medium'
                          : 'bg-white text-slate-900 border border-slate-200 rounded-tl-none'
                      }`}
                    >
                      {m.text}
                    </div>
                    {m.time && (
                      <p className={`text-[10px] text-slate-400 ${m.sender === 'user' ? 'text-right' : ''}`}>
                        {m.time}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-2 text-xs text-indigo-700 bg-indigo-50 p-3 rounded-xl border border-indigo-100 w-fit">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Analyse des documents de travail et génération de la réponse...</span>
                </div>
              )}
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-white border-t border-slate-200 flex items-center gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Posez une question au Coach RH (ex: horaires, tenue, notes de frais, modèles...)"
                className="flex-1 px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white focus:outline-none"
              />
              <button
                onClick={() => handleSend()}
                disabled={!prompt.trim() || isLoading}
                className="p-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl shadow transition cursor-pointer flex items-center gap-1 font-semibold text-xs"
              >
                <span>Envoyer</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: DOCUMENTS & KNOWLEDGE BASE */}
        {activeTab === 'docs' && (
          <div className="flex-1 flex flex-col p-4 overflow-y-auto space-y-4 bg-slate-50/50">
            {/* Top Bar Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Rechercher dans les documents de travail..."
                  value={docSearch}
                  onChange={(e) => setDocSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value)}
                  className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none text-slate-700"
                >
                  <option value="all">Toutes catégories</option>
                  <option value="procedure">Procédure</option>
                  <option value="charte">Charte & Normes</option>
                  <option value="reglement">Règlement Intérieur</option>
                  <option value="outils">Outils & SI</option>
                  <option value="autre">Autres</option>
                </select>

                <button
                  onClick={() => setIsAddDocOpen(!isAddDocOpen)}
                  className="px-3 py-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition shadow-2xs flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Importer un Document</span>
                </button>
              </div>
            </div>

            {/* Add Document Form / Panel */}
            {isAddDocOpen && (
              <form onSubmit={handleSaveDocument} className="bg-white p-4 rounded-xl border border-indigo-200 shadow-md space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h4 className="font-bold text-xs text-indigo-950 flex items-center gap-2">
                    <Upload className="w-4 h-4 text-indigo-600" />
                    <span>Ajouter un Document ou Note de Procédure au Coach RH</span>
                  </h4>
                  <button
                    type="button"
                    onClick={() => setIsAddDocOpen(false)}
                    className="text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Titre du Document *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="ex: Guide des Procédure RH 2026..."
                      value={newDocTitle}
                      onChange={(e) => setNewDocTitle(e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Catégorie
                    </label>
                    <select
                      value={newDocCategory}
                      onChange={(e) => setNewDocCategory(e.target.value as any)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-indigo-500"
                    >
                      <option value="procedure">Procédure</option>
                      <option value="charte">Charte & Normes</option>
                      <option value="reglement">Règlement Intérieur</option>
                      <option value="outils">Outils & SI</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                </div>

                {/* Drag & Drop File Upload */}
                <div className="border-2 border-dashed border-indigo-200 rounded-xl p-3 bg-indigo-50/40 text-center space-y-1">
                  <Upload className="w-6 h-6 text-indigo-500 mx-auto" />
                  <p className="text-xs text-slate-700 font-medium">
                    Sélectionnez un fichier texte (.txt, .md, .json) ou collez le contenu ci-dessous
                  </p>
                  <input
                    type="file"
                    accept=".txt,.md,.json,.doc,.docx"
                    onChange={handleFileUpload}
                    className="text-xs text-slate-500 file:mr-2 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-indigo-600 file:text-white cursor-pointer"
                  />
                  {newDocFileName && (
                    <p className="text-[11px] text-emerald-700 font-bold mt-1">
                      ✓ Fichier chargé : {newDocFileName} ({newDocFileSize})
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Contenu Référentiel du Document *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Collez ici les règles, procédures, consignes ou extraits de documents que le Coach IA doit prendre en compte..."
                    value={newDocContent}
                    onChange={(e) => setNewDocContent(e.target.value)}
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-indigo-500 font-mono"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsAddDocOpen(false)}
                    className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-2xs cursor-pointer"
                  >
                    Alimenter la Base Documentaire
                  </button>
                </div>
              </form>
            )}

            {/* List of Knowledge Docs */}
            <div className="space-y-3">
              {filteredDocs.length === 0 ? (
                <div className="bg-white p-8 rounded-xl border border-dashed border-slate-300 text-center space-y-2">
                  <FileText className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-xs text-slate-500">Aucun document ne correspond à vos critères.</p>
                </div>
              ) : (
                filteredDocs.map((doc) => {
                  const isCustom = doc.id.startsWith('doc-user-');
                  return (
                    <div
                      key={doc.id}
                      className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:shadow-sm transition space-y-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-100">
                              {categoryLabels[doc.category] || doc.category}
                            </span>
                            {doc.fileName && (
                              <span className="text-[10px] text-slate-500 font-mono bg-slate-100 px-1.5 py-0.5 rounded">
                                {doc.fileName} ({doc.fileSize})
                              </span>
                            )}
                            <span className="text-[10px] text-slate-400">
                              Mise à jour: {doc.uploadedAt}
                            </span>
                          </div>
                          <h4 className="font-bold text-slate-900 text-sm">{doc.title}</h4>
                        </div>

                        {isCustom && (
                          <button
                            onClick={() => handleDeleteDocument(doc.id)}
                            title="Supprimer ce document personnalisé"
                            className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>

                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-xs text-slate-700 whitespace-pre-line max-h-36 overflow-y-auto font-mono text-[11px] leading-relaxed">
                        {doc.content}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 3: FAQ RH CABINET */}
        {activeTab === 'faq' && (
          <div className="flex-1 flex flex-col p-4 overflow-y-auto space-y-4 bg-slate-50/50">
            {/* Top Bar & Category Filters */}
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Rechercher une question ou réponse dans la FAQ RH..."
                    value={faqSearch}
                    onChange={(e) => setFaqSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 rounded-lg border border-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <button
                  onClick={() => setIsAddFaqOpen(!isAddFaqOpen)}
                  className="px-3 py-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition shadow-2xs flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Enregistrer une Question FAQ</span>
                </button>
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
                {['all', 'accueil', 'reglement', 'outils', 'rituels', 'evaluations'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFaqCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer shrink-0 ${
                      faqCategory === cat
                        ? 'bg-emerald-700 text-white font-bold shadow-2xs'
                        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    {categoryLabels[cat] || cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Add FAQ Form */}
            {isAddFaqOpen && (
              <form onSubmit={handleSaveFaq} className="bg-white p-4 rounded-xl border border-emerald-200 shadow-md space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h4 className="font-bold text-xs text-emerald-950 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-emerald-600" />
                    <span>Nouvelle Entrée FAQ RH pour l'Intégration</span>
                  </h4>
                  <button
                    type="button"
                    onClick={() => setIsAddFaqOpen(false)}
                    className="text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Catégorie FAQ
                    </label>
                    <select
                      value={newFaqCategory}
                      onChange={(e) => setNewFaqCategory(e.target.value as any)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500"
                    >
                      <option value="accueil">Accueil & Intégration</option>
                      <option value="reglement">Règlement & Congés</option>
                      <option value="outils">Outils & IT</option>
                      <option value="rituels">Rituels d'équipe</option>
                      <option value="evaluations">Évaluations</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      Mots-clés (séparés par des virgules)
                    </label>
                    <input
                      type="text"
                      placeholder="ex: navigo, transport, remboursement..."
                      value={newFaqKeywords}
                      onChange={(e) => setNewFaqKeywords(e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Question Intitulée *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Comment faire une demande de congé spécial ?"
                    value={newFaqQuestion}
                    onChange={(e) => setNewFaqQuestion(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Réponse Explicative *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Détaillez la procédure officielle ou les règles à appliquer..."
                    value={newFaqAnswer}
                    onChange={(e) => setNewFaqAnswer(e.target.value)}
                    className="w-full p-2.5 text-xs border border-slate-300 rounded-lg focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsAddFaqOpen(false)}
                    className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-2xs cursor-pointer"
                  >
                    Ajouter à la FAQ RH
                  </button>
                </div>
              </form>
            )}

            {/* List of FAQ Items */}
            <div className="space-y-2.5">
              {filteredFaqs.length === 0 ? (
                <div className="bg-white p-8 rounded-xl border border-dashed border-slate-300 text-center space-y-2">
                  <HelpCircle className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-xs text-slate-500">Aucune question FAQ ne correspond à la recherche.</p>
                </div>
              ) : (
                filteredFaqs.map((faq) => {
                  const isExpanded = expandedFaqId === faq.id;
                  const isCustom = faq.id.startsWith('faq-user-');

                  return (
                    <div
                      key={faq.id}
                      className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs hover:border-slate-300 transition"
                    >
                      <div
                        onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                        className="p-3.5 flex items-center justify-between gap-3 cursor-pointer select-none hover:bg-slate-50/80"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <HelpCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                                {categoryLabels[faq.category] || faq.category}
                              </span>
                              {faq.keywords && faq.keywords.length > 0 && (
                                <span className="text-[10px] text-slate-400 font-mono">
                                  #{faq.keywords.join(' #')}
                                </span>
                              )}
                            </div>
                            <h4 className="font-bold text-slate-800 text-xs sm:text-sm mt-0.5 truncate">
                              {faq.question}
                            </h4>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {isCustom && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteFaq(faq.id);
                              }}
                              className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="p-3.5 bg-slate-50 border-t border-slate-100 space-y-3 text-xs">
                          <p className="text-slate-700 leading-relaxed whitespace-pre-line font-medium">
                            {faq.answer}
                          </p>

                          <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between gap-2">
                            <span className="text-[10px] text-slate-400">
                              Mis à jour: {faq.updatedAt}
                            </span>

                            <button
                              onClick={() => {
                                setActiveTab('chat');
                                handleSend(`Concernant la FAQ : ${faq.question}`);
                              }}
                              className="px-3 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition shadow-2xs flex items-center gap-1 cursor-pointer"
                            >
                              <span>Poser au Coach IA</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
