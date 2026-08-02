export type TaskStatus = 'pending' | 'in_progress' | 'validated';

export type SoftSkillLevel = 'to_reinforce' | 'in_progress' | 'acquired' | 'mastered';

export interface TaskAction {
  id: string;
  code: string; // e.g. "1.1", "2.3"
  label: string;
  datePlanned?: string;
  dateDone?: string;
  signatureTutor?: boolean;
  tutorValidatorName?: string;
  status: TaskStatus;
  notes?: string;
}

export interface IntegrationPhase {
  id: string;
  number: number;
  title: string;
  subtitle?: string;
  tasks: TaskAction[];
  evaluationNote?: string;
}

export interface SoftSkillEvaluation {
  id: string;
  label: string;
  rating: SoftSkillLevel;
  comments?: string;
}

export interface WeeklyReview {
  id: string;
  weekNumber: number;
  date: string;
  successes: string;
  improvementPoints: string;
  tutorObservations: string;
  internSigned: boolean;
  tutorSigned: boolean;
}

export interface FinalValidation {
  validationDate?: string;
  tutorSignatureName?: string;
  internSignatureName?: string;
  isApproved: boolean;
  globalObservations?: string;
}

export interface KnowledgeDocument {
  id: string;
  title: string;
  category: string;
  content: string;
  fileName?: string;
  fileSize?: string;
  uploadedAt: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  keywords?: string[];
  addedBy?: string;
  updatedAt?: string;
}

export interface InternInfo {
  nomPrenoms: string;
  tuteur: string;
  periodeStage: string;
  dateArriveeEffective: string;
  dureeStage?: string; // e.g. "6 mois", "3 mois"
  dateFinStage?: string; // e.g. "01/03/2027" (calculée automatiquement)
  photoUrl?: string;
  email?: string; // E-mail personnel
  telephone?: string;
  poste?: string;
  geolocalisationDomicile?: string;
  profilLinkedin?: string;
  dernierDiplome?: string;
  etablissementDelivrance?: string;
}

export interface InternProfile {
  id: string;
  info: InternInfo;
  phases: IntegrationPhase[];
  softSkills: SoftSkillEvaluation[];
  weeklyReviews: WeeklyReview[];
  finalValidation: FinalValidation;
  knowledgeDocs?: KnowledgeDocument[];
  customFaqItems?: FAQItem[];
  createdAt: string;
  updatedAt: string;
}
