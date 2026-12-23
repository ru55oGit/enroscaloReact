export interface Translation {
  // Título de la pestaña del navegador + meta description — ver el efecto
  // que los aplica en LanguageContext.tsx. Sin esto, el <title> estático de
  // index.html (siempre en español) es lo único que ve cualquier crawler
  // que no espere a que React hidrate, aunque el visitante haya entrado
  // con ?lang=en (ej. el landing de una campaña de ads en EE.UU.).
  pageTitle: string;
  pageDescription: string;
  // Home page
  appTitle: string;
  tagline: string;
  howToPlay: string;
  lookAtGrid: string;
  findDifferent: string;
  clickQuickly: string;
  playButton: string;

  // Language selector
  selectLanguage: string;
  spanish: string;
  english: string;
  portuguese: string;
  french: string;
  german: string;

  // Levels page
  findEmoji: string;
  findDifferentEmoji: string;
  worldFlags: string;
  findFlagsDescription: string;
  moviesAndSeries: string;
  guessMoviesDescription: string;
  whatIsTitle: string;
  guessWhatDescription: string;

  // Menu
  home: string;
  findEmojiMenu: string;
  movies: string;
  flags: string;
  whatIs: string;
  language: string;

  // Game pages
  findDifferentEmoji2: string;
  findEmojiNotGroup: string;
  findFlagOf: string;
  guessCapitalNow: string;
  findEmojiNow: string;
  invalidLevel: string;

  // Success messages
  correct: string;
  excellent: string;
  nextScreen: string;
  itemNotFound: string;
  knowCapitals: string;

  // Exit confirmation popup
  confirmExit: string;
  loseProgress: string;
  cancel: string;
  confirm: string;

  // Game Over messages
  gameOverMovie: string;
  gameOverLives: string;
  tryAgain: string;
  studyGeography: string;
  tryAgainGeo: string;
  congratulations: string;
  completedAllScreens: string;
  clearProgress: string;

  // Rosco Home
  goodMorning: string;
  goodAfternoon: string;
  goodEvening: string;
  daysWithoutPlayingMessage: (days: number) => string;
  readyToPlay: string;
  weeklySection: string;
  statsSection: string;
  statsCorrect: string;
  statsWrong: string;
  statsPassed: string;
  categorySection: string;
  bestStreakSection: string;
  bestStreakWords: string;
  knowledgeProfile: string;
  topCategoryLabel: string;
  continueGame: string;
  viewResult: string;
  lockedDay: string;
  unlocksOn: string;
  bonusLocked: string;
  roscoOfThe: string;

  // Rosco status
  statusCompleted: string;
  statusInProgress: string;
  statusNotStarted: string;
  statusTimedOut: string;

  // Rosco game
  startGame: string;
  continueGameBtn: string;
  feedbackTimeout: string;
  feedbackPassed: string;
  feedbackCorrect: string;
  feedbackWrong: string;
  roscoCompleted: string;
  hitsLabel: string;
  pendingLabel: string;
  resultLabel: string;
  shareResultTitle: string;
  shareWhatsappLabel: string;
  shareFacebookLabel: string;
  privacyPolicyLink: string;
  shareResultPerfect: string;
  shareResultGreat: string;
  shareResultGood: string;
  shareResultLow: string;
  shareCtaPhrase: string;
  shareStreakLabel: (n: number) => string;
  backToHome: string;
  reloadTime: string;
  rewardedAdConfirmButton: string;
  rewardedAdSkipButton: string;
  rewardedAdWaitLabel: (seconds: number) => string;
  startsWith: string;
  contains: string;

  // Day names
  daySun: string;
  dayMon: string;
  dayTue: string;
  dayWed: string;
  dayThu: string;
  dayFri: string;
  daySat: string;

  removeAdsButton: string;
  removeAdsButtonBuying: string;

  // About / How to play sections
  aboutTitle: string;
  aboutText: string;
  howToPlayTitle: string;
  howToPlayText: string;
  faqTitle: string;
  faq: { q: string; a: string }[];
}

