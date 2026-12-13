import { TranslationDictionary } from '../types';

export const en: TranslationDictionary = {
  code: 'en',
  nativeName: 'English',
  englishName: 'English',
  brandName: 'CareBridge AI',
  languageLabel: 'Language',
  searchLanguage: 'Search 26 languages…',
  pauseAnimation: 'Pause Animation',
  resumeAnimation: 'Play Animation',
  backToHome: 'Home',
  safetyBadge: 'Organization & Clarity Only — Not Medical Advice',
  safetyShort: 'Check every dose with your original hospital paper or doctor.',
  home: {
    sentence: 'Turn confusing hospital papers into clear daily steps',
    cta: 'Enter Care Plan',
    caption: 'Simple, visual home recovery support',
  },
  aboutLabel: 'About This Feature',
  patientChip: 'Sample Plan · Ramesh Nair (Day 3 at Home)',
  features: {
    reader: {
      navLabel: 'Read Summary',
      title: 'Read Discharge Summary',
      aboutTwoSentences:
        'Turns hospital notes into a clean checklist. Upload or paste text, verify against your paper, then save.',
    },
    medicines: {
      navLabel: 'Medicine Schedule',
      title: 'Medicine Schedule',
      aboutTwoSentences:
        'Groups daily pills into Morning, Afternoon, and Night cards. Tap "Mark Taken" after each dose.',
    },
    checkups: {
      navLabel: 'Warning Signs & Checkups',
      title: 'Warning Signs & Checkups',
      aboutTwoSentences:
        'Shows clear red-flag signs and upcoming clinic dates. Review signs together and check off finished visits.',
    },
    family: {
      navLabel: 'Family Share',
      title: 'Family Share',
      aboutTwoSentences:
        'Links today’s care status into one short family summary. Tap "Copy Update" to message relatives.',
    },
    ask: {
      navLabel: 'Ask a Question',
      title: 'Ask a Question',
      aboutTwoSentences:
        'Explains hospital words in two short bullets. Tap any word pill or type your own question.',
    },
  },
  reader: {
    uploadBtn: 'Upload File',
    pastePlaceholder: 'Paste a hospital note line here…',
    simplifyBtn: 'Simplify',
    viewOriginalBtn: 'View Original Paper',
    hideOriginalBtn: 'Hide Original Paper',
    originalSample:
      'SAMPLE DISCHARGE NOTE:\n• Clopidogrel 75mg OD after breakfast\n• Aspirin 75mg OD after lunch\n• Atorvastatin 40mg HS bedtime\n• Metoprolol 25mg morning (check pulse — ask doctor cutoff)\n• Fasting blood test before 15 Dec cardiology visit',
    unclearTag: 'Confirm with Doctor',
    confirmCheck: 'I have checked this against my original hospital papers',
    saveBtn: 'Save to Medicine Schedule',
    savedToast: 'Saved to Medicine Schedule!',
    addedTag: 'Added',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: '1 pill after lunch · Keeps blood flowing',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: '1 pill morning · Check pulse (ask doctor cutoff)',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'Morning',
    afternoon: 'Afternoon',
    night: 'Night',
    takenCountLabel: 'Taken today',
    markTaken: 'Mark Taken',
    takenTag: 'Taken',
    doctorCheckTag: 'Confirm Dose',
    noneLabel: 'No pills here',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'After breakfast · Protects heart stent',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'At bedtime · Lowers cholesterol',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'Call Doctor',
    normalTag: 'Normal Recovery',
    callDoctorTitle: 'Call Doctor Right Away',
    normalTitle: 'Expected Healing Signs',
    warningSigns: [
      'Chest tightness or pain at rest',
      'Sudden breathing trouble or dizziness',
      'Wrist bleeding, swelling, or fever',
    ],
    normalSigns: [
      'Mild tiredness during first week',
      'Small wrist bruise slowly fading',
    ],
    upcomingTitle: 'Upcoming Checkups',
    markDone: 'Done',
    doneTag: 'Completed',
    items: [
      {
        id: 'c-1',
        title: 'Fasting Blood Test',
        whenLabel: 'Tomorrow · 7:30 AM',
        prepTip: 'Water only for 12 hours before',
        done: false,
      },
      {
        id: 'c-2',
        title: 'Heart Clinic Review',
        whenLabel: '15 Dec · 10:30 AM',
        prepTip: 'Carry blood report and folder',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'Patient',
    caregiverLabel: 'Family Caregivers',
    takenLabel: 'Medicines taken',
    nextVisitLabel: 'Next checkup',
    copyBtn: 'Copy Family Update',
    copiedTag: 'Copied!',
    shareHeader: 'CareBridge Update — Ramesh Nair',
  },
  ask: {
    placeholder: 'Type a hospital word (e.g. OD, fasting)…',
    tapPrompt: 'Tap a word for a 2-bullet answer:',
    fallbackBullets: [
      'Not in quick list — every plan is personal.',
      'Ask your doctor or pharmacist using your paper.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = once daily, BD = twice daily.',
          'HS = once at bedtime before sleep.',
        ],
      },
      {
        id: 'g2',
        term: 'Fasting Test',
        bullets: [
          'No food, milk, or tea for 12 hours.',
          'Plain water is fine before the draw.',
        ],
      },
      {
        id: 'g3',
        term: 'Blood Thinner',
        bullets: [
          'Stops clots inside a heart stent.',
          'Never skip without calling your doctor.',
        ],
      },
      {
        id: 'g4',
        term: 'Check Pulse',
        bullets: [
          'Some heart pills slow down heart rate.',
          'Ask your clinic for your safe pulse number.',
        ],
      },
    ],
  },
};

