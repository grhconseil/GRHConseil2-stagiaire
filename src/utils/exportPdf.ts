import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { InternProfile } from '../types';

export function generateInternProfilePDF(profile: InternProfile) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const primaryColor: [number, number, number] = [30, 58, 138]; // Deep Navy #1e3a8a
  const secondaryColor: [number, number, number] = [79, 70, 229]; // Indigo #4f46e5
  const slateDark: [number, number, number] = [15, 23, 42]; // Slate 900
  const slateGray: [number, number, number] = [100, 116, 139]; // Slate 500

  // Total Tasks & Progress Math
  let totalTasks = 0;
  let validatedTasks = 0;
  let inProgressTasks = 0;
  let overdueTasksCount = 0;
  const todayStr = new Date().toISOString().split('T')[0];

  profile.phases.forEach((p) => {
    p.tasks.forEach((t) => {
      totalTasks++;
      if (t.status === 'validated') validatedTasks++;
      if (t.status === 'in_progress') inProgressTasks++;
      if (t.status !== 'validated' && t.datePlanned && t.datePlanned < todayStr) {
        overdueTasksCount++;
      }
    });
  });

  const completionPct = totalTasks > 0 ? Math.round((validatedTasks / totalTasks) * 100) : 0;

  // Header Banner
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('GRH CONSEIL', 14, 12);

  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text("DOSSIER ARCHIVE DE SUIVI D'INTÉGRATION DU STAGIAIRE", 14, 19);

  doc.setFontSize(8);
  doc.text(`Document officiel généré le ${new Date().toLocaleDateString('fr-FR')} - Confidentiel`, 14, 24);

  let currentY = 34;

  // Administrative Info Table
  doc.setTextColor(...slateDark);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('1. Informations administratives & identité', 14, currentY);
  currentY += 4;

  autoTable(doc, {
    startY: currentY,
    head: [['Champ Administratif', 'Données Enregistrées']],
    body: [
      ['Nom et Prénoms du Stagiaire', profile.info.nomPrenoms || 'Non renseigné'],
      ['Tuteur / Maître de Stage', profile.info.tuteur || 'Non renseigné'],
      ['Intitulé du Poste / Mission', profile.info.poste || 'Non renseigné'],
      ['Période de Stage', profile.info.periodeStage || 'Non renseignée'],
      ["Date d'Arrivée Effective", profile.info.dateArriveeEffective || 'Non renseignée'],
      ['Géolocalisation Domicile', profile.info.geolocalisationDomicile || 'Non renseignée'],
      ['Profil LinkedIn', profile.info.profilLinkedin || 'Non renseigné'],
      ['Dernier Diplôme', profile.info.dernierDiplome || 'Non renseigné'],
      ['Établissement de Délivrance', profile.info.etablissementDelivrance || 'Non renseigné'],
      ['E-mail personnel', profile.info.email || 'Non renseigné'],
      ['Téléphone', profile.info.telephone || 'Non renseigné'],
      ['Statut Global de Complétion', `${completionPct}% (${validatedTasks} / ${totalTasks} actions validées)`],
      ['Alertes / Retards d\'Échéance', overdueTasksCount > 0 ? `${overdueTasksCount} action(s) en retard` : 'Aucun retard d\'échéance'],
    ],
    theme: 'grid',
    headStyles: {
      fillColor: primaryColor,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9,
    },
    bodyStyles: {
      fontSize: 8.5,
      textColor: [30, 41, 59],
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 65, fillColor: [248, 250, 252] },
      1: { cellWidth: 'auto' },
    },
    margin: { left: 14, right: 14 },
  });

  currentY = (doc as any).lastAutoTable.finalY + 8;

  // Executive Summary / Metrics Box
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('2. Synthèse d\'Avancement des 8 Phases', 14, currentY);
  currentY += 4;

  const phaseRows = profile.phases.map((phase) => {
    const total = phase.tasks.length;
    const val = phase.tasks.filter((t) => t.status === 'validated').length;
    const inp = phase.tasks.filter((t) => t.status === 'in_progress').length;
    const pct = total > 0 ? Math.round((val / total) * 100) : 0;
    const statusText = pct === 100 ? '✓ Validée' : inp > 0 ? 'En cours' : 'À planifier';

    return [
      `Phase ${phase.number}`,
      phase.title.replace(`Phase ${phase.number} - `, ''),
      `${val} / ${total}`,
      `${pct}%`,
      statusText,
    ];
  });

  autoTable(doc, {
    startY: currentY,
    head: [['Phase', 'Intitulé de la Phase', 'Tâches Validées', 'Avancement', 'Statut']],
    body: phaseRows,
    theme: 'striped',
    headStyles: {
      fillColor: secondaryColor,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
    },
    bodyStyles: {
      fontSize: 8,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 20 },
      1: { cellWidth: 90 },
      2: { halign: 'center', cellWidth: 25 },
      3: { halign: 'center', fontStyle: 'bold', cellWidth: 22 },
      4: { halign: 'center', cellWidth: 25 },
    },
    margin: { left: 14, right: 14 },
  });

  currentY = (doc as any).lastAutoTable.finalY + 8;

  // Detailed Tasks Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('3. Registre Détaillé des Actions et Signatures Tuteur', 14, currentY);
  currentY += 4;

  const allTaskRows: (string | number)[][] = [];

  profile.phases.forEach((phase) => {
    // Header for each phase inside table
    allTaskRows.push([
      {
        content: `PHASE ${phase.number}: ${phase.title.toUpperCase()}`,
        colSpan: 5,
        styles: { fillColor: [241, 245, 249], fontStyle: 'bold', textColor: primaryColor },
      } as any,
    ]);

    phase.tasks.forEach((t) => {
      const statusLabel =
        t.status === 'validated'
          ? '✓ Validée'
          : t.status === 'in_progress'
          ? '⏳ En cours'
          : '— À traiter';

      const sigLabel = t.signatureTutor
        ? `✓ Signé (${t.tutorValidatorName || 'Tuteur'})`
        : t.status === 'validated'
        ? 'Validé'
        : 'Non signé';

      allTaskRows.push([
        t.code,
        t.label,
        t.dateDone || t.datePlanned || 'Non fixée',
        statusLabel,
        sigLabel,
      ]);
    });
  });

  autoTable(doc, {
    startY: currentY,
    head: [['Code', 'Description de l\'Action', 'Échéance / Fait', 'Statut', 'Validation Tuteur']],
    body: allTaskRows,
    theme: 'grid',
    headStyles: {
      fillColor: primaryColor,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
    },
    bodyStyles: {
      fontSize: 7.5,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 16, halign: 'center' },
      1: { cellWidth: 92 },
      2: { cellWidth: 24, halign: 'center' },
      3: { cellWidth: 24, halign: 'center' },
      4: { cellWidth: 26, halign: 'center' },
    },
    margin: { left: 14, right: 14 },
  });

  currentY = (doc as any).lastAutoTable.finalY + 8;

  // Page Break check for Soft Skills & Reviews
  if (currentY > 230) {
    doc.addPage();
    currentY = 16;
  }

  // Soft Skills Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('4. Évaluation des Compétences Comportementales (Soft Skills)', 14, currentY);
  currentY += 4;

  const ratingMap: Record<string, string> = {
    to_reinforce: 'À renforcer',
    in_progress: 'En cours d\'acquisition',
    acquired: 'Acquis',
    mastered: 'Maîtrisé',
  };

  const softSkillRows = profile.softSkills.map((sk) => [
    sk.label,
    ratingMap[sk.rating] || 'Non évalué',
    sk.comments || '—',
  ]);

  autoTable(doc, {
    startY: currentY,
    head: [['Compétence Comportementale', 'Évaluation Tuteur / Stagiaire', 'Remarques & Conseils']],
    body: softSkillRows,
    theme: 'striped',
    headStyles: {
      fillColor: secondaryColor,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
    },
    bodyStyles: {
      fontSize: 8,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 65 },
      1: { cellWidth: 45, halign: 'center' },
      2: { cellWidth: 'auto' },
    },
    margin: { left: 14, right: 14 },
  });

  currentY = (doc as any).lastAutoTable.finalY + 8;

  if (currentY > 220) {
    doc.addPage();
    currentY = 16;
  }

  // Weekly Reviews Log
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('5. Historique des Entretiens Hebdomadaires & Bilan', 14, currentY);
  currentY += 4;

  const reviewRows =
    profile.weeklyReviews.length > 0
      ? profile.weeklyReviews.map((rev) => [
          `Semaine ${rev.weekNumber}`,
          rev.date || 'Non daté',
          rev.successes || '—',
          rev.improvementPoints || '—',
          rev.tutorObservations || '—',
        ])
      : [['—', '—', 'Aucun entretien hebdomadaire enregistré', '—', '—']];

  autoTable(doc, {
    startY: currentY,
    head: [['Semaine', 'Date', 'Réussites', 'Axes d\'Amélioration', 'Observations Tuteur']],
    body: reviewRows,
    theme: 'grid',
    headStyles: {
      fillColor: primaryColor,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
    },
    bodyStyles: {
      fontSize: 7.5,
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 20 },
      1: { cellWidth: 22, halign: 'center' },
      2: { cellWidth: 45 },
      3: { cellWidth: 45 },
      4: { cellWidth: 'auto' },
    },
    margin: { left: 14, right: 14 },
  });

  currentY = (doc as any).lastAutoTable.finalY + 10;

  if (currentY > 230) {
    doc.addPage();
    currentY = 20;
  }

  // Final Signatures Block
  doc.setLineWidth(0.5);
  doc.setDrawColor(...primaryColor);
  doc.line(14, currentY, 196, currentY);
  currentY += 6;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...primaryColor);
  doc.text('6. Validation Finale et Emargement Administratif', 14, currentY);
  currentY += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...slateDark);
  doc.text(
    `Attestation de clôture de parcours d'intégration - Date de validation globale: ${
      profile.finalValidation.validationDate || new Date().toLocaleDateString('fr-FR')
    }`,
    14,
    currentY
  );
  currentY += 6;

  // Box for Signatures
  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(14, currentY, 88, 32, 2, 2, 'FD');
  doc.roundedRect(108, currentY, 88, 32, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('SIGNATURE DU TUTEUR DE STAGE', 18, currentY + 6);
  doc.setFont('helvetica', 'normal');
  doc.text(`Nom: ${profile.finalValidation.tutorSignatureName || profile.info.tuteur || 'Tuteur GRH Conseil'}`, 18, currentY + 12);
  doc.text('Mention: Validé & Approuvé', 18, currentY + 17);

  doc.setFont('helvetica', 'bold');
  doc.text('SIGNATURE DU STAGIAIRE', 112, currentY + 6);
  doc.setFont('helvetica', 'normal');
  doc.text(`Nom: ${profile.info.nomPrenoms || 'Stagiaire'}`, 112, currentY + 12);
  doc.text('Mention: Pris connaissance', 112, currentY + 17);

  // Footer Page Numbers
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...slateGray);
    doc.text(
      `GRH Conseil - Livret d'Intégration Stagiaire (${profile.info.nomPrenoms || 'Document'})`,
      14,
      287
    );
    doc.text(`Page ${i} sur ${totalPages}`, 180, 287);
  }

  // Save the generated PDF file
  const sanitizeName = (profile.info.nomPrenoms || 'stagiaire')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '_');
  doc.save(`GRH_Conseil_Suivi_Integration_${sanitizeName}.pdf`);
}