export const translations: Record<string, Translation> = {
  es: {
    appTitle: "Enroscado",
    pageTitle: "Enroscado — El juego del rosco diario en español, inglés y portugués",
    pageDescription: "Enroscado es el juego del rosco diario: adiviná una palabra por cada letra del abecedario (26 en total) usando la definición como pista. Jugá en español, inglés o portugués.",
    tagline: "pensá · respondé · ganá",
    howToPlay: "¿CÓMO JUGAR?",
    lookAtGrid: "Leé la pista",
    findDifferent: "Escribí la respuesta",
    clickQuickly: "Si no sabés: Pasapalabra",
    playButton: "JUGAR",
    selectLanguage: "Seleccionar idioma",
    spanish: "Español",
    english: "Inglés",
    portuguese: "Portugués",
    french: "Francés",
    german: "Alemán",
    findEmoji: "🤔 Encuentra el emoji",
    findDifferentEmoji: "¡Descubre cuál es el emoji diferente!",
    worldFlags: "🗺️ Banderas del Mundo",
    findFlagsDescription: "¡Encuentra las banderas de diferentes países!",
    moviesAndSeries: "🎬 Películas y Series",
    guessMoviesDescription: "¡Adivina las películas y series con emojis!",
    whatIsTitle: "🤔 ¿Qué es?",
    guessWhatDescription: "¡Adivina qué representa cada emoji!",
    home: "🏠 Inicio",
    findEmojiMenu: "🎮 Jugar",
    movies: "🎬 Películas",
    flags: "🚩 Banderas",
    whatIs: "❓ ¿Qué es?",
    language: "🌐 Idioma",
    findDifferentEmoji2: "Responde la palabra del rosco",
    findEmojiNotGroup: "Encuentra el Emoji que no pertenece al grupo",
    findFlagOf: "Encuentra la bandera de",
    guessCapitalNow: "Ahora adivina la capital...",
    findEmojiNow: "Ahora encuentra el emoji...",
    invalidLevel: "Error: Nivel no válido",
    itemNotFound: "Error: Item no encontrado",
    correct: "¡Acertaste!",
    excellent: "🎉 ¡Excelente!",
    nextScreen: "Pasando a las siguiente pantalla",
    knowCapitals: "🎉 ¡Conoces las capitales!",
    confirmExit: "¿Desea Salir?",
    loseProgress: "Se perderá el progreso actual del juego",
    cancel: "CANCELAR",
    confirm: "CONFIRMAR",
    gameOverMovie: "🌬️ ¡El telón se cerró!",
    gameOverLives: "💔 ¡Se acabaron las vidas!",
    tryAgain: "Volvamos a intentarlo...",
    studyGeography: "🗺️ ¡Hora de estudiar geografía!",
    tryAgainGeo: "Inténtalo de nuevo...",
    congratulations: "¡Felicitaciones!",
    completedAllScreens: "¡Completaste todas las pantallas!",
    clearProgress: "Borrar Progreso",
    goodMorning: "Buenos días ☀️",
    goodAfternoon: "Buenas tardes 🌤️",
    goodEvening: "Buenas noches 🌙",
    daysWithoutPlayingMessage: (days) => `hace ${days} días que no jugás`,
    readyToPlay: "¿Listo para jugar Enroscado? 😳",
    weeklySection: "Semanal",
    statsSection: "Estadísticas",
    statsCorrect: "Palabras Acertadas",
    statsWrong: "Palabras Erradas",
    statsPassed: "Palabras Pasadas",
    categorySection: "Por categoría",
    bestStreakSection: "Mejor racha",
    bestStreakWords: "palabras consecutivas",
    knowledgeProfile: "Tu perfil",
    topCategoryLabel: "Tu categoría más fuerte esta semana",
    continueGame: "CONTINUAR",
    viewResult: "VER RESULTADO",
    lockedDay: "BLOQUEADO",
    unlocksOn: "Se habilita el",
    bonusLocked: "Cuando tengas 10 correctas en cada día",
    roscoOfThe: "ROSCO DEL",
    statusCompleted: "Completado",
    statusInProgress: "En progreso",
    statusNotStarted: "Sin jugar",
    statusTimedOut: "Tiempo agotado",
    startGame: "Comenzar",
    continueGameBtn: "Continuar",
    feedbackTimeout: "Tiempo agotado",
    feedbackPassed: "Pasapalabra",
    feedbackCorrect: "Correcto",
    feedbackWrong: "Incorrecto. Era:",
    roscoCompleted: "Rosco completado",
    hitsLabel: "Aciertos",
    pendingLabel: "Pendientes",
    resultLabel: "Resultado",
    shareResultTitle: "Comparte tu resultado",
    shareWhatsappLabel: "Compartir por WhatsApp",
    shareFacebookLabel: "Compartir por Facebook",
    privacyPolicyLink: "Política de Privacidad",
    shareResultPerfect: "¡PERFECTO!",
    shareResultGreat: "¡Casi!",
    shareResultGood: "Bien ahí",
    shareResultLow: "Seguí intentando",
    shareCtaPhrase: "¿Te animás?",
    shareStreakLabel: (n) => `Racha: ${n}`,
    backToHome: "Volver al inicio",
    reloadTime: "Mirá un anuncio y sumá tiempo",
    rewardedAdConfirmButton: "Reclamar recompensa",
    rewardedAdSkipButton: "Cerrar",
    rewardedAdWaitLabel: (seconds) => `Esperá ${seconds}s...`,
    startsWith: "Comienza con",
    contains: "Contiene",
    daySun: "Domingo",
    dayMon: "Lunes",
    dayTue: "Martes",
    dayWed: "Miércoles",
    dayThu: "Jueves",
    dayFri: "Viernes",
    daySat: "Sábado",
    removeAdsButton: "Sacar los anuncios",
    removeAdsButtonBuying: "Redirigiendo a MercadoPago...",
    aboutTitle: "¿Qué es Enroscado?",
    aboutText: "Enroscado es un juego de vocabulario diario inspirado en el clásico rosco. Cada día aparece un nuevo rosco con 26 letras del abecedario — tenés que adivinar una palabra para cada letra usando la definición como pista. Jugá en español, inglés o portugués y poné a prueba tu conocimiento.",
    howToPlayTitle: "¿Cómo jugar?",
    howToPlayText: "Cada letra del rosco tiene una definición. Escribí la palabra que creés que corresponde y confirmala. Si acertás, la letra queda en verde. Si errás, queda en rojo. Podés pasar una letra y volver a ella más tarde. El objetivo es completar el rosco con la mayor cantidad de aciertos posibles. Un nuevo rosco aparece cada día, así que ¡volvé mañana!",
    faqTitle: "Preguntas frecuentes",
    faq: [
      { q: "¿Enroscado es gratis?", a: "Sí, jugar a Enroscado es completamente gratis. La app se sostiene con publicidad, nunca vas a tener que pagar para jugar." },
      { q: "¿Necesito crear una cuenta?", a: "No. Tu progreso y tus estadísticas se guardan en este dispositivo automáticamente, no hace falta registrarse ni iniciar sesión." },
      { q: "¿Cuánto tiempo tengo para completar el rosco?", a: "Tenés 3 minutos para el rosco completo de 26 letras. Podés pasar una letra en cualquier momento y volver a ella más tarde, mientras te quede tiempo." },
      { q: "¿Qué pasa si se me acaba el tiempo?", a: "La partida del día queda marcada como \"tiempo agotado\", con los aciertos que hayas logrado hasta ese momento." },
      { q: "¿Qué es el rosco bonus del sábado?", a: "Se desbloquea si completás los roscos de lunes a viernes con al menos 10 aciertos en cada uno." },
      { q: "¿En qué idiomas puedo jugar?", a: "Enroscado está disponible en español, inglés y portugués. Podés cambiar el idioma desde el selector de la parte de arriba de esta pantalla." },
    ],
  },

  en: {
    appTitle: "A-to-Z Showdown",
    pageTitle: "A-to-Z Showdown — The Daily Word Wheel Game",
    pageDescription: "A-to-Z Showdown is the daily word wheel: guess one word per letter of the alphabet (26 in total) using the clue given. Play in Spanish, English or Portuguese.",
    tagline: "The Alphabet Game",
    howToPlay: "HOW TO PLAY?",
    lookAtGrid: "Read the clue",
    findDifferent: "Type your answer",
    clickQuickly: "If needed: pass",
    playButton: "PLAY",
    selectLanguage: "Select language",
    spanish: "Spanish",
    english: "English",
    portuguese: "Portuguese",
    french: "French",
    german: "German",
    findEmoji: "🤔 Find the emoji",
    findDifferentEmoji: "Discover which emoji is different!",
    worldFlags: "🗺️ World Flags",
    findFlagsDescription: "Find the flags of different countries!",
    moviesAndSeries: "🎬 Movies and Series",
    guessMoviesDescription: "Guess the movies and series with emojis!",
    whatIsTitle: "🤔 What is?",
    guessWhatDescription: "Guess what each emoji represents!",
    home: "🏠 Home",
    findEmojiMenu: "🎮 Play",
    movies: "🎬 Movies",
    flags: "🚩 Flags",
    whatIs: "❓ What is?",
    language: "🌐 Language",
    findDifferentEmoji2: "Answer the Wheel word",
    findEmojiNotGroup: "Find the emoji that doesn't belong to the group",
    findFlagOf: "Find the flag of",
    guessCapitalNow: "Now guess the capital...",
    findEmojiNow: "Now find the emoji...",
    invalidLevel: "Error: Invalid level",
    itemNotFound: "Error: Item not found",
    correct: "You got it!",
    excellent: "🎉 Excellent!",
    nextScreen: "Moving to the next screen",
    knowCapitals: "🎉 You know the capitals!",
    confirmExit: "Do you want to exit?",
    loseProgress: "You will lose the current game progress",
    cancel: "CANCEL",
    confirm: "CONFIRM",
    gameOverMovie: "🌬️ The curtain fell!",
    gameOverLives: "💔 Lives are over!",
    tryAgain: "Let's try again...",
    studyGeography: "🗺️ Time to study geography!",
    tryAgainGeo: "Try again...",
    congratulations: "Congratulations!",
    completedAllScreens: "You completed all the screens!",
    clearProgress: "Clear Progress",
    goodMorning: "Good morning ☀️",
    goodAfternoon: "Good afternoon 🌤️",
    goodEvening: "Good evening 🌙",
    daysWithoutPlayingMessage: (days) => `it's been ${days} days since you last played`,
    readyToPlay: "Ready to play A-to-Z Showdown? 😳",
    weeklySection: "Weekly",
    statsSection: "Statistics",
    statsCorrect: "Correct Words",
    statsWrong: "Wrong Words",
    statsPassed: "Passed Words",
    categorySection: "By category",
    bestStreakSection: "Best streak",
    bestStreakWords: "consecutive words",
    knowledgeProfile: "Your profile",
    topCategoryLabel: "Your strongest category this week",
    continueGame: "CONTINUE",
    viewResult: "VIEW RESULT",
    lockedDay: "LOCKED",
    unlocksOn: "Unlocks on",
    bonusLocked: "Get 10 correct answers each day",
    roscoOfThe: "WHEEL OF",
    statusCompleted: "Completed",
    statusInProgress: "In progress",
    statusNotStarted: "Not played",
    statusTimedOut: "Time's up",
    startGame: "Start",
    continueGameBtn: "Continue",
    feedbackTimeout: "Time's up",
    feedbackPassed: "Pass",
    feedbackCorrect: "Correct!",
    feedbackWrong: "Wrong. It was:",
    roscoCompleted: "Wheel complete!",
    hitsLabel: "Correct",
    pendingLabel: "Pending",
    resultLabel: "Result",
    shareResultTitle: "Share your result",
    shareWhatsappLabel: "Share via WhatsApp",
    shareFacebookLabel: "Share via Facebook",
    privacyPolicyLink: "Privacy Policy",
    shareResultPerfect: "PERFECT!",
    shareResultGreat: "So close!",
    shareResultGood: "Nice one",
    shareResultLow: "Keep trying",
    shareCtaPhrase: "Ready to play?",
    shareStreakLabel: (n) => `Streak: ${n}`,
    backToHome: "Back to home",
    reloadTime: "Watch an ad and add time",
    rewardedAdConfirmButton: "Claim reward",
    rewardedAdSkipButton: "Close",
    rewardedAdWaitLabel: (seconds) => `Wait ${seconds}s...`,
    startsWith: "Starts with",
    contains: "Contains",
    daySun: "Sunday",
    dayMon: "Monday",
    dayTue: "Tuesday",
    dayWed: "Wednesday",
    dayThu: "Thursday",
    dayFri: "Friday",
    daySat: "Saturday",
    removeAdsButton: "Remove ads",
    removeAdsButtonBuying: "Redirecting to MercadoPago...",
    aboutTitle: "What is A-to-Z Showdown?",
    aboutText: "A-to-Z Showdown is a daily word wheel: a ring of letters from A to Z, one word to guess per letter. Every day a new wheel appears with 26 letters of the alphabet — you have to guess one word per letter using the definition as a clue. Play in Spanish, English or Portuguese and put your knowledge to the test.",
    howToPlayTitle: "How to play?",
    howToPlayText: "Each letter of the wheel has a definition. Type the word you think matches and confirm it. If you're right, the letter turns green. If you're wrong, it turns red. You can skip a letter and come back to it later. The goal is to complete the wheel with as many correct answers as possible. A new wheel appears every day, so come back tomorrow!",
    faqTitle: "Frequently asked questions",
    faq: [
      { q: "Is A-to-Z Showdown free?", a: "Yes, playing A-to-Z Showdown is completely free. The app runs on ads, so you'll never have to pay to play." },
      { q: "Do I need to create an account?", a: "No. Your progress and stats are saved automatically on this device — no sign-up or login required." },
      { q: "How much time do I have to complete the wheel?", a: "You get 3 minutes for the full 26-letter wheel. You can skip a letter at any point and come back to it later, as long as you still have time left." },
      { q: "What happens if I run out of time?", a: "That day's game is marked as \"timed out\", keeping the correct answers you managed to get up to that point." },
      { q: "What's the Saturday bonus wheel?", a: "It unlocks if you complete the Monday-to-Friday wheels with at least 10 correct answers each." },
      { q: "What languages can I play in?", a: "A-to-Z Showdown is available in Spanish, English and Portuguese. You can switch languages from the selector at the top of this screen." },
    ],
  },

  pt: {
    appTitle: "Rosca do Alfabeto",
    pageTitle: "Rosca do Alfabeto — O jogo do rosco diário em espanhol, inglês e português",
    pageDescription: "Rosca do Alfabeto é o jogo do rosco diário: adivinhe uma palavra para cada letra do alfabeto (26 no total) usando a definição como pista. Jogue em espanhol, inglês ou português.",
    tagline: "pense · responda · ganhe",
    howToPlay: "COMO JOGAR?",
    lookAtGrid: "Leia a dica",
    findDifferent: "Digite a resposta",
    clickQuickly: "Se nao souber: passe",
    playButton: "JOGAR",
    selectLanguage: "Selecionar idioma",
    spanish: "Espanhol",
    english: "Inglês",
    portuguese: "Português",
    french: "Francês",
    german: "Alemão",
    findEmoji: "🤔 Encontre o emoji",
    findDifferentEmoji: "Descubra qual emoji é diferente!",
    worldFlags: "🗺️ Bandeiras do Mundo",
    findFlagsDescription: "Encontre as bandeiras de diferentes países!",
    moviesAndSeries: "🎬 Filmes e Séries",
    guessMoviesDescription: "Adivinhe os filmes e séries com emojis!",
    whatIsTitle: "🤔 O que é?",
    guessWhatDescription: "Adivinhe o que cada emoji representa!",
    home: "🏠 Início",
    findEmojiMenu: "🎮 Jogar",
    movies: "🎬 Filmes",
    flags: "🚩 Bandeiras",
    whatIs: "❓ O que é?",
    language: "🌐 Idioma",
    findDifferentEmoji2: "Responda a palavra do rosco",
    findEmojiNotGroup: "Encontre o emoji que não pertence ao grupo",
    findFlagOf: "Encontre a bandeira de",
    guessCapitalNow: "Agora adivinhe a capital...",
    findEmojiNow: "Agora encontre o emoji...",
    invalidLevel: "Erro: Nível inválido",
    itemNotFound: "Erro: Item não encontrado",
    correct: "Você acertou!",
    excellent: "🎉 Excelente!",
    nextScreen: "Passando para a próxima tela",
    knowCapitals: "🎉 Você conhece as capitais!",
    confirmExit: "Deseja sair?",
    loseProgress: "Você perderá o progresso atual do jogo",
    cancel: "CANCELAR",
    confirm: "CONFIRMAR",
    gameOverMovie: "🌬️ A cortina caiu!",
    gameOverLives: "💔 As vidas acabaram!",
    tryAgain: "Vamos tentar novamente...",
    studyGeography: "🗺️ Hora de estudar geografia!",
    tryAgainGeo: "Tente novamente...",
    congratulations: "Parabéns!",
    completedAllScreens: "Você completou todas as telas!",
    clearProgress: "Limpar Progresso",
    goodMorning: "Bom dia ☀️",
    goodAfternoon: "Boa tarde 🌤️",
    goodEvening: "Boa noite 🌙",
    daysWithoutPlayingMessage: (days) => `faz ${days} dias que você não joga`,
    readyToPlay: "Pronto para jogar Rosca do Alfabeto? 😳",
    weeklySection: "Semanal",
    statsSection: "Estatísticas",
    statsCorrect: "Palavras Acertadas",
    statsWrong: "Palavras Erradas",
    statsPassed: "Palavras Puladas",
    categorySection: "Por categoria",
    bestStreakSection: "Melhor sequência",
    bestStreakWords: "palavras consecutivas",
    knowledgeProfile: "Seu perfil",
    topCategoryLabel: "Sua categoria mais forte esta semana",
    continueGame: "CONTINUAR",
    viewResult: "VER RESULTADO",
    lockedDay: "BLOQUEADO",
    unlocksOn: "Disponível em",
    bonusLocked: "Acerte 10 em cada dia",
    roscoOfThe: "ROSCO DE",
    statusCompleted: "Concluído",
    statusInProgress: "Em andamento",
    statusNotStarted: "Não jogado",
    statusTimedOut: "Tempo esgotado",
    startGame: "Começar",
    continueGameBtn: "Continuar",
    feedbackTimeout: "Tempo esgotado",
    feedbackPassed: "Passa a palavra",
    feedbackCorrect: "Correto!",
    feedbackWrong: "Incorreto. Era:",
    roscoCompleted: "Rosco concluído",
    hitsLabel: "Acertos",
    pendingLabel: "Pendentes",
    resultLabel: "Resultado",
    shareResultTitle: "Compartilhe seu resultado",
    shareWhatsappLabel: "Compartilhar pelo WhatsApp",
    shareFacebookLabel: "Compartilhar pelo Facebook",
    privacyPolicyLink: "Política de Privacidade",
    shareResultPerfect: "PERFEITO!",
    shareResultGreat: "Quase!",
    shareResultGood: "Mandou bem",
    shareResultLow: "Continue tentando",
    shareCtaPhrase: "Topa jogar?",
    shareStreakLabel: (n) => `Sequência: ${n}`,
    backToHome: "Voltar ao início",
    reloadTime: "Assista a um anúncio e some tempo",
    rewardedAdConfirmButton: "Resgatar recompensa",
    rewardedAdSkipButton: "Fechar",
    rewardedAdWaitLabel: (seconds) => `Espere ${seconds}s...`,
    startsWith: "Começa com",
    contains: "Contém",
    daySun: "Domingo",
    dayMon: "Segunda",
    dayTue: "Terça",
    dayWed: "Quarta",
    dayThu: "Quinta",
    dayFri: "Sexta",
    daySat: "Sábado",
    removeAdsButton: "Remover anúncios",
    removeAdsButtonBuying: "Redirecionando para o MercadoPago...",
    aboutTitle: "O que é Rosca do Alfabeto?",
    aboutText: "Rosca do Alfabeto é um jogo de vocabulário diário inspirado no clássico rosco. Todos os dias aparece um novo rosco com 26 letras do alfabeto — você precisa adivinhar uma palavra por letra usando a definição como pista. Jogue em espanhol, inglês ou português e teste seus conhecimentos.",
    howToPlayTitle: "Como jogar?",
    howToPlayText: "Cada letra do rosco tem uma definição. Digite a palavra que acha que corresponde e confirme. Se acertar, a letra fica verde. Se errar, fica vermelha. Você pode pular uma letra e voltar a ela mais tarde. O objetivo é completar o rosco com o maior número de acertos possível. Um novo rosco aparece todos os dias, então volte amanhã!",
    faqTitle: "Perguntas frequentes",
    faq: [
      { q: "Rosca do Alfabeto é grátis?", a: "Sim, jogar Rosca do Alfabeto é totalmente grátis. O app se sustenta com publicidade, você nunca vai precisar pagar para jogar." },
      { q: "Preciso criar uma conta?", a: "Não. Seu progresso e suas estatísticas são salvos automaticamente neste dispositivo, não precisa se cadastrar nem fazer login." },
      { q: "Quanto tempo eu tenho para completar o rosco?", a: "Você tem 3 minutos para o rosco completo de 26 letras. Pode pular uma letra em qualquer momento e voltar a ela mais tarde, enquanto ainda tiver tempo." },
      { q: "O que acontece se o tempo acabar?", a: "A partida do dia fica marcada como \"tempo esgotado\", com os acertos que você conseguiu até aquele momento." },
      { q: "O que é o rosco bônus de sábado?", a: "Ele é desbloqueado se você completar os roscos de segunda a sexta com pelo menos 10 acertos em cada um." },
      { q: "Em quais idiomas posso jogar?", a: "Rosca do Alfabeto está disponível em espanhol, inglês e português. Você pode trocar o idioma no seletor na parte de cima desta tela." },
    ],
  },

  fr: {
    appTitle: "Enroscado",
    pageTitle: "Enroscado — Le jeu du rosco quotidien en espagnol, anglais et portugais",
    pageDescription: "Enroscado est le jeu du rosco quotidien : devinez un mot par lettre de l'alphabet (26 au total) à l'aide de la définition. Jouez en espagnol, anglais ou portugais.",
    tagline: "En toutes lettres",
    howToPlay: "COMMENT JOUER?",
    lookAtGrid: "Lisez l'indice",
    findDifferent: "Ecrivez la reponse",
    clickQuickly: "Si besoin: passez",
    playButton: "JOUER",
    selectLanguage: "Sélectionner la langue",
    spanish: "Espagnol",
    english: "Anglais",
    portuguese: "Portugais",
    french: "Français",
    german: "Allemand",
    findEmoji: "🤔 Trouvez l'emoji",
    findDifferentEmoji: "Découvrez quel emoji est différent!",
    worldFlags: "🗺️ Drapeaux du Monde",
    findFlagsDescription: "Trouvez les drapeaux de différents pays!",
    moviesAndSeries: "🎬 Films et Séries",
    guessMoviesDescription: "Devinez les films et séries avec des emojis!",
    whatIsTitle: "🤔 Qu'est-ce que?",
    guessWhatDescription: "Devinez ce que chaque emoji représente!",
    home: "🏠 Accueil",
    findEmojiMenu: "🎮 Jouer",
    movies: "🎬 Films",
    flags: "🚩 Drapeaux",
    whatIs: "❓ Qu'est-ce que?",
    language: "🌐 Langue",
    findDifferentEmoji2: "Repondez au mot du rosco",
    findEmojiNotGroup: "Trouvez l'emoji qui n'appartient pas au groupe",
    findFlagOf: "Trouvez le drapeau de",
    guessCapitalNow: "Maintenant devinez la capitale...",
    findEmojiNow: "Maintenant trouvez l'emoji...",
    invalidLevel: "Erreur: Niveau invalide",
    itemNotFound: "Erreur: Élément non trouvé",
    correct: "Vous avez réussi!",
    excellent: "🎉 Excellent!",
    nextScreen: "Passage à l'écran suivant",
    knowCapitals: "🎉 Vous connaissez les capitales!",
    confirmExit: "Voulez-vous quitter?",
    loseProgress: "Vous perdrez la progression actuelle du jeu",
    cancel: "ANNULER",
    confirm: "CONFIRMER",
    gameOverMovie: "🌬️ Le rideau est tombé!",
    gameOverLives: "💔 Les vies sont finies!",
    tryAgain: "Essayons encore...",
    studyGeography: "🗺️ Il est temps d'étudier la géographie!",
    tryAgainGeo: "Essayez encore...",
    congratulations: "Félicitations!",
    completedAllScreens: "Vous avez terminé tous les écrans!",
    clearProgress: "Effacer Progression",
    goodMorning: "Bonjour ☀️",
    goodAfternoon: "Bon après-midi 🌤️",
    goodEvening: "Bonsoir 🌙",
    daysWithoutPlayingMessage: (days) => `ça fait ${days} jours que tu n'as pas joué`,
    readyToPlay: "Prêt à jouer à Enroscado? 😳",
    weeklySection: "Hebdomadaire",
    statsSection: "Statistiques",
    statsCorrect: "Mots Réussis",
    statsWrong: "Mots Ratés",
    statsPassed: "Mots Passés",
    categorySection: "Par catégorie",
    bestStreakSection: "Meilleure série",
    bestStreakWords: "mots consécutifs",
    knowledgeProfile: "Ton profil",
    topCategoryLabel: "Ta catégorie la plus forte cette semaine",
    continueGame: "CONTINUER",
    viewResult: "VOIR RÉSULTAT",
    lockedDay: "VERROUILLÉ",
    unlocksOn: "Disponible le",
    bonusLocked: "10 bonnes réponses par jour",
    roscoOfThe: "ROSCO DU",
    statusCompleted: "Complété",
    statusInProgress: "En cours",
    statusNotStarted: "Non joué",
    statusTimedOut: "Temps écoulé",
    startGame: "Commencer",
    continueGameBtn: "Continuer",
    feedbackTimeout: "Temps écoulé",
    feedbackPassed: "Passez le mot",
    feedbackCorrect: "Correct!",
    feedbackWrong: "Incorrect. C'était:",
    roscoCompleted: "Rosco complété",
    hitsLabel: "Bons réponses",
    pendingLabel: "En attente",
    resultLabel: "Résultat",
    shareResultTitle: "Partage ton résultat",
    shareWhatsappLabel: "Partager via WhatsApp",
    shareFacebookLabel: "Partager via Facebook",
    privacyPolicyLink: "Politique de confidentialité",
    shareResultPerfect: "PARFAIT !",
    shareResultGreat: "Presque !",
    shareResultGood: "Pas mal",
    shareResultLow: "Continue d'essayer",
    shareCtaPhrase: "Envie de jouer ?",
    shareStreakLabel: (n) => `Série : ${n}`,
    backToHome: "Retour à l'accueil",
    reloadTime: "Regarde une pub et ajoute du temps",
    rewardedAdConfirmButton: "Réclamer la récompense",
    rewardedAdSkipButton: "Fermer",
    rewardedAdWaitLabel: (seconds) => `Attends ${seconds}s...`,
    startsWith: "Commence par",
    contains: "Contient",
    daySun: "Dimanche",
    dayMon: "Lundi",
    dayTue: "Mardi",
    dayWed: "Mercredi",
    dayThu: "Jeudi",
    dayFri: "Vendredi",
    daySat: "Samedi",
    removeAdsButton: "Retirer les publicités",
    removeAdsButtonBuying: "Redirection vers MercadoPago...",
    aboutTitle: "Qu'est-ce qu'Enroscado ?",
    aboutText: "Enroscado est un jeu de vocabulaire quotidien inspiré du classique rosco. Chaque jour, un nouveau rosco apparaît avec 26 lettres de l'alphabet — vous devez deviner un mot par lettre en utilisant la définition comme indice. Jouez en espagnol, anglais ou portugais et testez vos connaissances.",
    howToPlayTitle: "Comment jouer ?",
    howToPlayText: "Chaque lettre du rosco a une définition. Tapez le mot que vous pensez correspondre et confirmez. Si vous avez raison, la lettre devient verte. Si vous avez tort, elle devient rouge. Vous pouvez passer une lettre et y revenir plus tard. L'objectif est de compléter le rosco avec le maximum de bonnes réponses. Un nouveau rosco apparaît chaque jour, alors revenez demain !",
    faqTitle: "Questions fréquentes",
    faq: [
      { q: "Enroscado est-il gratuit ?", a: "Oui, jouer à Enroscado est entièrement gratuit. L'application vit de la publicité, vous n'aurez jamais à payer pour jouer." },
      { q: "Dois-je créer un compte ?", a: "Non. Votre progression et vos statistiques sont enregistrées automatiquement sur cet appareil, pas besoin de vous inscrire ni de vous connecter." },
      { q: "Combien de temps ai-je pour compléter le rosco ?", a: "Vous avez 3 minutes pour le rosco complet de 26 lettres. Vous pouvez passer une lettre à tout moment et y revenir plus tard, tant qu'il vous reste du temps." },
      { q: "Que se passe-t-il si le temps est écoulé ?", a: "La partie du jour est marquée comme \"temps écoulé\", avec les bonnes réponses obtenues jusqu'à ce moment-là." },
      { q: "Qu'est-ce que le rosco bonus du samedi ?", a: "Il se débloque si vous complétez les roscos du lundi au vendredi avec au moins 10 bonnes réponses chacun." },
      { q: "Dans quelles langues puis-je jouer ?", a: "Enroscado est disponible en espagnol, anglais et portugais. Vous pouvez changer de langue depuis le sélecteur en haut de cet écran." },
    ],
  },

  de: {
    appTitle: "Enroscado",
    pageTitle: "Enroscado — Das tägliche Rosco-Spiel auf Spanisch, Englisch und Portugiesisch",
    pageDescription: "Enroscado ist das tägliche Rosco-Spiel: errate pro Buchstaben des Alphabets (26 insgesamt) ein Wort anhand der Definition. Spiele auf Spanisch, Englisch oder Portugiesisch.",
    tagline: "Buchstaben Battle",
    howToPlay: "WIE SPIELEN?",
    lookAtGrid: "Lies den Hinweis",
    findDifferent: "Schreib die Antwort",
    clickQuickly: "Wenn du nicht weißt: Weiter",
    playButton: "SPIELEN",
    selectLanguage: "Sprache auswählen",
    spanish: "Spanisch",
    english: "Englisch",
    portuguese: "Portugiesisch",
    french: "Französisch",
    german: "Deutsch",
    findEmoji: "🤔 Finde das Emoji",
    findDifferentEmoji: "Entdecke, welches Emoji anders ist!",
    worldFlags: "🗺️ Weltflaggen",
    findFlagsDescription: "Finde die Flaggen verschiedener Länder!",
    moviesAndSeries: "🎬 Filme und Serien",
    guessMoviesDescription: "Errate Filme und Serien mit Emojis!",
    whatIsTitle: "🤔 Was ist das?",
    guessWhatDescription: "Errate, was jedes Emoji darstellt!",
    home: "🏠 Startseite",
    findEmojiMenu: "🎮 Spielen",
    movies: "🎬 Filme",
    flags: "🚩 Flaggen",
    whatIs: "❓ Was ist das?",
    language: "🌐 Sprache",
    findDifferentEmoji2: "Beantworte das Rosco-Wort",
    findEmojiNotGroup: "Finde das Emoji, das nicht zur Gruppe gehört",
    findFlagOf: "Finde die Flagge von",
    guessCapitalNow: "Rate jetzt die Hauptstadt...",
    findEmojiNow: "Finde jetzt das Emoji...",
    invalidLevel: "Fehler: Ungültige Stufe",
    itemNotFound: "Fehler: Element nicht gefunden",
    correct: "Richtig!",
    excellent: "🎉 Ausgezeichnet!",
    nextScreen: "Weiter zum nächsten Bildschirm",
    knowCapitals: "🎉 Du kennst die Hauptstädte!",
    confirmExit: "Möchtest du beenden?",
    loseProgress: "Der aktuelle Spielfortschritt geht verloren",
    cancel: "ABBRECHEN",
    confirm: "BESTÄTIGEN",
    gameOverMovie: "🌬️ Der Vorhang ist gefallen!",
    gameOverLives: "💔 Keine Leben mehr!",
    tryAgain: "Versuchen wir es nochmal...",
    studyGeography: "🗺️ Zeit, Geografie zu lernen!",
    tryAgainGeo: "Versuche es nochmal...",
    congratulations: "Glückwunsch!",
    completedAllScreens: "Du hast alle Bildschirme abgeschlossen!",
    clearProgress: "Fortschritt löschen",
    goodMorning: "Guten Morgen ☀️",
    goodAfternoon: "Guten Tag 🌤️",
    goodEvening: "Guten Abend 🌙",
    daysWithoutPlayingMessage: (days) => `du hast seit ${days} Tagen nicht gespielt`,
    readyToPlay: "Bereit, Enroscado zu spielen? 😳",
    weeklySection: "Wöchentlich",
    statsSection: "Statistiken",
    statsCorrect: "Richtige Wörter",
    statsWrong: "Falsche Wörter",
    statsPassed: "Übersprungene Wörter",
    categorySection: "Nach Kategorie",
    bestStreakSection: "Beste Serie",
    bestStreakWords: "aufeinanderfolgende Wörter",
    knowledgeProfile: "Dein Profil",
    topCategoryLabel: "Deine stärkste Kategorie diese Woche",
    continueGame: "WEITER",
    viewResult: "ERGEBNIS SEHEN",
    lockedDay: "GESPERRT",
    unlocksOn: "Verfügbar ab",
    bonusLocked: "10 richtige Antworten pro Tag",
    roscoOfThe: "ROSCO VOM",
    statusCompleted: "Abgeschlossen",
    statusInProgress: "In Bearbeitung",
    statusNotStarted: "Nicht gespielt",
    statusTimedOut: "Zeit abgelaufen",
    startGame: "Starten",
    continueGameBtn: "Weiter",
    feedbackTimeout: "Zeit abgelaufen",
    feedbackPassed: "Weiter",
    feedbackCorrect: "Richtig!",
    feedbackWrong: "Falsch. Es war:",
    roscoCompleted: "Rosco abgeschlossen",
    hitsLabel: "Treffer",
    pendingLabel: "Ausstehend",
    resultLabel: "Ergebnis",
    shareResultTitle: "Teile dein Ergebnis",
    shareWhatsappLabel: "Über WhatsApp teilen",
    shareFacebookLabel: "Über Facebook teilen",
    privacyPolicyLink: "Datenschutzerklärung",
    shareResultPerfect: "PERFEKT!",
    shareResultGreat: "Fast geschafft!",
    shareResultGood: "Gut gemacht",
    shareResultLow: "Weiter versuchen",
    shareCtaPhrase: "Lust zu spielen?",
    shareStreakLabel: (n) => `Serie: ${n}`,
    backToHome: "Zurück zum Start",
    reloadTime: "Sieh dir eine Werbung an und bekomme mehr Zeit",
    rewardedAdConfirmButton: "Belohnung einlösen",
    rewardedAdSkipButton: "Schließen",
    rewardedAdWaitLabel: (seconds) => `Warte ${seconds}s...`,
    startsWith: "Beginnt mit",
    contains: "Enthält",
    daySun: "Sonntag",
    dayMon: "Montag",
    dayTue: "Dienstag",
    dayWed: "Mittwoch",
    dayThu: "Donnerstag",
    dayFri: "Freitag",
    daySat: "Samstag",
    removeAdsButton: "Werbung entfernen",
    removeAdsButtonBuying: "Weiterleitung zu MercadoPago...",
    aboutTitle: "Was ist Enroscado?",
    aboutText: "Enroscado ist ein tägliches Vokabelspiel, inspiriert vom klassischen Rosco. Jeden Tag erscheint ein neuer Rosco mit 26 Buchstaben des Alphabets — du musst pro Buchstabe ein Wort erraten, wobei die Definition als Hinweis dient. Spiele auf Spanisch, Englisch oder Portugiesisch und teste dein Wissen.",
    howToPlayTitle: "Wie spielt man?",
    howToPlayText: "Jeder Buchstabe des Roscos hat eine Definition. Tippe das Wort ein, das du für richtig hältst, und bestätige es. Wenn du richtig liegst, wird der Buchstabe grün. Wenn du falsch liegst, wird er rot. Du kannst einen Buchstaben überspringen und später zurückkehren. Das Ziel ist es, den Rosco mit so vielen richtigen Antworten wie möglich abzuschließen. Jeden Tag erscheint ein neuer Rosco — also komm morgen wieder!",
    faqTitle: "Häufig gestellte Fragen",
    faq: [
      { q: "Ist Enroscado kostenlos?", a: "Ja, Enroscado zu spielen ist komplett kostenlos. Die App finanziert sich über Werbung, du musst nie bezahlen, um zu spielen." },
      { q: "Muss ich ein Konto erstellen?", a: "Nein. Dein Fortschritt und deine Statistiken werden automatisch auf diesem Gerät gespeichert, keine Anmeldung nötig." },
      { q: "Wie viel Zeit habe ich, um den Rosco zu vervollständigen?", a: "Du hast 3 Minuten für den kompletten Rosco mit 26 Buchstaben. Du kannst jederzeit einen Buchstaben überspringen und später zurückkehren, solange dir noch Zeit bleibt." },
      { q: "Was passiert, wenn die Zeit abläuft?", a: "Die Partie des Tages wird als \"Zeit abgelaufen\" markiert, mit den richtigen Antworten, die du bis zu diesem Zeitpunkt erreicht hast." },
      { q: "Was ist der Samstags-Bonus-Rosco?", a: "Er wird freigeschaltet, wenn du die Roscos von Montag bis Freitag mit jeweils mindestens 10 richtigen Antworten abschließt." },
      { q: "In welchen Sprachen kann ich spielen?", a: "Enroscado ist auf Spanisch, Englisch und Portugiesisch verfügbar. Du kannst die Sprache oben auf diesem Bildschirm wechseln." },
    ],
  },
};