export const es: TranslationDictionary = {
  code: 'es',
  nativeName: 'Español',
  englishName: 'Spanish',
  brandName: 'CareBridge AI',
  languageLabel: 'Idioma',
  searchLanguage: 'Buscar entre 26 idiomas…',
  pauseAnimation: 'Pausar animación',
  resumeAnimation: 'Reanudar animación',
  backToHome: 'Inicio',
  safetyBadge: 'Solo Organización y Claridad — No es Consejo Médico',
  safetyShort: 'Confirme cada dosis con su hoja original o médico.',
  home: {
    sentence: 'Convierte papeles del hospital en pasos diarios claros',
    cta: 'Entrar al Plan',
    caption: 'Apoyo visual sencillo para recuperarse en casa',
  },
  aboutLabel: 'Sobre esta función',
  patientChip: 'Ejemplo · Ramesh Nair (Día 3 en casa)',
  features: {
    reader: {
      navLabel: 'Leer resumen',
      title: 'Leer resumen de alta',
      aboutTwoSentences:
        'Convierte notas del hospital en pasos claros. Suba o pegue texto, verifique con su hoja y guarde.',
    },
    medicines: {
      navLabel: 'Medicinas',
      title: 'Horario de medicinas',
      aboutTwoSentences:
        'Ordena sus pastillas en Mañana, Tarde y Noche. Pulse "Marcar tomada" tras cada dosis.',
    },
    checkups: {
      navLabel: 'Alertas y citas',
      title: 'Señales de alerta y citas',
      aboutTwoSentences:
        'Muestra síntomas de alerta y próximas citas. Revíselas en familia y marque las completadas.',
    },
    family: {
      navLabel: 'Familia',
      title: 'Compartir con familia',
      aboutTwoSentences:
        'Resume el progreso de hoy en una tarjeta breve. Pulse "Copiar aviso" para enviarlo.',
    },
    ask: {
      navLabel: 'Preguntar',
      title: 'Hacer una pregunta',
      aboutTwoSentences:
        'Explica palabras médicas en dos puntos simples. Toque un término o escriba su duda.',
    },
  },
  reader: {
    uploadBtn: 'Subir archivo',
    pastePlaceholder: 'Pegue una línea de su hoja médica…',
    simplifyBtn: 'Simplificar',
    viewOriginalBtn: 'Ver hoja original',
    hideOriginalBtn: 'Ocultar hoja original',
    originalSample:
      'NOTA DE EJEMPLO:\n• Clopidogrel 75mg mañana tras desayuno\n• Aspirina 75mg tarde tras almuerzo\n• Atorvastatina 40mg noche al dormir\n• Metoprolol 25mg mañana (revisar pulso — consultar límite)\n• Análisis en ayunas antes del 15 dic',
    unclearTag: 'Confirmar con médico',
    confirmCheck: 'He verificado esto con mis documentos originales del hospital',
    saveBtn: 'Guardar en horario',
    savedToast: '¡Guardado en su horario!',
    addedTag: 'Añadido',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirina 75 mg',
        shortRule: '1 pastilla tras almuerzo · Mejora el flujo',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: '1 pastilla mañana · Revisar pulso antes',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'Mañana',
    afternoon: 'Tarde',
    night: 'Noche',
    takenCountLabel: 'Tomadas hoy',
    markTaken: 'Marcar tomada',
    takenTag: 'Tomada',
    doctorCheckTag: 'Confirmar dosis',
    noneLabel: 'Sin pastillas aquí',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'Tras desayuno · Protege el stent',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatina 40 mg',
        shortRule: 'Al acostarse · Baja colesterol',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'Llamar al médico',
    normalTag: 'Recuperación normal',
    callDoctorTitle: 'Llame al médico enseguida',
    normalTitle: 'Señales normales',
    warningSigns: [
      'Opresión o dolor en el pecho en reposo',
      'Falta de aire súbita o mareo fuerte',
      'Sangrado en la muñeca, hinchazón o fiebre',
    ],
    normalSigns: [
      'Cansancio leve la primera semana',
      'Pequeño moretón bajando poco a poco',
    ],
    upcomingTitle: 'Próximas citas',
    markDone: 'Listo',
    doneTag: 'Completada',
    items: [
      {
        id: 'c-1',
        title: 'Análisis en ayunas',
        whenLabel: 'Mañana · 7:30 AM',
        prepTip: 'Solo agua 12 horas antes',
        done: false,
      },
      {
        id: 'c-2',
        title: 'Control de cardiología',
        whenLabel: '15 Dic · 10:30 AM',
        prepTip: 'Llevar informe y carpeta',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'Paciente',
    caregiverLabel: 'Familia cuidadora',
    takenLabel: 'Medicinas tomadas',
    nextVisitLabel: 'Próxima cita',
    copyBtn: 'Copiar aviso familiar',
    copiedTag: '¡Copiado!',
    shareHeader: 'Resumen CareBridge — Ramesh Nair',
  },
  ask: {
    placeholder: 'Escriba una palabra médica (ej. OD, ayunas)…',
    tapPrompt: 'Toque una palabra para ver 2 puntos claros:',
    fallbackBullets: [
      'No está en la lista rápida.',
      'Consulte su hoja con su médico o farmacéutico.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = una vez al día, BD = dos veces al día.',
          'HS = una vez al acostarse.',
        ],
      },
      {
        id: 'g2',
        term: 'En ayunas',
        bullets: [
          'Sin comida, leche ni té por 12 horas.',
          'Puede beber agua simple antes.',
        ],
      },
      {
        id: 'g3',
        term: 'Anticoagulante',
        bullets: [
          'Evita coágulos en el stent cardíaco.',
          'Nunca lo suspenda sin avisar al médico.',
        ],
      },
      {
        id: 'g4',
        term: 'Revisar pulso',
        bullets: [
          'Algunas pastillas bajan las pulsaciones.',
          'Pregunte a su clínica su límite seguro.',
        ],
      },
    ],
  },
};

