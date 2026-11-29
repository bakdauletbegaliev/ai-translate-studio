export const languages = Object.freeze({
  en: "English",
  es: "Spanish",
  fr: "French",
  de: "German",
  ru: "Russian",
});
export const tones = ["Neutral", "Formal", "Casual"];
export const textLimit = 4000;

// Each row contains the neutral, formal, and casual versions of the same idea.
export const samples = [
  {
    id: "release",
    label: "Product update",
    category: "Release notes",
    lines: {
      en: [
        "The new dashboard is ready for review.",
        "The new dashboard is now available for your review.",
        "The new dashboard is ready. Take a look!",
      ],
      es: [
        "El nuevo panel está listo para su revisión.",
        "El nuevo panel ya está disponible para que lo revise.",
        "El nuevo panel ya está listo. ¡Échale un vistazo!",
      ],
      fr: [
        "Le nouveau tableau de bord est prêt pour la revue.",
        "Le nouveau tableau de bord est désormais disponible pour votre examen.",
        "Le nouveau tableau de bord est prêt. Jette un œil !",
      ],
      de: [
        "Das neue Dashboard steht zur Prüfung bereit.",
        "Das neue Dashboard steht Ihnen nun zur Prüfung zur Verfügung.",
        "Das neue Dashboard ist fertig. Schau mal rein!",
      ],
      ru: [
        "Новая панель управления готова к проверке.",
        "Новая панель управления доступна для вашей проверки.",
        "Новая панель готова. Посмотри!",
      ],
    },
  },
  {
    id: "review",
    label: "Code review",
    category: "Engineering",
    lines: {
      en: [
        "Please review the changes before we merge.",
        "Please review the proposed changes before we merge them.",
        "Could you check the changes before we merge?",
      ],
      es: [
        "Revisa los cambios antes de que los integremos.",
        "Le rogamos que revise los cambios propuestos antes de integrarlos.",
        "¿Les echas un vistazo a los cambios antes de integrarlos?",
      ],
      fr: [
        "Merci de vérifier les modifications avant la fusion.",
        "Veuillez examiner les modifications proposées avant leur fusion.",
        "Tu peux vérifier les changements avant qu’on les fusionne ?",
      ],
      de: [
        "Bitte prüfe die Änderungen vor dem Zusammenführen.",
        "Bitte prüfen Sie die vorgeschlagenen Änderungen, bevor wir sie zusammenführen.",
        "Schaust du dir die Änderungen kurz an, bevor wir sie zusammenführen?",
      ],
      ru: [
        "Проверь изменения перед слиянием.",
        "Пожалуйста, проверьте предложенные изменения перед слиянием.",
        "Глянешь правки перед слиянием?",
      ],
    },
  },
  {
    id: "handoff",
    label: "Team handoff",
    category: "Collaboration",
    lines: {
      en: [
        "I added the meeting notes to the shared document.",
        "I have added the meeting notes to the shared document for your reference.",
        "I put the meeting notes in our shared doc.",
      ],
      es: [
        "Añadí las notas de la reunión al documento compartido.",
        "He incorporado las notas de la reunión al documento compartido para su consulta.",
        "Dejé las notas de la reunión en nuestro documento.",
      ],
      fr: [
        "J’ai ajouté les notes de réunion au document partagé.",
        "J’ai ajouté le compte rendu de la réunion au document partagé pour votre consultation.",
        "J’ai mis les notes de la réunion dans notre doc partagé.",
      ],
      de: [
        "Ich habe die Besprechungsnotizen in das gemeinsame Dokument eingetragen.",
        "Ich habe die Besprechungsnotizen zu Ihrer Information in das gemeinsame Dokument aufgenommen.",
        "Die Notizen vom Treffen stehen jetzt in unserem gemeinsamen Dokument.",
      ],
      ru: [
        "Я добавил заметки со встречи в общий документ.",
        "Я внес заметки по итогам встречи в общий документ для вашего ознакомления.",
        "Заметки со встречи уже в нашем общем документе.",
      ],
    },
  },
];