export type SupportedLanguage = "es" | "en" | "pt" | "fr" | "de";

export const getLanguageByCountry = (
  countryCode: string,
): SupportedLanguage => {
  const languageMap: Record<string, SupportedLanguage> = {
    // Spanish speaking countries
    AR: "es",
    MX: "es",
    CO: "es",
    PE: "es",
    CL: "es",
    VE: "es",
    BO: "es",
    PY: "es",
    UY: "es",
    ES: "es",
    EC: "es",
    GT: "es",
    HN: "es",
    SV: "es",
    NI: "es",
    CR: "es",
    PA: "es",
    DO: "es",
    CU: "es",

    // German speaking countries
    DE: "de",
    AT: "de",
    LI: "de",

    // Portuguese speaking countries
    BR: "pt",
    PT: "pt",
    AO: "pt",
    MZ: "pt",
    GW: "pt",
    CV: "pt",
    ST: "pt",
    TL: "pt",

    // French speaking countries
    FR: "fr",
    BE: "fr",
    CH: "fr",
    LU: "fr",
    MC: "fr",
    SN: "fr",
    CI: "fr",
    ML: "fr",
    BF: "fr",
    NE: "fr",
    TD: "fr",
    CF: "fr",
    CG: "fr",
    CD: "fr",
    GA: "fr",
    CM: "fr",
    DJ: "fr",
    KM: "fr",
    MG: "fr",
    SC: "fr",
    VU: "fr",
    NC: "fr",
    PF: "fr",

    // English speaking countries (fallback for others)
    US: "en",
    GB: "en",
    AU: "en",
    CA: "en",
    IE: "en",
    NZ: "en",
    ZA: "en",
    IN: "en",
    SG: "en",
    MY: "en",
    PH: "en",
    NG: "en",
    KE: "en",
    GH: "en",
    UG: "en",
  };

  return languageMap[countryCode] || "en";
};