export const fr: TranslationDictionary = {
  code: 'fr',
  nativeName: 'Français',
  englishName: 'French',
  brandName: 'CareBridge AI',
  languageLabel: 'Langue',
  searchLanguage: 'Rechercher parmi 26 langues…',
  pauseAnimation: 'Mettre en pause',
  resumeAnimation: 'Reprendre l’animation',
  backToHome: 'Accueil',
  safetyBadge: 'Organisation et clarté uniquement — Pas un avis médical',
  safetyShort: 'Vérifiez chaque dose avec votre document original ou médecin.',
  home: {
    sentence: 'Transformez les papiers d’hôpital en étapes quotidiennes simples',
    cta: 'Ouvrir le Plan',
    caption: 'Soutien visuel simple pour le retour à la maison',
  },
  aboutLabel: 'À propos',
  patientChip: 'Exemple · Ramesh Nair (Jour 3 à domicile)',
  features: {
    reader: {
      navLabel: 'Lire le résumé',
      title: 'Lire le résumé de sortie',
      aboutTwoSentences:
        'Transforme les notes médicales en liste simple. Importez ou collez le texte, vérifiez et enregistrez.',
    },
    medicines: {
      navLabel: 'Médicaments',
      title: 'Horaire des médicaments',
      aboutTwoSentences:
        'Classe vos comprimés en Matin, Après-midi et Soir. Touchez « Pris » après chaque dose.',
    },
    checkups: {
      navLabel: 'Alertes et bilans',
      title: 'Signes d’alerte et bilans',
      aboutTwoSentences:
        'Affiche les signes urgents et les rendez-vous à venir. Cochez chaque visite terminée.',
    },
    family: {
      navLabel: 'Famille',
      title: 'Partage familial',
      aboutTwoSentences:
        'Résume l’avancement du jour en une carte claire. Touchez « Copier » pour informer vos proches.',
    },
    ask: {
      navLabel: 'Poser une question',
      title: 'Poser une question',
      aboutTwoSentences:
        'Explique les mots médicaux en deux points simples. Touchez un mot ou tapez le vôtre.',
    },
  },
  reader: {
    uploadBtn: 'Importer un fichier',
    pastePlaceholder: 'Collez une ligne de votre compte-rendu…',
    simplifyBtn: 'Simplifier',
    viewOriginalBtn: 'Voir le document original',
    hideOriginalBtn: 'Masquer l’original',
    originalSample:
      'EXEMPLE :\n• Clopidogrel 75mg matin après repas\n• Aspirine 75mg midi après repas\n• Atorvastatine 40mg soir au coucher\n• Métoprolol 25mg matin (vérifier pouls — seuil à confirmer)\n• Prise de sang à jeun avant le 15 déc.',
    unclearTag: 'À confirmer avec le médecin',
    confirmCheck: 'J’ai vérifié ceci avec mes documents originaux d’hôpital',
    saveBtn: 'Enregistrer dans l’horaire',
    savedToast: 'Enregistré dans l’horaire !',
    addedTag: 'Ajouté',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirine 75 mg',
        shortRule: '1 comprimé midi · Fluidifie le sang',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Métoprolol 25 mg',
        shortRule: '1 comprimé matin · Vérifier le pouls',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'Matin',
    afternoon: 'Après-midi',
    night: 'Soir',
    takenCountLabel: 'Pris aujourd’hui',
    markTaken: 'Marquer pris',
    takenTag: 'Pris',
    doctorCheckTag: 'Confirmer dose',
    noneLabel: 'Aucun médicament ici',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'Après petit-déjeuner · Protège le stent',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatine 40 mg',
        shortRule: 'Au coucher · Baisse le cholestérol',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'Appeler le médecin',
    normalTag: 'Récupération normale',
    callDoctorTitle: 'Appeler le médecin sans attendre',
    normalTitle: 'Signes habituels',
    warningSigns: [
      'Oppression ou douleur thoracique au repos',
      'Essoufflement soudain ou fort vertige',
      'Saignement au poignet, gonflement ou fièvre',
    ],
    normalSigns: [
      'Légère fatigue la première semaine',
      'Petit bleu au poignet qui s’estompe',
    ],
    upcomingTitle: 'Rendez-vous à venir',
    markDone: 'Fait',
    doneTag: 'Terminé',
    items: [
      {
        id: 'c-1',
        title: 'Prise de sang à jeun',
        whenLabel: 'Demain · 7h30',
        prepTip: 'Eau uniquement pendant 12 h',
        done: false,
      },
      {
        id: 'c-2',
        title: 'Consultation cardiologie',
        whenLabel: '15 Déc · 10h30',
        prepTip: 'Apporter bilan et dossier',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'Patient',
    caregiverLabel: 'Aidants familiaux',
    takenLabel: 'Médicaments pris',
    nextVisitLabel: 'Prochain bilan',
    copyBtn: 'Copier le résumé',
    copiedTag: 'Copié !',
    shareHeader: 'Suivi CareBridge — Ramesh Nair',
  },
  ask: {
    placeholder: 'Tapez un mot médical (ex. à jeun, OD)…',
    tapPrompt: 'Touchez un mot pour 2 points simples :',
    fallbackBullets: [
      'Absent de la liste rapide.',
      'Demandez précision à votre médecin ou pharmacien.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = 1 fois/jour, BD = 2 fois/jour.',
          'HS = le soir au coucher.',
        ],
      },
      {
        id: 'g2',
        term: 'À jeun',
        bullets: [
          'Ni nourriture ni thé/lait pendant 12 h.',
          'L’eau plate reste autorisée.',
        ],
      },
      {
        id: 'g3',
        term: 'Fluidifiant',
        bullets: [
          'Évite les caillots dans le stent.',
          'Ne jamais arrêter sans avis médical.',
        ],
      },
      {
        id: 'g4',
        term: 'Vérifier pouls',
        bullets: [
          'Certains comprimés ralentissent le cœur.',
          'Demandez le seuil sûr à votre clinique.',
        ],
      },
    ],
  },
};

