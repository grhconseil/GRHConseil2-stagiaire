import React, { useState } from 'react';
import { InternProfile } from '../types';
import { INITIAL_PHASES_TEMPLATE, INITIAL_SOFT_SKILLS_TEMPLATE } from '../data/defaultGuide';
import { UserPlus, X, Check, Camera, Upload, Link as LinkIcon, Trash2, User, Clock, Calendar } from 'lucide-react';
import { calculateEndDate } from '../utils/dateUtils';

interface NewInternModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProfile: (profile: InternProfile) => void;
}

export const NewInternModal: React.FC<NewInternModalProps> = ({
  isOpen,
  onClose,
  onCreateProfile,
}) => {
  const [nomPrenoms, setNomPrenoms] = useState('');
  const [tuteur, setTuteur] = useState('');
  const [periodeStage, setPeriodeStage] = useState('');
  const [dateArriveeEffective, setDateArriveeEffective] = useState(
    new Date().toISOString().split('T')[0]
  );
  const [dureeStage, setDureeStage] = useState('6 mois');
  const [poste, setPoste] = useState('Assistant RH stagiaire');
  const [email, setEmail] = useState('');
  const [geolocalisationDomicile, setGeolocalisationDomicile] = useState('');
  const [profilLinkedin, setProfilLinkedin] = useState('');
  const [dernierDiplome, setDernierDiplome] = useState('');
  const [etablissementDelivrance, setEtablissementDelivrance] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoInputMode, setPhotoInputMode] = useState<'file' | 'url'>('file');

  if (!isOpen) return null;

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("La taille du fichier image est supérieure à 5 Mo. Veuillez choisir une image plus légère.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        setPhotoUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const computedDateFin = calculateEndDate(dateArriveeEffective, dureeStage);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomPrenoms.trim()) return;

    const newProfile: InternProfile = {
      id: `intern-${Date.now()}`,
      info: {
        nomPrenoms: nomPrenoms.trim(),
        tuteur: tuteur.trim() || 'Non assigné',
        periodeStage: periodeStage.trim() || `${dateArriveeEffective} - ${computedDateFin} (${dureeStage})`,
        dateArriveeEffective: dateArriveeEffective || new Date().toISOString().split('T')[0],
        dureeStage: dureeStage,
        dateFinStage: computedDateFin,
        poste: poste.trim() || 'Assistant RH stagiaire',
        email: email.trim(),
        geolocalisationDomicile: geolocalisationDomicile.trim(),
        profilLinkedin: profilLinkedin.trim(),
        dernierDiplome: dernierDiplome.trim(),
        etablissementDelivrance: etablissementDelivrance.trim(),
        photoUrl: photoUrl.trim(),
      },
      phases: INITIAL_PHASES_TEMPLATE,
      softSkills: INITIAL_SOFT_SKILLS_TEMPLATE,
      weeklyReviews: [],
      finalValidation: {
        isApproved: false,
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onCreateProfile(newProfile);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-md w-full p-6 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
            <UserPlus className="w-5 h-5 text-blue-600" />
            <span>Nouveau parcours stagiaire GRH Conseil</span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Nom et prénoms du stagiaire <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={nomPrenoms}
              onChange={(e) => setNomPrenoms(e.target.value)}
              placeholder="Ex: Camille MARTIN"
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Nom du/des tuteur(s) de stage
            </label>
            <input
              type="text"
              value={tuteur}
              onChange={(e) => setTuteur(e.target.value)}
              placeholder="Ex: François MOREAU"
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Date d'arrivée effective
              </label>
              <input
                type="date"
                value={dateArriveeEffective}
                onChange={(e) => setDateArriveeEffective(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Durée du stage
              </label>
              <select
                value={dureeStage}
                onChange={(e) => setDureeStage(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white font-medium cursor-pointer"
              >
                <option value="2 mois">2 mois</option>
                <option value="3 mois">3 mois</option>
                <option value="4 mois">4 mois</option>
                <option value="5 mois">5 mois</option>
                <option value="6 mois">6 mois</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1 flex items-center justify-between">
                <span>Fin de stage</span>
                <span className="text-[9px] text-purple-700 font-bold bg-purple-50 px-1 py-0.5 rounded">Auto</span>
              </label>
              <input
                type="text"
                readOnly
                value={computedDateFin || 'Calcul en cours...'}
                className="w-full px-3 py-2 bg-purple-50/70 border border-purple-200 rounded-xl text-purple-950 font-bold text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Intitulé du poste</label>
              <input
                type="text"
                value={poste}
                onChange={(e) => setPoste(e.target.value)}
                placeholder="Assistant RH stagiaire"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Géolocalisation domicile</label>
              <input
                type="text"
                value={geolocalisationDomicile}
                onChange={(e) => setGeolocalisationDomicile(e.target.value)}
                placeholder="Ex: Paris 15e ou Abidjan"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Profil LinkedIn</label>
              <input
                type="url"
                value={profilLinkedin}
                onChange={(e) => setProfilLinkedin(e.target.value)}
                placeholder="https://linkedin.com/in/..."
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Dernier diplôme</label>
              <input
                type="text"
                value={dernierDiplome}
                onChange={(e) => setDernierDiplome(e.target.value)}
                placeholder="Ex: Master 2 RH"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Établissement de délivrance</label>
              <input
                type="text"
                value={etablissementDelivrance}
                onChange={(e) => setEtablissementDelivrance(e.target.value)}
                placeholder="Ex: Université Paris Dauphine"
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Photo de profil - Upload ou URL */}
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-blue-600" />
                <span>Photo du stagiaire (Optionnel)</span>
              </label>

              <div className="flex bg-slate-200/80 p-0.5 rounded-lg text-[10px] font-semibold">
                <button
                  type="button"
                  onClick={() => setPhotoInputMode('file')}
                  className={`px-2 py-0.5 rounded-md transition cursor-pointer ${
                    photoInputMode === 'file'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  Fichier
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoInputMode('url')}
                  className={`px-2 py-0.5 rounded-md transition cursor-pointer ${
                    photoInputMode === 'url'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600'
                  }`}
                >
                  URL
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl border border-slate-200 overflow-hidden bg-white shrink-0 flex items-center justify-center shadow-xs">
                {photoUrl ? (
                  <img src={photoUrl} alt="Aperçu" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-6 h-6 text-slate-300" />
                )}
              </div>

              <div className="flex-1">
                {photoInputMode === 'file' ? (
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg cursor-pointer shadow-xs transition">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Choisir une photo...</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileUpload}
                      className="hidden"
                    />
                  </label>
                ) : (
                  <input
                    type="url"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-xs text-slate-900 bg-white"
                    placeholder="https://..."
                  />
                )}

                {photoUrl && (
                  <button
                    type="button"
                    onClick={() => setPhotoUrl('')}
                    className="text-[10px] text-rose-600 hover:text-rose-800 font-medium flex items-center gap-1 cursor-pointer mt-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Effacer</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow transition cursor-pointer flex items-center gap-1"
            >
              <Check className="w-4 h-4" />
              <span>Créer le Guide d'Intégration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
