import React, { useState, useEffect } from 'react';
import { InternProfile } from './types';
import { DEMO_PROFILES } from './data/defaultGuide';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { RoadmapView } from './components/RoadmapView';
import { SoftSkillsView } from './components/SoftSkillsView';
import { WeeklyReviewsView } from './components/WeeklyReviewsView';
import { PrintableLivretView } from './components/PrintableLivretView';
import { UserGuideView } from './components/UserGuideView';
import { CoachIAFreeSpace } from './components/CoachIAFreeSpace';
import { AICoachModal } from './components/AICoachModal';
import { NewInternModal } from './components/NewInternModal';
import { generateInternProfilePDF } from './utils/exportPdf';

const LOCAL_STORAGE_KEY = 'grh_conseil_intern_profiles_v2';

function ensureTask811(profiles: InternProfile[]): InternProfile[] {
  return profiles.map((p) => {
    const phases = p.phases.map((phase) => {
      if (phase.number === 8) {
        const hasLinkedInTask = phase.tasks.some(
          (t) => t.code === '8.11' && t.label.toLowerCase().includes('linkedin')
        );
        if (!hasLinkedInTask) {
          // If 8.11 was previously "Partager le bilan...", re-code it to 8.12 and insert 8.11
          const updatedTasks = phase.tasks.map((t) => {
            if (t.code === '8.11') return { ...t, id: '8.12', code: '8.12' };
            return t;
          });
          const task811Exists = updatedTasks.some((t) => t.code === '8.11');
          if (!task811Exists) {
            updatedTasks.splice(10, 0, {
              id: '8.11',
              code: '8.11',
              label: 'Créer sa page LinkedIn',
              status: 'pending',
            });
          }
          return { ...phase, tasks: updatedTasks };
        }
      }
      return phase;
    });
    return { ...p, phases };
  });
}

export default function App() {
  const [profiles, setProfiles] = useState<InternProfile[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return ensureTask811(parsed);
        }
      }
    } catch (e) {
      console.error('Failed to load profiles from localStorage:', e);
    }
    return ensureTask811(DEMO_PROFILES);
  });

  const [currentProfileId, setCurrentProfileId] = useState<string>(() => {
    return profiles[0]?.id || DEMO_PROFILES[0].id;
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedPhaseNumber, setSelectedPhaseNumber] = useState<number | undefined>(undefined);
  const [isTutorMode, setIsTutorMode] = useState<boolean>(false);
  const [isAICoachOpen, setIsAICoachOpen] = useState<boolean>(false);
  const [isNewInternModalOpen, setIsNewInternModalOpen] = useState<boolean>(false);

  // Save to LocalStorage whenever profiles state changes
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(profiles));
    } catch (e) {
      console.error('Failed to save profiles to localStorage:', e);
    }
  }, [profiles]);

  const currentProfile = profiles.find((p) => p.id === currentProfileId) || profiles[0];

  const handleUpdateProfile = (updatedProfile: InternProfile) => {
    setProfiles((prev) =>
      prev.map((p) => (p.id === updatedProfile.id ? updatedProfile : p))
    );
  };

  const handleCreateProfile = (newProfile: InternProfile) => {
    setProfiles((prev) => [newProfile, ...prev]);
    setCurrentProfileId(newProfile.id);
  };

  const handleNavigateToTab = (tab: string, phaseNumber?: number) => {
    setActiveTab(tab);
    if (phaseNumber !== undefined) {
      setSelectedPhaseNumber(phaseNumber);
    } else {
      setSelectedPhaseNumber(undefined);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 font-sans antialiased pb-12">
      {/* Header & Controls */}
      <Header
        currentProfile={currentProfile}
        profiles={profiles}
        onSelectProfile={setCurrentProfileId}
        onOpenNewInternModal={() => setIsNewInternModalOpen(true)}
        activeTab={activeTab}
        setActiveTab={handleNavigateToTab}
        isTutorMode={isTutorMode}
        setIsTutorMode={setIsTutorMode}
        onOpenAICoach={() => setIsAICoachOpen(true)}
        onExportPdf={() => generateInternProfilePDF(currentProfile)}
      />

      {/* Main View Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {activeTab === 'guide' && (
          <UserGuideView onNavigateTab={handleNavigateToTab} />
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            profile={currentProfile}
            profiles={profiles}
            onSelectProfile={setCurrentProfileId}
            onUpdateProfile={handleUpdateProfile}
            onNavigateToTab={handleNavigateToTab}
            isTutorMode={isTutorMode}
            onOpenNewInternModal={() => setIsNewInternModalOpen(true)}
          />
        )}

        {activeTab === 'roadmap' && (
          <RoadmapView
            profile={currentProfile}
            onUpdateProfile={handleUpdateProfile}
            isTutorMode={isTutorMode}
            selectedPhaseNumber={selectedPhaseNumber}
          />
        )}

        {activeTab === 'softskills' && (
          <SoftSkillsView
            profile={currentProfile}
            onUpdateProfile={handleUpdateProfile}
            isTutorMode={isTutorMode}
          />
        )}

        {activeTab === 'reviews' && (
          <WeeklyReviewsView
            profile={currentProfile}
            onUpdateProfile={handleUpdateProfile}
            isTutorMode={isTutorMode}
          />
        )}

        {activeTab === 'coach' && (
          <CoachIAFreeSpace
            profile={currentProfile}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {activeTab === 'print' && (
          <PrintableLivretView profile={currentProfile} />
        )}
      </main>

      {/* AI Coach Assistant Modal */}
      <AICoachModal
        isOpen={isAICoachOpen}
        onClose={() => setIsAICoachOpen(false)}
        profile={currentProfile}
        onUpdateProfile={handleUpdateProfile}
      />

      {/* New Intern Onboarding Modal */}
      <NewInternModal
        isOpen={isNewInternModalOpen}
        onClose={() => setIsNewInternModalOpen(false)}
        onCreateProfile={handleCreateProfile}
      />
    </div>
  );
}