export const de: TranslationDictionary = {
  code: 'de',
  nativeName: 'Deutsch',
  englishName: 'German',
  brandName: 'CareBridge AI',
  languageLabel: 'Sprache',
  searchLanguage: '26 Sprachen durchsuchen…',
  pauseAnimation: 'Animation pausieren',
  resumeAnimation: 'Animation starten',
  backToHome: 'Start',
  safetyBadge: 'Nur Organisation & Klarheit — Keine medizinische Beratung',
  safetyShort: 'Prüfen Sie jede Dosis mit dem Originalbericht oder Arzt.',
  home: {
    sentence: 'Verwandeln Sie Klinikberichte in klare tägliche Schritte',
    cta: 'Pflegeplan öffnen',
    caption: 'Ruhige, visuelle Unterstützung für zu Hause',
  },
  aboutLabel: 'Über diese Funktion',
  patientChip: 'Beispiel · Ramesh Nair (Tag 3 zu Hause)',
  features: {
    reader: {
      navLabel: 'Bericht lesen',
      title: 'Entlassungsbericht lesen',
      aboutTwoSentences:
        'Macht aus Kliniknotizen eine klare Checkliste. Text einfügen, prüfen und speichern.',
    },
    medicines: {
      navLabel: 'Medikamente',
      title: 'Medikamentenplan',
      aboutTwoSentences:
        'Ordnet Tabletten nach Morgen, Mittag und Abend. Tippen Sie nach jeder Gabe auf „Genommen“.',
    },
    checkups: {
      navLabel: 'Warnzeichen & Termine',
      title: 'Warnzeichen & Termine',
      aboutTwoSentences:
        'Zeigt wichtige Warnsignale und nächste Termine. Haken Sie erledigte Besuche ab.',
    },
    family: {
      navLabel: 'Familie teilen',
      title: 'Für Familie teilen',
      aboutTwoSentences:
        'Fasst den heutigen Stand kurz zusammen. Klicken Sie auf „Update kopieren“.',
    },
    ask: {
      navLabel: 'Frage stellen',
      title: 'Begriff erklären',
      aboutTwoSentences:
        'Erklärt Fachwörter in zwei kurzen Punkten. Tippen Sie auf ein Wort oder suchen Sie.',
    },
  },
  reader: {
    uploadBtn: 'Datei hochladen',
    pastePlaceholder: 'Zeile aus dem Arztbrief einfügen…',
    simplifyBtn: 'Vereinfachen',
    viewOriginalBtn: 'Originalbrief ansehen',
    hideOriginalBtn: 'Original ausblenden',
    originalSample:
      'BEISPIELBERICHT:\n• Clopidogrel 75mg morgens nach Frühstück\n• Aspirin 75mg mittags nach Essen\n• Atorvastatin 40mg abends vor Schlaf\n• Metoprolol 25mg morgens (Puls prüfen — Arzt fragen)\n• Nüchtern-Bluttest vor 15. Dez',
    unclearTag: 'Mit Arzt klären',
    confirmCheck: 'Ich habe dies mit meinen Originalpapieren abgeglichen',
    saveBtn: 'Im Plan speichern',
    savedToast: 'Im Medikamentenplan gespeichert!',
    addedTag: 'Hinzugefügt',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirin 75 mg',
        shortRule: '1 Tablette mittags · Hält Blut flüssig',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: '1 Tablette morgens · Puls vorher prüfen',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'Morgen',
    afternoon: 'Mittag',
    night: 'Abend',
    takenCountLabel: 'Heute genommen',
    markTaken: 'Genommen',
    takenTag: 'Erledigt',
    doctorCheckTag: 'Dosis prüfen',
    noneLabel: 'Keine Tabletten hier',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'Nach Frühstück · Schützt den Stent',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatin 40 mg',
        shortRule: 'Vor dem Schlafen · Senkt Cholesterin',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'Arzt rufen',
    normalTag: 'Normale Heilung',
    callDoctorTitle: 'Sofort Arzt anrufen',
    normalTitle: 'Normale Zeichen',
    warningSigns: [
      'Brustdruck oder Schmerzen in Ruhe',
      'Plötzliche Atemnot oder starker Schwindel',
      'Blutung am Handgelenk, Schwellung oder Fieber',
    ],
    normalSigns: [
      'Leichte Müdigkeit in Woche eins',
      'Kleiner Bluterguss klingt ab',
    ],
    upcomingTitle: 'Nächste Termine',
    markDone: 'Erledigt',
    doneTag: 'Fertig',
    items: [
      {
        id: 'c-1',
        title: 'Nüchtern-Bluttest',
        whenLabel: 'Morgen · 7:30 Uhr',
        prepTip: '12 Stunden vorher nur Wasser',
        done: false,
      },
      {
        id: 'c-2',
        title: 'Kardiologie-Kontrolle',
        whenLabel: '15. Dez · 10:30 Uhr',
        prepTip: 'Laborwerte und Mappe mitnehmen',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'Patient',
    caregiverLabel: 'Angehörige',
    takenLabel: 'Tabletten genommen',
    nextVisitLabel: 'Nächster Termin',
    copyBtn: 'Update kopieren',
    copiedTag: 'Kopiert!',
    shareHeader: 'CareBridge Update — Ramesh Nair',
  },
  ask: {
    placeholder: 'Wort eingeben (z. B. Nüchtern, OD)…',
    tapPrompt: 'Wort antippen für 2 kurze Punkte:',
    fallbackBullets: [
      'Nicht in der Kurzliste gefunden.',
      'Fragen Sie Ihren Arzt oder Apotheker.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = 1x täglich, BD = 2x täglich.',
          'HS = abends vor dem Schlafengehen.',
        ],
      },
      {
        id: 'g2',
        term: 'Nüchterntest',
        bullets: [
          '12 Stunden kein Essen, Milch oder Tee.',
          'Stilles Wasser ist meist erlaubt.',
        ],
      },
      {
        id: 'g3',
        term: 'Blutverdünner',
        bullets: [
          'Verhindert Gerinnsel im Herz-Stent.',
          'Nie ohne Arztrücksprache absetzen.',
        ],
      },
      {
        id: 'g4',
        term: 'Puls prüfen',
        bullets: [
          'Einige Herzmittel verlangsamen den Puls.',
          'Fragen Sie die Klinik nach Ihrem Zielwert.',
        ],
      },
    ],
  },
};

