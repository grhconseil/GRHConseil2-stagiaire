import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', app: 'GRH Conseil - Intégration Stagiaires' });
  });

  // AI Assistant for Intern / Tutor coaching & GRH Conseil guidance
  app.post('/api/ai/coach', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      const { prompt, context, knowledgeDocs, customFaqs } = req.body;

      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        return res.json({
          reply: `[Mode Conseils GRH Conseil] Pour réussir votre intégration : 
1. Anticipez les demandes et soyez proactif au quotidien (ex. Daily Scrum, rangement du poste).
2. Validez chaque phase de la feuille de route avec votre tuteur.
3. Consulez la base de connaissances et les documents déposés par le cabinet.`,
          isFallback: true
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      let docsContext = '';
      if (Array.isArray(knowledgeDocs) && knowledgeDocs.length > 0) {
        docsContext += '\n--- DOCUMENTS ET PROCÉDURES INTERNES DU CABINET GRH CONSEIL ---\n';
        knowledgeDocs.forEach((doc: any, i: number) => {
          docsContext += `\n[Document ${i + 1}: ${doc.title} (${doc.category})]\n${doc.content}\n`;
        });
      }

      let faqContext = '';
      if (Array.isArray(customFaqs) && customFaqs.length > 0) {
        faqContext += '\n--- BASE DE QUESTIONS / RÉPONSES (FAQ RH) DU CABINET ---\n';
        customFaqs.forEach((faq: any, i: number) => {
          faqContext += `\nQ${i + 1}: ${faq.question}\nR: ${faq.answer}\n`;
        });
      }

      const systemInstruction = `Vous êtes un assistant virtuel expert en Ressources Humaines et coach d'intégration dédié au cabinet "GRH Conseil".
Votre mission est de guider le stagiaire et son tuteur en vous appuyant PRIORITAIREMENT sur les procédures, la charte, le règlement intérieur et les documents internes du cabinet fournis ci-dessous.
Reflétez fidèlement la culture et les règles de GRH Conseil: proactivité, autonomie, rigueur, respect de la déontologie, de la confidentialité et des normes internes.
Répondez de manière structurée, précise, chaleureuse et professionnelle en français. Cite ou fais référence aux documents du cabinet lorsque pertinent.`;

      const promptContent = `${systemInstruction}

CONTEXTE DU STAGIAIRE :
${JSON.stringify(context || {})}

${docsContext}

${faqContext}

DEMANDE DE L'UTILISATEUR / STAGIAIRE :
${prompt}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: promptContent
      });

      res.json({ reply: response.text || "Désolé, je n'ai pas pu générer une réponse adaptée." });
    } catch (error: any) {
      console.error('Error in AI Coach API:', error);
      res.status(500).json({ error: error?.message || 'Erreur lors de la génération du conseil.' });
    }
  });

  // AI Generator for Tutor Feedback based on Soft Skills and Progress
  app.post('/api/ai/generate-feedback', async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      const { internName, softSkills, completedCount, totalCount, phaseScores } = req.body;

      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        return res.json({
          feedback: `Bilan d'intégration pour ${internName || 'le stagiaire'} :
- Progression globale : ${completedCount}/${totalCount} actions réalisées avec succès.
- Points forts : Bonne prise en main des outils collaboratifs, respect de la confidentialité et présentation professionnelle conforme aux exigences du cabinet GRH Conseil.
- Axes d'amélioration : Poursuivre le développement de l'autonomie sur la gestion documentaire et les procédures administratives avancées.`,
          isFallback: true
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `Générez une appréciation professionnelle et un bilan personnalisé pour l'entretien hebdomadaire / final du stagiaire "${internName}" au cabinet GRH Conseil.
Informations :
- Progression des tâches de la feuille de route : ${completedCount} réalisées sur ${totalCount}
- Évaluation des soft skills : ${JSON.stringify(softSkills)}
- Bilan par phase : ${JSON.stringify(phaseScores)}

Structurez la réponse avec :
1. Synthèse globale de l'intégration
2. Points forts remarqués (savoir-être et savoir-faire)
3. Axes de progrès et conseils pour la suite du stage chez GRH Conseil`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      res.json({ feedback: response.text });
    } catch (error: any) {
      console.error('Error in generate-feedback API:', error);
      res.status(500).json({ error: error?.message || 'Erreur lors de la génération de l\'appréciation.' });
    }
  });

  // Vite middleware for dev or static files for prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server GRH Conseil Intégration running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
