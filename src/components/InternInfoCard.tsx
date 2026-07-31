import React, { useState, useEffect } from 'react';
import { InternInfo } from '../types';
import { User, Calendar, Mail, Phone, Edit3, Check, MapPin, Linkedin, GraduationCap, Building, Camera, Upload, Link as LinkIcon, Trash2, Clock, AlertTriangle } from 'lucide-react';
import { calculateEndDate, getDaysUntilEnd } from '../utils/dateUtils';

interface InternInfoCardProps {
  info: InternInfo;
  onUpdateInfo: (updated: InternInfo) => void;
  isTutorMode: boolean;
}

export const InternInfoCard: React.FC<InternInfoCardProps> = ({
  info,
  onUpdateInfo,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<InternInfo>(() => {
    const duree = info.dureeStage || '6 mois';
    const computedEnd = info.dateFinStage || calculateEndDate(info.dateArriveeEffective, duree);
    return {
      ...info,
      poste: info.poste || 'Assistant RH stagiaire',
      dureeStage: duree,
      dateFinStage: computedEnd,
    };
  });
  const [photoInputMode, setPhotoInputMode] = useState<'file' | 'url'>('file');

  // Keep formData synced when info prop changes
  useEffect(() => {
    const duree = info.dureeStage || '6 mois';
    const computedEnd = info.dateFinStage || calculateEndDate(info.dateArriveeEffective, duree);
    setFormData({
      ...info,
      poste: info.poste || 'Assistant RH stagiaire',
      dureeStage: duree,
      dateFinStage: computedEnd,
    });
  }, [info]);

  const handleSave = () => {
    onUpdateInfo(formData);
    setIsEditing(false);
  };

  const handleDateOrDurationChange = (newStartDate: string, newDuree: string) => {
    const computedEnd = calculateEndDate(newStartDate, newDuree);
    setFormData((prev) => ({
      ...prev,
      dateArriveeEffective: newStartDate,
      dureeStage: newDuree,
      dateFinStage: computedEnd || prev.dateFinStage,
    }));
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>, isDirectUpdate = false) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("La taille du fichier image est supérieure à 5 Mo. Veuillez choisir une image plus légère.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        const base64Url = reader.result;
        if (isDirectUpdate) {
          onUpdateInfo({ ...info, photoUrl: base64Url });
        } else {
          setFormData((prev) => ({ ...prev, photoUrl: base64Url }));
        }
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 mb-6">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
        <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
          <User className="w-5 h-5 text-blue-600" />
          <span>Informations administratives du stagiaire</span>
        </h2>
        {!isEditing ? (
          <button
            onClick={() => {
              setFormData({ ...info });
              setIsEditing(true);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-2.5 py-1.5 rounded-lg transition cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Modifier</span>
          </button>
        ) : (
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg shadow transition cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Enregistrer</span>
          </button>
        )}
      </div>

      {!isEditing ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Avatar / Photo with hover quick-upload */}
          <div className="md:col-span-3 flex flex-col items-center justify-center text-center pt-2">
            <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-blue-100 shadow-md bg-slate-100 mb-2 group">
              {info.photoUrl ? (
                <img
                  src={info.photoUrl}
                  alt={info.nomPrenoms}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-blue-50 text-blue-500 font-bold text-2xl">
                  {info.nomPrenoms ? info.nomPrenoms.charAt(0).toUpperCase() : 'S'}
                </div>
              )}

              {/* Hover Quick Upload Button */}
              <label className="absolute inset-0 bg-slate-900/65 text-white flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer p-1 text-center">
                <Camera className="w-5 h-5 mb-1 text-blue-300" />
                <span className="text-[10px] font-bold leading-tight">Changer photo</span>
                <span className="text-[8px] text-slate-300 mt-0.5">(Téléverser)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageFileUpload(e, true)}
                  className="hidden"
                />
              </label>
            </div>
            <span className="text-xs font-semibold text-slate-600">
              {(!info.poste || info.poste.includes('Consultat') || info.poste.includes('Consultant RH & Digital'))
                ? 'Assistant RH stagiaire'
                : info.poste}
            </span>
          </div>

          {/* Details Grid */}
          <div className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500 font-medium">Nom et prénoms du stagiaire</p>
              <p className="font-bold text-slate-900 mt-0.5">{info.nomPrenoms || 'Non renseigné'}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500 font-medium">Nom du/des tuteur(s) de stage</p>
              <p className="font-bold text-slate-900 mt-0.5">{info.tuteur || 'Non assigné'}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-500" />
                Période de stage
              </p>
              <p className="font-semibold text-slate-800 mt-0.5">{info.periodeStage || 'Non renseignée'}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-emerald-500" />
                Date d'arrivée effective
              </p>
              <p className="font-semibold text-slate-800 mt-0.5">{info.dateArriveeEffective || 'Non renseignée'}</p>
            </div>

            {/* Durée de stage & Date fin de stage */}
            <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100">
              <p className="text-xs text-indigo-700 font-medium flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-indigo-600" />
                Durée du stage
              </p>
              <p className="font-bold text-indigo-950 mt-0.5">{info.dureeStage || '6 mois'}</p>
            </div>

            {(() => {
              const daysLeft = getDaysUntilEnd(info.dateFinStage, info.dateArriveeEffective, info.dureeStage);
              const isEndingSoon = daysLeft !== null && daysLeft <= 15;
              const endDateVal = info.dateFinStage || calculateEndDate(info.dateArriveeEffective, info.dureeStage || '6 mois') || 'Non renseignée';

              return (
                <div className={`p-3 rounded-xl transition-all ${
                  isEndingSoon 
                    ? 'bg-amber-50 border-2 border-amber-400 shadow-xs ring-2 ring-amber-300/40' 
                    : 'bg-purple-50/70 border border-purple-100'
                }`}>
                  <p className="text-xs font-medium flex items-center justify-between flex-wrap gap-1">
                    <span className={`flex items-center gap-1 ${isEndingSoon ? 'text-amber-900 font-bold' : 'text-purple-700'}`}>
                      {isEndingSoon ? (
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 animate-bounce" />
                      ) : (
                        <Calendar className="w-3.5 h-3.5 text-purple-600" />
                      )}
                      Date de fin de stage
                    </span>
                    {isEndingSoon ? (
                      <span className="inline-flex items-center gap-1 text-[10px] bg-amber-500 text-white font-black px-2 py-0.5 rounded-full shadow-2xs animate-pulse">
                        <AlertTriangle className="w-3 h-3" />
                        {daysLeft <= 0 ? 'Fin atteinte' : `J-${daysLeft} (Fin proche)`}
                      </span>
                    ) : (
                      <span className="text-[10px] bg-purple-200/80 text-purple-800 font-bold px-1.5 py-0.5 rounded">Calculée</span>
                    )}
                  </p>
                  <p className={`font-bold mt-0.5 ${isEndingSoon ? 'text-amber-950 text-base' : 'text-purple-950'}`}>
                    {endDateVal}
                  </p>
                  {isEndingSoon && (
                    <p className="text-[11px] font-semibold text-amber-800 mt-1 flex items-center gap-1">
                      <span>⚠️ Rappel : Fin de stage dans {daysLeft <= 0 ? '0' : daysLeft} jour{daysLeft > 1 ? 's' : ''} (moins de 15j)</span>
                    </p>
                  )}
                </div>
              );
            })()}

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                Géolocalisation domicile
              </p>
              <p className="font-semibold text-slate-800 mt-0.5">{info.geolocalisationDomicile || 'Non renseignée'}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <Linkedin className="w-3.5 h-3.5 text-blue-600" />
                Profil LinkedIn
              </p>
              {info.profilLinkedin ? (
                <a
                  href={info.profilLinkedin.startsWith('http') ? info.profilLinkedin : `https://${info.profilLinkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-600 hover:underline mt-0.5 block truncate"
                >
                  {info.profilLinkedin}
                </a>
              ) : (
                <p className="font-semibold text-slate-800 mt-0.5">Non renseigné</p>
              )}
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-500" />
                Dernier diplôme
              </p>
              <p className="font-semibold text-slate-800 mt-0.5">{info.dernierDiplome || 'Non renseigné'}</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <p className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-amber-500" />
                Établissement de délivrance
              </p>
              <p className="font-semibold text-slate-800 mt-0.5">{info.etablissementDelivrance || 'Non renseigné'}</p>
            </div>

            {(info.email || info.telephone) && (
              <div className="sm:col-span-2 flex flex-wrap gap-4 text-xs text-slate-600 pt-1">
                {info.email && (
                  <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-md">
                    <Mail className="w-3.5 h-3.5 text-slate-400" /> 
                    <span><strong className="text-slate-500">E-mail personnel:</strong> {info.email}</span>
                  </span>
                )}
                {info.telephone && (
                  <span className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-md">
                    <Phone className="w-3.5 h-3.5 text-slate-400" /> 
                    <span><strong className="text-slate-500">Téléphone:</strong> {info.telephone}</span>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Edit Form */
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nom et prénoms</label>
            <input
              type="text"
              value={formData.nomPrenoms}
              onChange={(e) => setFormData({ ...formData, nomPrenoms: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900"
              placeholder="Ex: Thomas DUBOIS"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nom du/des tuteur(s)</label>
            <input
              type="text"
              value={formData.tuteur}
              onChange={(e) => setFormData({ ...formData, tuteur: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900"
              placeholder="Ex: Marie LAURENT"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Période de stage</label>
            <input
              type="text"
              value={formData.periodeStage}
              onChange={(e) => setFormData({ ...formData, periodeStage: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900"
              placeholder="Ex: 01/09/2026 - 28/02/2027"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Date d'arrivée effective</label>
            <input
              type="date"
              value={formData.dateArriveeEffective}
              onChange={(e) => handleDateOrDurationChange(e.target.value, formData.dureeStage || '6 mois')}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Durée du stage</label>
            <select
              value={formData.dureeStage || '6 mois'}
              onChange={(e) => handleDateOrDurationChange(formData.dateArriveeEffective, e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900 bg-white font-medium cursor-pointer"
            >
              <option value="2 mois">2 mois</option>
              <option value="3 mois">3 mois</option>
              <option value="4 mois">4 mois</option>
              <option value="5 mois">5 mois</option>
              <option value="6 mois">6 mois</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
              <span>Date de fin de stage</span>
              <span className="text-[10px] text-purple-700 font-bold bg-purple-50 px-1.5 py-0.5 rounded border border-purple-200">Calcul automatique</span>
            </label>
            <input
              type="text"
              readOnly
              value={formData.dateFinStage || calculateEndDate(formData.dateArriveeEffective, formData.dureeStage || '6 mois') || 'Calcul en cours...'}
              className="w-full px-3 py-2 bg-purple-50/60 border border-purple-200 rounded-lg text-purple-950 font-bold text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Intitulé du poste / Mission</label>
            <input
              type="text"
              value={(formData.poste && (formData.poste.includes('Consultat') || formData.poste.includes('Consultant RH & Digital'))) ? 'Assistant RH stagiaire' : (formData.poste || 'Assistant RH stagiaire')}
              onChange={(e) => setFormData({ ...formData, poste: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900"
              placeholder="Assistant RH stagiaire"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Géolocalisation domicile</label>
            <input
              type="text"
              value={formData.geolocalisationDomicile || ''}
              onChange={(e) => setFormData({ ...formData, geolocalisationDomicile: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900"
              placeholder="Ex: Paris 15e (75015) ou Abidjan Cocody"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Profil LinkedIn</label>
            <input
              type="url"
              value={formData.profilLinkedin || ''}
              onChange={(e) => setFormData({ ...formData, profilLinkedin: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900"
              placeholder="Ex: https://www.linkedin.com/in/prenom-nom"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Dernier diplôme</label>
            <input
              type="text"
              value={formData.dernierDiplome || ''}
              onChange={(e) => setFormData({ ...formData, dernierDiplome: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900"
              placeholder="Ex: Master 2 Management des RH"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Établissement de délivrance</label>
            <input
              type="text"
              value={formData.etablissementDelivrance || ''}
              onChange={(e) => setFormData({ ...formData, etablissementDelivrance: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900"
              placeholder="Ex: Université Paris Dauphine"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">E-mail personnel</label>
            <input
              type="email"
              value={formData.email || ''}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900"
              placeholder="thomas.dubois@gmail.com"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Téléphone</label>
            <input
              type="tel"
              value={formData.telephone || ''}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-slate-900"
              placeholder="+33 6 12 34 56 78"
            />
          </div>

          {/* Photo de profil - Upload de fichier ou Lien URL */}
          <div className="sm:col-span-2 p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-blue-600" />
                <span>Photo de profil du stagiaire</span>
              </label>

              <div className="flex bg-slate-200/80 p-0.5 rounded-lg text-[11px] font-semibold self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setPhotoInputMode('file')}
                  className={`px-2.5 py-1 rounded-md transition cursor-pointer flex items-center gap-1 ${
                    photoInputMode === 'file'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Upload className="w-3 h-3" />
                  <span>Importer fichier</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoInputMode('url')}
                  className={`px-2.5 py-1 rounded-md transition cursor-pointer flex items-center gap-1 ${
                    photoInputMode === 'url'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LinkIcon className="w-3 h-3" />
                  <span>Saisir URL web</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-1">
              {/* Thumbnail preview */}
              <div className="relative w-16 h-16 rounded-xl border border-slate-200 overflow-hidden bg-white shrink-0 flex items-center justify-center shadow-xs">
                {formData.photoUrl ? (
                  <img src={formData.photoUrl} alt="Aperçu" className="w-full h-full object-cover" />
                ) : (
                  <User className="w-8 h-8 text-slate-300" />
                )}
              </div>

              <div className="flex-1 space-y-1.5">
                {photoInputMode === 'file' ? (
                  <div>
                    <label className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg cursor-pointer shadow-xs transition">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Sélectionner une photo (JPG, PNG, WEBP)</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageFileUpload(e, false)}
                        className="hidden"
                      />
                    </label>
                    <p className="text-[10px] text-slate-500 mt-1">
                      Sélectionnez un fichier image sur votre ordinateur ou téléphone (max 5 Mo).
                    </p>
                  </div>
                ) : (
                  <div>
                    <input
                      type="url"
                      value={formData.photoUrl || ''}
                      onChange={(e) => setFormData({ ...formData, photoUrl: e.target.value })}
                      className="w-full px-3 py-1.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-xs text-slate-900 bg-white"
                      placeholder="https://exemple.com/photo-stagiaire.jpg"
                    />
                    <p className="text-[10px] text-slate-500 mt-0.5">Collez le lien direct vers une photo hébergée en ligne.</p>
                  </div>
                )}

                {formData.photoUrl && (
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, photoUrl: '' })}
                    className="text-[11px] text-rose-600 hover:text-rose-800 font-medium flex items-center gap-1 cursor-pointer pt-0.5"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Supprimer la photo</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