export const pt: TranslationDictionary = {
  code: 'pt',
  nativeName: 'Português',
  englishName: 'Portuguese',
  brandName: 'CareBridge AI',
  languageLabel: 'Idioma',
  searchLanguage: 'Pesquisar 26 idiomas…',
  pauseAnimation: 'Pausar animação',
  resumeAnimation: 'Retomar animação',
  backToHome: 'Início',
  safetyBadge: 'Apenas Organização e Clareza — Não é Conselho Médico',
  safetyShort: 'Confirme cada dose no documento original ou com o médico.',
  home: {
    sentence: 'Transforme papéis do hospital em passos diários simples',
    cta: 'Entrar no Plano',
    caption: 'Apoio visual calmo para recuperar em casa',
  },
  aboutLabel: 'Sobre esta função',
  patientChip: 'Exemplo · Ramesh Nair (Dia 3 em casa)',
  features: {
    reader: {
      navLabel: 'Ler resumo',
      title: 'Ler resumo da alta',
      aboutTwoSentences:
        'Transforma notas médicas em lista simples. Envie ou cole o texto, confirme e salve.',
    },
    medicines: {
      navLabel: 'Remédios',
      title: 'Horário dos remédios',
      aboutTwoSentences:
        'Organiza comprimidos em Manhã, Tarde e Noite. Toque em "Tomado" após cada dose.',
    },
    checkups: {
      navLabel: 'Alertas e consultas',
      title: 'Sinais de alerta e consultas',
      aboutTwoSentences:
        'Mostra sinais importantes e próximas consultas. Marque cada visita concluída.',
    },
    family: {
      navLabel: 'Família',
      title: 'Partilhar com família',
      aboutTwoSentences:
        'Resume o dia numa mensagem curta. Toque em "Copiar resumo" para enviar.',
    },
    ask: {
      navLabel: 'Fazer pergunta',
      title: 'Tirar dúvida',
      aboutTwoSentences:
        'Explica palavras médicas em 2 pontos simples. Toque num termo ou pesquise.',
    },
  },
  reader: {
    uploadBtn: 'Enviar arquivo',
    pastePlaceholder: 'Cole uma linha da sua alta médica…',
    simplifyBtn: 'Simplificar',
    viewOriginalBtn: 'Ver papel original',
    hideOriginalBtn: 'Ocultar original',
    originalSample:
      'EXEMPLO:\n• Clopidogrel 75mg manhã após café\n• Aspirina 75mg tarde após almoço\n• Atorvastatina 40mg noite ao deitar\n• Metoprolol 25mg manhã (ver pulso — perguntar ao médico)\n• Exame em jejum antes de 15 dez',
    unclearTag: 'Confirmar com médico',
    confirmCheck: 'Verifiquei isto com os papéis originais do hospital',
    saveBtn: 'Salvar no horário',
    savedToast: 'Salvo no horário!',
    addedTag: 'Adicionado',
    steps: [
      {
        id: 's-1',
        timeOfDay: 'afternoon',
        name: 'Aspirina 75 mg',
        shortRule: '1 comprimido tarde · Mantém sangue fluido',
        unclear: false,
        addedToSchedule: false,
      },
      {
        id: 's-2',
        timeOfDay: 'morning',
        name: 'Metoprolol 25 mg',
        shortRule: '1 comprimido manhã · Medir pulso antes',
        unclear: true,
        addedToSchedule: false,
      },
    ],
  },
  medicines: {
    morning: 'Manhã',
    afternoon: 'Tarde',
    night: 'Noite',
    takenCountLabel: 'Tomados hoje',
    markTaken: 'Marcar tomado',
    takenTag: 'Tomado',
    doctorCheckTag: 'Confirmar dose',
    noneLabel: 'Sem remédios aqui',
    items: [
      {
        id: 'm-1',
        timeOfDay: 'morning',
        name: 'Clopidogrel 75 mg',
        shortRule: 'Após café · Protege o stent',
        taken: true,
      },
      {
        id: 'm-2',
        timeOfDay: 'night',
        name: 'Atorvastatina 40 mg',
        shortRule: 'Ao dormir · Baixa colesterol',
        taken: false,
      },
    ],
  },
  checkups: {
    callDoctorTag: 'Ligar ao médico',
    normalTag: 'Recuperação normal',
    callDoctorTitle: 'Ligue ao médico já',
    normalTitle: 'Sinais esperados',
    warningSigns: [
      'Aperto ou dor no peito em repouso',
      'Falta de ar súbita ou tontura forte',
      'Sangramento no pulso, inchaço ou febre',
    ],
    normalSigns: [
      'Cansaço leve na primeira semana',
      'Pequena mancha no pulso sumindo',
    ],
    upcomingTitle: 'Próximas consultas',
    markDone: 'Feito',
    doneTag: 'Concluída',
    items: [
      {
        id: 'c-1',
        title: 'Exame em jejum',
        whenLabel: 'Amanhã · 7:30',
        prepTip: 'Só água por 12 horas antes',
        done: false,
      },
      {
        id: 'c-2',
        title: 'Consulta cardiologia',
        whenLabel: '15 Dez · 10:30',
        prepTip: 'Levar exame e pasta',
        done: false,
      },
    ],
  },
  family: {
    patientLabel: 'Paciente',
    caregiverLabel: 'Familiares',
    takenLabel: 'Remédios tomados',
    nextVisitLabel: 'Próxima consulta',
    copyBtn: 'Copiar resumo',
    copiedTag: 'Copiado!',
    shareHeader: 'Resumo CareBridge — Ramesh Nair',
  },
  ask: {
    placeholder: 'Digite uma palavra médica…',
    tapPrompt: 'Toque para ver 2 pontos simples:',
    fallbackBullets: [
      'Não encontrado na lista rápida.',
      'Confirme com seu médico ou farmacêutico.',
    ],
    glossary: [
      {
        id: 'g1',
        term: 'OD / BD / HS',
        bullets: [
          'OD = 1 vez/dia, BD = 2 vezes/dia.',
          'HS = à noite antes de dormir.',
        ],
      },
      {
        id: 'g2',
        term: 'Em jejum',
        bullets: [
          'Sem comida, leite ou chá por 12h.',
          'Água pura é permitida antes.',
        ],
      },
      {
        id: 'g3',
        term: 'Anticoagulante',
        bullets: [
          'Evita coágulos no stent cardíaco.',
          'Nunca pare sem falar com o médico.',
        ],
      },
      {
        id: 'g4',
        term: 'Medir pulso',
        bullets: [
          'Alguns remédios reduzem os batimentos.',
          'Pergunte o limite seguro na clínica.',
        ],
      },
    ],
  },
};
