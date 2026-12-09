(() => {
  "use strict";

  // =========================================================================
  // 15 Domande Ufficiali - Road to Avengers: Doomsday (11-25 Dicembre 2026)
  // =========================================================================
  const QUESTIONS = [
    {
      day: 1,
      unlockDate: "2026-12-11",
      question:
        "Durante il Furto del Tempo in Avengers: Endgame, Steve Rogers e Tony Stark viaggiano indietro nel tempo fino al 1970 per recuperare il Tesseract e le Particelle Pym. In quale giorno e mese esatto del 1970 atterrano a Camp Lehigh nel New Jersey?",
      options: [
        "7 aprile 1970",
        "4 luglio 1970",
        "16 dicembre 1970",
        "28 agosto 1970",
        "10 maggio 1970"
      ],
      correctIndex: 0,
      explanation:
        "Il display sul polso di Tony Stark mostra la data 04-07-1970 (formato americano mese/giorno: 7 aprile 1970)."
    },
    {
      day: 2,
      unlockDate: "2026-12-12",
      question:
        "Nel 2014 alternativo su Morag, Nebula viene catturata dalla nave Santuario II di Thanos e i suoi ricordi si sincronizzano tramite la rete neurale con quelli della Nebula del 2023. Quale codice di sistema/rete viene mostrato sullo schermo olografico mentre la memoria della Nebula del 2023 inizia a proiettare gli eventi futuri?",
      options: [
        "Conflitto di rete - Sincronizzazione memoria compartimentata",
        "Errore protocollo Thanos-Prime 838",
        "Sovraccarico sinaptico del Regno Quantico",
        "Accesso non autorizzato alla rete Kree",
        "Interferenza temporale della TVA rilevata"
      ],
      correctIndex: 0,
      explanation:
        "Le due Nebula condividono lo stesso identico impianto cibernetico e la rete neurale entra in conflitto sincronizzando automaticamente i file di memoria."
    },
    {
      day: 3,
      unlockDate: "2026-12-13",
      question:
        "Prima di partire per il Furto del Tempo, Scott Lang spiega che hanno abbastanza Particelle Pym per un viaggio di andata e ritorno a testa più due viaggi di prova. Per quale motivo Clint Barton viene scelto per effettuare il primo e unico viaggio di prova nel Regno Quantico?",
      options: [
        "Perché aveva già subito effetti collaterali dal Regno Quantico",
        "Perché a differenza degli altri aveva perso tutta la sua famiglia nel Blip e non aveva più nulla da perdere",
        "Perché era l'unico abbastanza leggero per la tuta prototipo di Tony Stark",
        "Perché conosceva già le coordinate spaziali di Morag e Vormir",
        "Perché Bruce Banner temeva che i raggi gamma alterassero il flusso temporale"
      ],
      correctIndex: 1,
      explanation:
        "Clint si offre volontario subito dopo che Natasha lo rintraccia a Tokyo: avendo perso moglie e figli nel Blip, non ha paura di rischiare la vita nel test."
    },
    {
      day: 4,
      unlockDate: "2026-12-14",
      question:
        "In Doctor Strange nel Multiverso della Follia, Reed Richards (Terra-838) spiega cos'è un'Incursione. Secondo le sue esatte parole, cosa provoca la collisione fatale tra due universi?",
      options: [
        "L'uso prolungato del Regno Quantico per viaggiare indietro nel tempo",
        "Un'impronta troppo profonda lasciata da un viaggiatore in un universo non suo, che erode il confine tra le realtà",
        "La distruzione simultanea di tutte le Gemme dell'Infinito in una linea temporale",
        "L'apertura di più portali Sling Ring nello stesso punto geografico",
        "Il risveglio di un Celestiale prima della Emersione"
      ],
      correctIndex: 1,
      explanation:
        "Reed spiega che più grande è l'impronta lasciata nell'universo visitato, maggiore è il rischio che i confini tra le due realtà collassino."
    },
    {
      day: 5,
      unlockDate: "2026-12-15",
      question:
        "In The Fantastic Four: First Steps, la squadra opera in una realtà retro-futuristica separata dalla linea temporale principale Terra-616. Quale numero ufficiale ha ricevuto l'universo dei Fantastici Quattro nel canone Marvel Studios?",
      options: [
        "Terra-828",
        "Terra-838",
        "Terra-10005",
        "Terra-199999",
        "Terra-616B"
      ],
      correctIndex: 0,
      explanation:
        "Terra-828, omaggio alla data di nascita del co-creatore Jack Kirby (28 agosto / 8-28)."
    },
    {
      day: 6,
      unlockDate: "2026-12-16",
      question:
        "In Deadpool & Wolverine, Mr. Paradox vuole accelerare la distruzione di Terra-10005 senza aspettare migliaia di anni dopo la morte del suo 'Essere Ancora' (Logan). Come si chiama il macchinario alimentato da materia e antimateria che usa per polverizzare la linea temporale?",
      options: [
        "Il Telaio Temporale (Temporal Loom)",
        "Il Disintegratore Cronologico (Time Ripper)",
        "Il Nullificatore Quantico (Quantum Nullifier)",
        "La Carica di Reset (Reset Charge)",
        "Il Falciatore di Rami (Branch Pruner)"
      ],
      correctIndex: 1,
      explanation:
        "Il Time Ripper, progettato per distruggere istantaneamente intere linee temporali."
    },
    {
      day: 7,
      unlockDate: "2026-12-17",
      question:
        "Alla fine di The Marvels, Monica Rambeau si risveglia in un'infermeria di un universo parallelo accanto a Binary e al Dottor Hank McCoy (Bestia). Quale dettaglio rivela Bestia sul professor Charles Xavier in quella scena?",
      options: [
        "Che Charles è scomparso da anni dopo l'incidente di Westchester",
        "Che Charles ha appena chiesto un aggiornamento sulla misteriosa visitatrice proveniente da una realtà designata '616'",
        "Che Charles è morto a causa di un'Incursione causata da Wanda Maximoff",
        "Che Charles sta assemblando gli Illuminati per invadere Terra-616",
        "Che Charles ha perso i suoi poteri telepatici dopo il Blip"
      ],
      correctIndex: 1,
      explanation:
        "Bestia dichiara testualmente: 'Charles ha chiesto un aggiornamento... da una realtà parallela alla nostra. L'ha designata 616'."
    },
    {
      day: 8,
      unlockDate: "2026-12-18",
      question:
        "Dopo anni di ipotesi su Oscorp o il Baxter Building, in Thunderbolts* viene finalmente confermato chi ha acquistato la ex Avengers Tower da Tony Stark in Spider-Man: Homecoming. Chi è il proprietario?",
      options: [
        "Valentina Allegra de Fontaine (tramite la holding OXE)",
        "Wilson Fisk (Kingpin)",
        "Sharon Carter (Power Broker)",
        "Everett Ross",
        "Sonny Burch"
      ],
      correctIndex: 0,
      explanation:
        "Valentina Allegra de Fontaine l'ha acquistata tramite OXE Group, trasformandola nella Watchtower."
    },
    {
      day: 9,
      unlockDate: "2026-12-19",
      question:
        "In Captain America: Brave New World, da dove viene estratto per la prima volta nell'MCU il prezioso Adamantio, scatenando una crisi geopolitica internazionale?",
      options: [
        "Dalle miniere segrete sotto il Wakanda",
        "Dal corpo pietrificato del Celestiale Tiamut nell'Oceano Indiano",
        "Dai rottami della nave Santuario II di Thanos",
        "Da un asteroide caduto a Sokovia prima del 2015",
        "Dal sottosuolo di Madripoor"
      ],
      correctIndex: 1,
      explanation:
        "L'Adamantio viene scoperto all'interno del corpo pietrificato del Celestiale Tiamut, emerso nell'Oceano Indiano in Eternals."
    },
    {
      day: 10,
      unlockDate: "2026-12-20",
      question:
        "Quando Doctor Strange affronta Sinister Strange nel Sanctum Sanctorum di un universo devastato da un'Incursione, i due combattono lanciandosi note musicali fisiche. Quali due composizioni classiche si scontrano in quella scena?",
      options: [
        "La Sinfonia n. 5 di Beethoven contro la Toccata e fuga in re minore di Bach",
        "La Cavalcata delle Valchirie di Wagner contro il Requiem di Mozart",
        "La Primavera di Vivaldi contro il Boléro di Ravel",
        "Il Clair de Lune di Debussy contro la Sinfonia n. 9 di Beethoven",
        "La Danza macabra di Saint-Saëns contro Nella grotta del re della montagna di Grieg"
      ],
      correctIndex: 0,
      explanation:
        "Sinister Strange usa la Toccata e fuga in re minore di Bach, mentre Doctor Strange risponde con la Quinta Sinfonia di Beethoven."
    },
    {
      day: 11,
      unlockDate: "2026-12-21",
      question:
        "Nell'episodio finale della seconda stagione di Loki, dopo aver distrutto il Telaio Temporale della TVA che non riusciva a contenere l'espansione del Multiverso, cosa fa Loki per salvare tutte le linee temporali?",
      options: [
        "Usa la sua magia per infondere vita nei rami temporali morti, intrecciandoli a forma di Yggdrasil e sedendosi sul trono alla Fine del Tempo",
        "Riavvia Colui Che Rimane restituendogli il controllo della Cittadella",
        "Trasferisce tutte le linee temporali all'interno del Regno Quantico",
        "Sacrifica Sylvie per sigillare l'origine del tempo",
        "Chiude la TVA e lascia che le linee temporali si distruggano a vicenda"
      ],
      correctIndex: 0,
      explanation:
        "Loki diventa il nuovo custode eterno del Multiverso, tenendo insieme le linee temporali a forma di Yggdrasil."
    },
    {
      day: 12,
      unlockDate: "2026-12-22",
      question:
        "Nella scena mid-credits di Shang-Chi e la Leggenda dei Dieci Anelli, Wong, Bruce Banner e Carol Danvers analizzano i Dieci Anelli. Cosa scoprono di inquietante riguardo ai manufatti?",
      options: [
        "Che sono fatti di Vibranio proveniente da un altro universo",
        "Che hanno più di mille anni e stanno trasmettendo un segnale verso un luogo sconosciuto nello spazio",
        "Che contengono frammenti della Gemma dello Spazio",
        "Che sono stati forgiati dai nani di Nidavellir per Thanos",
        "Che si stanno lentamente sgretolando dopo la morte di Wenwu"
      ],
      correctIndex: 1,
      explanation:
        "Banner scopre che gli Anelli sono molto più antichi di mille anni e agiscono come un faro che invia un segnale verso l'ignoto."
    },
    {
      day: 13,
      unlockDate: "2026-12-23",
      question:
        "Nel flashback mostrato dagli Illuminati su Terra-838 in Multiverse of Madness, perché Black Bolt giustizia il loro Stephen Strange su Titano subito dopo la sconfitta di Thanos?",
      options: [
        "Perché Strange aveva stretto un'alleanza segreta con Thanos",
        "Perché Strange aveva usato il Darkhold per fare dreamwalking, causando l'Incursione e la distruzione di un intero universo parallelo",
        "Perché Strange voleva tenersi tutte le Gemme dell'Infinito per governare Terra-838",
        "Perché Strange aveva aperto un portale verso la Dimensione Oscura",
        "Perché Strange era stato corrotto da Scarlet Witch"
      ],
      correctIndex: 1,
      explanation:
        "Il dreamwalking prolungato di Strange-838 ha provocato un'Incursione che ha annientato un'intera realtà parallela."
    },
    {
      day: 14,
      unlockDate: "2026-12-24",
      question:
        "Sul palco del San Diego Comic-Con 2024, come è stato presentato ufficialmente Robert Downey Jr. prima di togliersi la maschera e rivelarsi come il nuovo Victor von Doom di Avengers: Doomsday?",
      options: [
        "Circondato da decine di figuranti incappucciati con maschere di Dottor Destino e mantelli verde scuro",
        "Indossando l'armatura Mark I di Iron Man riverniciata di verde",
        "Accompagnato da tutto il cast dei Fantastici Quattro in costume",
        "Proiettando un ologramma di Tony Stark che si trasformava in Doom",
        "Scendendo dall'alto su un trono volante di Latveria"
      ],
      correctIndex: 0,
      explanation:
        "È apparso al centro di una schiera di figure incappucciate vestite di verde con la celebre maschera metallica di Doom."
    },
    {
      day: 15,
      unlockDate: "2026-12-25",
      question:
        "Alla fine del film Thunderbolts*, Valentina Allegra de Fontaine organizza una conferenza stampa a sorpresa per presentare ufficialmente la squadra al mondo. Con quale nome viene rivelato il significato dell'asterisco nel titolo?",
      options: [
        "I Nuovi Vendicatori (The New Avengers)",
        "I Vendicatori Oscuri (The Dark Avengers)",
        "Gli Vendicatori della Costa Ovest (West Coast Avengers)",
        "I Vendicatori Segreti (Secret Avengers)",
        "I Difensori della Terra (Earth's Defenders)"
      ],
      correctIndex: 0,
      explanation:
        "Valentina li annuncia a sorpresa come 'The New Avengers', scatenando anche una disputa sul copyright del nome con Sam Wilson."
    }
  ];

  // =========================================================================
  // Costanti & Stato Applicazione
  // =========================================================================
  const OPTION_LETTERS = ["A", "B", "C", "D", "E"];
  const TODAY_TIMER_SECONDS = 60;
  const TODAY_BONUS_WINDOW_SECONDS = 20;
  const TODAY_BASE_POINTS = 100;
  const TODAY_MAX_SPEED_BONUS = 20;
  const RECOVERY_FIXED_POINTS = 50;
  const AI_PENALTY_POINTS = 10;
  const LEADERBOARD_POLL_MS = 20000;
  // Proclamazione ufficiale del vincitore e chiusura risposte: 25 Dicembre 2026 ore 21:00 (ora italiana)
  const WINNER_REVEAL_ISO = "2026-12-25T21:00:00+01:00";
  const WINNER_REVEAL_TIME = new Date(WINNER_REVEAL_ISO).getTime();

  const STORAGE_KEYS = {
    NICKNAME: "doomsday_quiz_nickname",
    PROFILES: "doomsday_quiz_profiles_v1"
  };

  const state = {
    nickname: "",
    totalPoints: 0,
    completedDays: [], // array di unlockDate ("YYYY-MM-DD")
    answersHistory: {}, // { [unlockDate]: { selectedIndex, correct, pointsEarned, mode } }
    activeQuestion: null,
    activeMode: null, // "today" | "past" | "review"
    shuffledOptionOrder: null, // array di indici originali [0..4] mescolati
    aiPenaltyTriggered: false,
    timerInterval: null,
    timerStartedAt: 0,
    timerDeadline: 0,
    questionAnswered: false,
    supabase: null,
    supabaseReady: false,
    realtimeChannel: null,
    leaderboard: [],
    toastTimeout: null,
    revealCountdownInterval: null,
    leaderboardPollInterval: null,
    autoOpenedWinnerForSession: false
  };

  // =========================================================================
  // Riferimenti DOM
  // =========================================================================
  const dom = {
    authScreen: document.getElementById("auth-screen"),
    appShell: document.getElementById("app-shell"),
    nicknameForm: document.getElementById("nickname-form"),
    nicknameInput: document.getElementById("nickname-input"),
    nicknameError: document.getElementById("nickname-error"),
    nicknameSubmit: document.getElementById("nickname-submit"),
    playerNickname: document.getElementById("player-nickname"),
    statPoints: document.getElementById("stat-points"),
    statCompleted: document.getElementById("stat-completed"),
    statToday: document.getElementById("stat-today"),
    progressFill: document.getElementById("progress-fill"),
    syncBanner: document.getElementById("sync-banner"),
    tabBtns: document.querySelectorAll(".tab-btn"),
    tabCalendar: document.getElementById("tab-calendar"),
    tabLeaderboard: document.getElementById("tab-leaderboard"),
    calendarGrid: document.getElementById("calendar-grid"),
    whatsappShareBtn: document.getElementById("whatsapp-share-btn"),
    refreshLeaderboardBtn: document.getElementById("refresh-leaderboard-btn"),
    leaderboardStatus: document.getElementById("leaderboard-status"),
    leaderboardList: document.getElementById("leaderboard-list"),
    proclamationCountdown: document.getElementById("proclamation-countdown"),
    proclamationCountdownTimer: document.getElementById("proclamation-countdown-timer"),
    winnerBanner: document.getElementById("winner-banner"),
    winnerBannerName: document.getElementById("winner-banner-name"),
    winnerBannerScore: document.getElementById("winner-banner-score"),
    winnerBannerPodium: document.getElementById("winner-banner-podium"),
    openWinnerScreenBtn: document.getElementById("open-winner-screen-btn"),
    winnerModal: document.getElementById("winner-modal"),
    winnerCloseBtn: document.getElementById("winner-close-btn"),
    winnerModalName: document.getElementById("winner-modal-name"),
    winnerModalScore: document.getElementById("winner-modal-score"),
    winnerModalPodium: document.getElementById("winner-modal-podium"),
    winnerWhatsappBtn: document.getElementById("winner-whatsapp-btn"),
    winnerToLeaderboardBtn: document.getElementById("winner-to-leaderboard-btn"),
    quizModal: document.getElementById("quiz-modal"),
    quizDayBadge: document.getElementById("quiz-day-badge"),
    quizModalTitle: document.getElementById("quiz-modal-title"),
    quizCloseBtn: document.getElementById("quiz-close-btn"),
    timerContainer: document.getElementById("timer-container"),
    timerLabel: document.getElementById("timer-label"),
    timerSeconds: document.getElementById("timer-seconds"),
    timerBarFill: document.getElementById("timer-bar-fill"),
    recoveryBanner: document.getElementById("recovery-banner"),
    reviewBanner: document.getElementById("review-banner"),
    anticheatBanner: document.getElementById("anticheat-banner"),
    quizQuestionText: document.getElementById("quiz-question-text"),
    quizOptions: document.getElementById("quiz-options"),
    quizFeedback: document.getElementById("quiz-feedback"),
    feedbackVerdict: document.getElementById("feedback-verdict"),
    feedbackPoints: document.getElementById("feedback-points"),
    feedbackExplanation: document.getElementById("feedback-explanation"),
    modalWhatsappBtn: document.getElementById("modal-whatsapp-btn"),
    modalBackBtn: document.getElementById("modal-back-btn"),
    toast: document.getElementById("toast")
  };

  // =========================================================================
  // Utility Date & Formattazione
  // =========================================================================
  function getEffectiveNow() {
    return new Date();
  }

  function getTodayLocalISO() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function isProclamationTimeReached() {
    return getEffectiveNow().getTime() >= WINNER_REVEAL_TIME;
  }

  function formatCountdownMs(ms) {
    const totalSec = Math.max(0, Math.floor(ms / 1000));
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, "0");
    if (days > 0) {
      return `Mancano ${days}g ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
    }
    return `Mancano ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
  }

  function formatItalianDate(isoDate, includeYear = false) {
    const [year, month, day] = isoDate.split("-").map(Number);
    const months = [
      "Gen", "Feb", "Mar", "Apr", "Mag", "Giu",
      "Lug", "Ago", "Set", "Ott", "Nov", "Dic"
    ];
    const base = `${day} ${months[month - 1] || ""}`;
    return includeYear ? `${base} ${year}` : base;
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.remove("hidden");
    clearTimeout(state.toastTimeout);
    state.toastTimeout = setTimeout(() => {
      dom.toast.classList.add("hidden");
    }, 3200);
  }

  function setSyncBanner(message) {
    if (!message) {
      dom.syncBanner.textContent = "";
      dom.syncBanner.classList.add("hidden");
      return;
    }
    dom.syncBanner.textContent = message;
    dom.syncBanner.classList.remove("hidden");
  }

  // =========================================================================
  // Gestione LocalStorage
  // =========================================================================
  function readLocalProfiles() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.PROFILES);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveLocalProfile() {
    if (!state.nickname) return;
    try {
      const profiles = readLocalProfiles();
      profiles[state.nickname] = {
        nickname: state.nickname,
        total_points: state.totalPoints,
        completed_days: [...state.completedDays],
        answers_history: { ...state.answersHistory },
        updated_at: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
      localStorage.setItem(STORAGE_KEYS.NICKNAME, state.nickname);
    } catch {
      // Ignora errori quota/storage privato
    }
  }

  function loadLocalProfile(nickname) {
    const profiles = readLocalProfiles();
    return profiles[nickname] || null;
  }

  function getTimerStartKey(unlockDate) {
    return `doomsday_timer_${state.nickname}_${unlockDate}`;
  }

  function getAiPenaltyKey(unlockDate) {
    return `doomsday_ai_penalty_${state.nickname}_${unlockDate}`;
  }

  // =========================================================================
  // Inizializzazione & Sincronizzazione Supabase
  // =========================================================================
  function initSupabase() {
    const cfg = window.SUPABASE_CONFIG || {};
    const hasValidConfig =
      typeof cfg.URL === "string" &&
      typeof cfg.ANON_KEY === "string" &&
      cfg.URL.startsWith("http") &&
      !cfg.URL.includes("INSERISCI_SUPABASE_URL") &&
      !cfg.ANON_KEY.includes("INSERISCI_SUPABASE_ANON_KEY") &&
      window.supabase &&
      typeof window.supabase.createClient === "function";

    if (!hasValidConfig) {
      state.supabase = null;
      state.supabaseReady = false;
      setSyncBanner(
        "Modalità locale attiva: inserisci URL e ANON_KEY di Supabase in config.js per abilitare la classifica condivisa in tempo reale."
      );
      return;
    }

    try {
      state.supabase = window.supabase.createClient(cfg.URL, cfg.ANON_KEY);
      state.supabaseReady = true;
      setSyncBanner("");
    } catch (err) {
      console.error("Errore inizializzazione Supabase:", err);
      state.supabase = null;
      state.supabaseReady = false;
      setSyncBanner("Impossibile connettersi a Supabase. I progressi vengono salvati localmente.");
    }
  }

  function normalizeCompletedDays(rawValue) {
    if (!rawValue) return [];
    const validDates = new Set(QUESTIONS.map((q) => q.unlockDate));

    if (Array.isArray(rawValue)) {
      const out = [];
      for (const item of rawValue) {
        if (typeof item === "string" && validDates.has(item)) {
          out.push(item);
        } else if (typeof item === "number") {
          const found = QUESTIONS.find((q) => q.day === item);
          if (found) out.push(found.unlockDate);
        } else if (typeof item === "string" && /^\d+$/.test(item)) {
          const found = QUESTIONS.find((q) => q.day === Number(item));
          if (found) out.push(found.unlockDate);
        }
      }
      return Array.from(new Set(out));
    }

    if (typeof rawValue === "string") {
      try {
        return normalizeCompletedDays(JSON.parse(rawValue));
      } catch {
        return [];
      }
    }

    return [];
  }

  function getCompletedCountFromRow(row) {
    if (!row) return 0;
    if (Array.isArray(row.completed_days)) return row.completed_days.length;
    if (typeof row.completed_days === "number") return row.completed_days;
    return normalizeCompletedDays(row.completed_days).length;
  }

  async function syncPlayerOnLogin(nickname, isReturningDeviceSession = false) {
    const localData = loadLocalProfile(nickname);

    if (state.supabaseReady) {
      try {
        const { data: rows, error } = await state.supabase
          .from("scores")
          .select("nickname, total_points, completed_days, updated_at")
          .ilike("nickname", nickname)
          .limit(1);

        const data = Array.isArray(rows) && rows.length ? rows[0] : null;

        if (error) {
          console.warn("Errore lettura profilo Supabase:", error.message);
        } else if (data) {
          // Blocca il furto di nickname già creato da un altro dispositivo (anche con maiuscole diverse)
          const sameExistingNickname =
            isReturningDeviceSession ||
            (localData && localData.nickname.toLowerCase() === data.nickname.toLowerCase());
          if (!sameExistingNickname) {
            return {
              ok: false,
              error: "Questo nickname è già stato scelto da un altro giocatore! Inserisci un altro nome."
            };
          }
          state.nickname = data.nickname;
          const remoteDays = normalizeCompletedDays(data.completed_days);
          state.completedDays = Array.from(
            new Set([...(localData ? normalizeCompletedDays(localData.completed_days) : []), ...remoteDays])
          );
          state.totalPoints = Math.max(
            localData ? Number(localData.total_points) || 0 : 0,
            Number(data.total_points) || 0
          );
          state.answersHistory = (localData && localData.answers_history) || {};
          saveLocalProfile();
          return { ok: true };
        }
      } catch (err) {
        console.warn("Errore sincronizzazione iniziale Supabase:", err);
      }
    }

    state.nickname = nickname;
    state.totalPoints = localData ? Number(localData.total_points) || 0 : 0;
    state.completedDays = localData ? normalizeCompletedDays(localData.completed_days) : [];
    state.answersHistory = (localData && localData.answers_history) || {};

    await upsertScoreToSupabase();
    saveLocalProfile();
    return { ok: true };
  }

  async function upsertScoreToSupabase() {
    if (!state.supabaseReady || !state.nickname) return;

    const dayNumbers = state.completedDays
      .map((dateStr) => {
        const q = QUESTIONS.find((item) => item.unlockDate === dateStr);
        return q ? q.day : null;
      })
      .filter((n) => n !== null)
      .sort((a, b) => a - b);

    const payload = {
      nickname: state.nickname,
      total_points: state.totalPoints,
      completed_days: dayNumbers,
      updated_at: new Date().toISOString()
    };

    try {
      let { error } = await state.supabase
        .from("scores")
        .upsert(payload, { onConflict: "nickname" });

      // Fallback se la colonna completed_days fosse integer singolo o text[]/jsonb
      if (error && /invalid input syntax|type|malformed/i.test(error.message || "")) {
        const retryCount = await state.supabase
          .from("scores")
          .upsert({ ...payload, completed_days: dayNumbers.length }, { onConflict: "nickname" });

        if (retryCount.error) {
          await state.supabase
            .from("scores")
            .upsert({ ...payload, completed_days: state.completedDays }, { onConflict: "nickname" });
        }
        error = null;
      }

      if (error) {
        console.warn("Errore salvataggio su Supabase:", error.message);
      }
    } catch (err) {
      console.warn("Eccezione salvataggio su Supabase:", err);
    }
  }

  async function fetchLeaderboard() {
    if (!state.supabaseReady) {
      const profiles = readLocalProfiles();
      state.leaderboard = Object.values(profiles).sort(
        (a, b) => (Number(b.total_points) || 0) - (Number(a.total_points) || 0)
      );
      if (dom.leaderboardStatus) {
        dom.leaderboardStatus.textContent = "Classifica locale (configura Supabase per la versione condivisa)";
      }
      renderLeaderboard();
      return;
    }

    try {
      const { data, error } = await state.supabase
        .from("scores")
        .select("nickname, total_points, completed_days, updated_at")
        .order("total_points", { ascending: false })
        .order("updated_at", { ascending: true })
        .limit(100);

      if (error) throw error;

      state.leaderboard = Array.isArray(data) ? data : [];
      if (dom.leaderboardStatus) {
        dom.leaderboardStatus.textContent = "Classifica globale live • Ordinata per total_points";
      }
      renderLeaderboard();
    } catch (err) {
      console.warn("Errore caricamento classifica Supabase:", err);
      const profiles = readLocalProfiles();
      state.leaderboard = Object.values(profiles).sort(
        (a, b) => (Number(b.total_points) || 0) - (Number(a.total_points) || 0)
      );
      if (dom.leaderboardStatus) {
        dom.leaderboardStatus.textContent =
          "Fallback classifica locale (abilita permessi GRANT/RLS su Supabase per la versione online)";
      }
      renderLeaderboard();
    }
  }

  function subscribeLeaderboardRealtime() {
    if (!state.supabaseReady) return;

    if (state.realtimeChannel) {
      state.supabase.removeChannel(state.realtimeChannel);
      state.realtimeChannel = null;
    }

    state.realtimeChannel = state.supabase
      .channel("doomsday-scores-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "scores" },
        () => {
          fetchLeaderboard();
        }
      )
      .subscribe();
  }

  function startLeaderboardPolling() {
    if (state.leaderboardPollInterval) {
      clearInterval(state.leaderboardPollInterval);
    }
    state.leaderboardPollInterval = setInterval(() => {
      if (
        !document.hidden &&
        dom.tabLeaderboard &&
        dom.tabLeaderboard.classList.contains("active")
      ) {
        fetchLeaderboard();
      }
    }, LEADERBOARD_POLL_MS);
  }

  // =========================================================================
  // Rendering UI
  // =========================================================================
  function renderHeader() {
    const today = getTodayLocalISO();
    const completedCount = state.completedDays.length;
    const progressPct = Math.round((completedCount / QUESTIONS.length) * 100);

    dom.playerNickname.textContent = state.nickname;
    dom.statPoints.textContent = String(state.totalPoints);
    dom.statCompleted.textContent = `${completedCount} / ${QUESTIONS.length}`;
    dom.statToday.textContent = formatItalianDate(today, false);
    dom.progressFill.style.width = `${progressPct}%`;
  }

  function renderCalendar() {
    const today = getTodayLocalISO();
    const quizClosed = isProclamationTimeReached();
    dom.calendarGrid.innerHTML = "";

    QUESTIONS.forEach((q) => {
      const isCompleted = state.completedDays.includes(q.unlockDate);
      const isToday = q.unlockDate === today;
      const isPast = q.unlockDate < today;
      const isFuture = q.unlockDate > today;

      const card = document.createElement("button");
      card.type = "button";
      card.setAttribute("role", "listitem");

      let stateClass = "day-card--locked";
      let icon = "🔒";
      let pillClass = "pill--locked";
      let pillLabel = `Sblocco ${formatItalianDate(q.unlockDate)}`;
      let metaText = `Disponibile dal ${formatItalianDate(q.unlockDate, true)}`;

      if (isCompleted) {
        stateClass = "day-card--done";
        const hist = state.answersHistory[q.unlockDate];
        icon = hist ? (hist.correct ? "✅" : "✖️") : "✅";
        pillClass = "pill--done";
        pillLabel = hist ? `+${hist.pointsEarned} pt` : "Completato";
        metaText = "Tocca per rivedere spiegazione";
      } else if (quizClosed) {
        stateClass = "day-card--locked";
        icon = "🏁";
        pillClass = "pill--locked";
        pillLabel = "Quiz concluso";
        metaText = "Risposte chiuse alle 21:00 del 25 Dic";
      } else if (isToday) {
        stateClass = "day-card--today";
        icon = "⚡";
        pillClass = "pill--today";
        pillLabel = "Oggi • 60s";
        metaText = "100 pt + bonus entro 20s";
      } else if (isPast) {
        stateClass = "day-card--past";
        icon = "🔓";
        pillClass = "pill--past";
        pillLabel = "Recupero";
        metaText = "50 pt fissi • Senza timer";
      }

      card.className = `day-card ${stateClass}`;
      card.setAttribute(
        "aria-label",
        `Giorno ${q.day}, ${formatItalianDate(q.unlockDate, true)}, ${pillLabel}`
      );

      const topRow = document.createElement("div");
      topRow.className = "day-card__top";

      const numSpan = document.createElement("span");
      numSpan.className = "day-card__num";
      numSpan.textContent = `Giorno ${q.day}`;

      const iconSpan = document.createElement("span");
      iconSpan.className = "day-card__icon";
      iconSpan.setAttribute("aria-hidden", "true");
      iconSpan.textContent = icon;

      topRow.append(numSpan, iconSpan);

      const dateDiv = document.createElement("div");
      dateDiv.className = "day-card__date";
      dateDiv.textContent = formatItalianDate(q.unlockDate);

      const badgeSpan = document.createElement("span");
      badgeSpan.className = `pill ${pillClass}`;
      badgeSpan.textContent = pillLabel;

      const metaDiv = document.createElement("div");
      metaDiv.className = "day-card__meta";
      metaDiv.textContent = metaText;

      card.append(topRow, dateDiv, badgeSpan, metaDiv);

      card.addEventListener("click", () => {
        if (!isCompleted && quizClosed) {
          showToast("🏁 Il quiz si è chiuso il 25 Dicembre alle 21:00! Guarda il vincitore in Classifica.");
          return;
        }
        if (isFuture && !isCompleted) {
          showToast(`🔒 Domanda bloccata! Si sblocca il ${formatItalianDate(q.unlockDate, true)}.`);
          return;
        }
        openQuizModal(q, isCompleted ? "review" : isToday ? "today" : "past");
      });

      dom.calendarGrid.appendChild(card);
    });
  }

  function renderLeaderboard() {
    dom.leaderboardList.innerHTML = "";

    if (!state.leaderboard.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "Nessun punteggio registrato ancora. Rispondi alla prima domanda!";
      dom.leaderboardList.appendChild(empty);
      return;
    }

    state.leaderboard.forEach((row, index) => {
      const rank = index + 1;
      const isMe = row.nickname === state.nickname;
      const completedCount = getCompletedCountFromRow(row);

      const item = document.createElement("div");
      item.className = `leaderboard-row${isMe ? " leaderboard-row--me" : ""}`;

      const rankEl = document.createElement("div");
      rankEl.className = `lb-rank${rank <= 3 ? ` lb-rank--${rank}` : ""}`;
      rankEl.textContent = `${rank}°`;

      const infoEl = document.createElement("div");
      infoEl.className = "lb-info";

      const nameEl = document.createElement("div");
      nameEl.className = "lb-name";
      nameEl.textContent = isMe ? `${row.nickname} (Tu)` : row.nickname;

      const subEl = document.createElement("div");
      subEl.className = "lb-sub";
      subEl.textContent = `${completedCount} / ${QUESTIONS.length} giorni completati`;

      infoEl.append(nameEl, subEl);

      const ptsEl = document.createElement("div");
      ptsEl.className = "lb-points";
      ptsEl.textContent = `${Number(row.total_points) || 0} pt`;

      item.append(rankEl, infoEl, ptsEl);
      dom.leaderboardList.appendChild(item);
    });

    renderWinnerProclamation();
  }

  function isQuizFinished() {
    return isProclamationTimeReached() && state.leaderboard.length > 0;
  }

  function updateRevealCountdownUI() {
    if (!dom.proclamationCountdown || !dom.proclamationCountdownTimer) return;
    const remaining = WINNER_REVEAL_TIME - getEffectiveNow().getTime();
    if (remaining <= 0) {
      dom.proclamationCountdown.classList.add("hidden");
      return;
    }
    dom.proclamationCountdown.classList.remove("hidden");
    dom.proclamationCountdownTimer.textContent = formatCountdownMs(remaining);
  }

  function startRevealCountdownTicker() {
    if (state.revealCountdownInterval) {
      clearInterval(state.revealCountdownInterval);
    }
    updateRevealCountdownUI();
    state.revealCountdownInterval = setInterval(() => {
      const remaining = WINNER_REVEAL_TIME - getEffectiveNow().getTime();
      if (remaining <= 0) {
        if (dom.proclamationCountdown) dom.proclamationCountdown.classList.add("hidden");
        if (state.leaderboard.length > 0 && dom.winnerBanner && dom.winnerBanner.classList.contains("hidden")) {
          renderCalendar();
          renderWinnerProclamation();
        }
      } else {
        updateRevealCountdownUI();
      }
    }, 1000);
  }

  function buildPodiumRunnersUp(container) {
    if (!container) return;
    container.innerHTML = "";
    const runners = [
      { idx: 1, label: "🥈 2° Posto" },
      { idx: 2, label: "🥉 3° Posto" }
    ];

    runners.forEach(({ idx, label }) => {
      const row = state.leaderboard[idx];
      if (!row) return;
      const chip = document.createElement("div");
      chip.className = "podium-chip";

      const rEl = document.createElement("span");
      rEl.className = "podium-chip__rank";
      rEl.textContent = label;

      const nEl = document.createElement("span");
      nEl.className = "podium-chip__name";
      nEl.textContent = row.nickname;

      const pEl = document.createElement("span");
      pEl.className = "podium-chip__pts";
      pEl.textContent = `${Number(row.total_points) || 0} pt`;

      chip.append(rEl, nEl, pEl);
      container.appendChild(chip);
    });
  }

  function renderWinnerProclamation() {
    if (!dom.winnerBanner) return;

    updateRevealCountdownUI();

    if (!isQuizFinished()) {
      dom.winnerBanner.classList.add("hidden");
      return;
    }

    const champion = state.leaderboard[0];
    const champPts = Number(champion.total_points) || 0;
    const champDays = getCompletedCountFromRow(champion);

    dom.winnerBannerName.textContent = champion.nickname;
    dom.winnerBannerScore.textContent = `${champPts} punti • ${champDays} / ${QUESTIONS.length} giorni`;
    buildPodiumRunnersUp(dom.winnerBannerPodium);
    dom.winnerBanner.classList.remove("hidden");

    if (dom.winnerModalName && dom.winnerModalScore) {
      dom.winnerModalName.textContent = champion.nickname;
      dom.winnerModalScore.textContent = `${champPts} punti • ${champDays} / ${QUESTIONS.length} giorni`;
      buildPodiumRunnersUp(dom.winnerModalPodium);
    }

    if (!state.autoOpenedWinnerForSession && !dom.appShell.classList.contains("hidden")) {
      state.autoOpenedWinnerForSession = true;
      openWinnerModal();
    }
  }

  function openWinnerModal() {
    if (!dom.winnerModal || !isQuizFinished()) return;
    renderWinnerProclamation();
    dom.winnerModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeWinnerModal() {
    if (!dom.winnerModal) return;
    dom.winnerModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function shareWinnerOnWhatsApp() {
    if (!state.leaderboard.length) {
      shareOnWhatsApp();
      return;
    }
    const champion = state.leaderboard[0];
    const currentUrl = window.location.href;
    const message =
      `🏆 PROCLAMAZIONE VINCITORE — Road to Avengers: Doomsday\n` +
      `👑 1° Classificato: ${champion.nickname} con ${Number(champion.total_points) || 0} punti!\n` +
      `🎄 Auguri di buon natale a tutti xe vedemo a Limena 🎬\n` +
      `Classifica completa: ${currentUrl}`;

    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  // =========================================================================
  // Logica Quiz, Anti-Cheat & Timer 20s
  // =========================================================================
  const ANTICHEAT_MESSAGE = "niente AI puttana!!";

  function clearActiveTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function shuffleIndices(length) {
    const arr = Array.from({ length }, (_, i) => i);
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function isQuizActivelyRunning() {
    return (
      !dom.quizModal.classList.contains("hidden") &&
      Boolean(state.activeQuestion) &&
      (state.activeMode === "today" || state.activeMode === "past") &&
      !state.questionAnswered
    );
  }

  function handleAntiCheatViolation() {
    if (!isQuizActivelyRunning() || state.aiPenaltyTriggered) return;

    state.aiPenaltyTriggered = true;
    try {
      localStorage.setItem(getAiPenaltyKey(state.activeQuestion.unlockDate), "1");
    } catch {
      // Ignora
    }
    clearActiveTimer();
    dom.timerContainer.classList.add("hidden");

    if (dom.anticheatBanner) {
      dom.anticheatBanner.textContent = `🚨 ${ANTICHEAT_MESSAGE} • Penalità AI attiva: solo ${AI_PENALTY_POINTS} punti se la risposta è giusta.`;
      dom.anticheatBanner.classList.remove("hidden");
      dom.anticheatBanner.classList.add("anticheat-banner--triggered");
    }

    showToast(`${ANTICHEAT_MESSAGE} (Penalità AI: max ${AI_PENALTY_POINTS} pt)`);
  }

  function openQuizModal(question, mode) {
    clearActiveTimer();
    state.activeQuestion = question;
    state.activeMode = mode;
    state.questionAnswered = mode === "review";
    state.aiPenaltyTriggered = false;

    // Mescola le opzioni A-E nelle modalità attive; in review mantiene ordine originale o salvato
    const hist = state.answersHistory[question.unlockDate];
    if (mode === "review") {
      state.shuffledOptionOrder =
        hist && Array.isArray(hist.optionOrder) && hist.optionOrder.length === question.options.length
          ? hist.optionOrder
          : question.options.map((_, i) => i);
    } else {
      state.shuffledOptionOrder = shuffleIndices(question.options.length);
    }

    dom.quizDayBadge.textContent = `Giorno ${question.day} • ${formatItalianDate(question.unlockDate)}`;
    dom.quizDayBadge.className =
      mode === "today"
        ? "pill pill--today"
        : mode === "review"
        ? "pill pill--done"
        : "pill pill--past";

    dom.quizModalTitle.textContent =
      mode === "today"
        ? "Sfida del Giorno"
        : mode === "review"
        ? "Riepilogo Risposta"
        : "Recupero Giorno Passato";

    dom.quizQuestionText.textContent = question.question;
    dom.quizQuestionText.classList.add("quiz-no-copy");
    dom.quizOptions.classList.add("quiz-no-copy");

    // Reset banner/timer/feedback
    dom.timerContainer.classList.add("hidden");
    dom.recoveryBanner.classList.add("hidden");
    dom.reviewBanner.classList.add("hidden");
    if (dom.anticheatBanner) {
      dom.anticheatBanner.textContent =
        "⚠️ Non uscire dall'app o cambiare schermata: scatta la penalità AI (max 10 punti)!";
      dom.anticheatBanner.classList.add("hidden");
      dom.anticheatBanner.classList.remove("anticheat-banner--triggered");
    }
    dom.quizFeedback.classList.add("hidden");
    dom.quizFeedback.classList.remove("quiz-feedback--correct", "quiz-feedback--wrong");

    // Render 5 opzioni A-E nell'ordine corrente
    dom.quizOptions.innerHTML = "";
    state.shuffledOptionOrder.forEach((origIdx, displayIdx) => {
      const optText = question.options[origIdx];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn quiz-no-copy";
      btn.dataset.origIndex = String(origIdx);

      const letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = OPTION_LETTERS[displayIdx] || String(displayIdx + 1);

      const text = document.createElement("span");
      text.textContent = optText;

      btn.append(letter, text);

      if (mode === "review") {
        btn.disabled = true;
      } else {
        btn.addEventListener("click", () => handleAnswerSelection(origIdx));
      }

      dom.quizOptions.appendChild(btn);
    });

    if (mode === "review") {
      dom.reviewBanner.classList.remove("hidden");
      dom.quizCloseBtn.disabled = false;
      revealResultUI(
        hist ? hist.selectedIndex : null,
        hist ? hist.correct : true,
        hist ? hist.pointsEarned : 0,
        hist ? hist.bonusPoints || 0 : 0,
        true,
        Boolean(hist && hist.isTimeout),
        Boolean(hist && hist.isCheated)
      );
    } else if (mode === "past" || mode === "today") {
      const hadPersistedPenalty = localStorage.getItem(getAiPenaltyKey(question.unlockDate)) === "1";
      dom.quizCloseBtn.disabled = true;

      if (hadPersistedPenalty) {
        state.aiPenaltyTriggered = true;
        if (dom.anticheatBanner) {
          dom.anticheatBanner.textContent = `🚨 ${ANTICHEAT_MESSAGE} • Penalità AI attiva: solo ${AI_PENALTY_POINTS} punti se la risposta è giusta.`;
          dom.anticheatBanner.classList.remove("hidden");
          dom.anticheatBanner.classList.add("anticheat-banner--triggered");
        }
      } else if (mode === "past") {
        dom.recoveryBanner.classList.remove("hidden");
        if (dom.anticheatBanner) dom.anticheatBanner.classList.remove("hidden");
      } else {
        dom.timerContainer.classList.remove("hidden");
        if (dom.anticheatBanner) dom.anticheatBanner.classList.remove("hidden");
        startTodayTimer(question);
      }
    }

    dom.quizModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function computeSpeedBonusPoints(nowMs) {
    const bonusWindowMs = TODAY_BONUS_WINDOW_SECONDS * 1000;
    const elapsedMs = Math.max(0, nowMs - state.timerStartedAt);
    if (elapsedMs > bonusWindowMs) return 0;
    const bonusRemainingMs = Math.max(0, bonusWindowMs - elapsedMs);
    return Math.min(
      TODAY_MAX_SPEED_BONUS,
      Math.max(0, Math.round((bonusRemainingMs / bonusWindowMs) * TODAY_MAX_SPEED_BONUS))
    );
  }

  function startTodayTimer(question) {
    const durationMs = TODAY_TIMER_SECONDS * 1000;
    const storageKey = getTimerStartKey(question.unlockDate);
    let startedAt = Number(localStorage.getItem(storageKey));

    if (!startedAt || Number.isNaN(startedAt)) {
      startedAt = Date.now();
      try {
        localStorage.setItem(storageKey, String(startedAt));
      } catch {
        // Ignora
      }
    }

    state.timerStartedAt = startedAt;
    state.timerDeadline = startedAt + durationMs;

    const updateTick = () => {
      const nowMs = Date.now();
      const remainingMs = Math.max(0, state.timerDeadline - nowMs);
      const remainingSec = remainingMs / 1000;
      const pct = Math.max(0, Math.min(100, (remainingMs / durationMs) * 100));

      dom.timerSeconds.textContent = `${remainingSec.toFixed(1)}s`;
      dom.timerBarFill.style.width = `${pct}%`;

      if (dom.timerLabel) {
        const liveBonus = computeSpeedBonusPoints(nowMs);
        if (liveBonus > 0) {
          dom.timerLabel.textContent = `⚡ Bonus velocità attivo (+${liveBonus} pt entro i primi 20s)`;
        } else {
          dom.timerLabel.textContent = "⏱️ Tempo rimasto (100 pt base • bonus 20s terminato)";
        }
      }

      const isDanger = remainingSec <= 10;
      dom.timerSeconds.classList.toggle("timer-value--danger", isDanger);
      dom.timerBarFill.classList.toggle("timer-bar-fill--danger", isDanger);

      if (remainingMs <= 0) {
        clearActiveTimer();
        handleAnswerSelection(-1); // Tempo scaduto
      }
    };

    updateTick();
    if (!state.questionAnswered) {
      state.timerInterval = setInterval(updateTick, 80);
    }
  }

  async function handleAnswerSelection(selectedIndex) {
    if (state.questionAnswered || !state.activeQuestion) return;
    state.questionAnswered = true;
    clearActiveTimer();
    dom.quizCloseBtn.disabled = false;

    const q = state.activeQuestion;
    const isTimeout = selectedIndex === -1;
    const isCheated = state.aiPenaltyTriggered;
    const isCorrect = !isTimeout && selectedIndex === q.correctIndex;

    let pointsEarned = 0;
    let bonusPoints = 0;

    if (isCorrect) {
      if (isCheated) {
        pointsEarned = AI_PENALTY_POINTS;
      } else if (state.activeMode === "today") {
        bonusPoints = computeSpeedBonusPoints(Date.now());
        pointsEarned = TODAY_BASE_POINTS + bonusPoints;
      } else {
        pointsEarned = RECOVERY_FIXED_POINTS;
      }
    }

    // Pulisce i dati temporanei del timer e penalità AI per questo giorno
    try {
      localStorage.removeItem(getTimerStartKey(q.unlockDate));
      localStorage.removeItem(getAiPenaltyKey(q.unlockDate));
    } catch {
      // Ignora
    }

    // Registra completamento se non già presente
    if (!state.completedDays.includes(q.unlockDate)) {
      state.completedDays.push(q.unlockDate);
      state.totalPoints += pointsEarned;
    }

    state.answersHistory[q.unlockDate] = {
      selectedIndex,
      correct: isCorrect,
      pointsEarned,
      bonusPoints,
      mode: state.activeMode,
      isTimeout,
      isCheated,
      optionOrder: state.shuffledOptionOrder ? [...state.shuffledOptionOrder] : null
    };

    if (dom.anticheatBanner && !isCheated) dom.anticheatBanner.classList.add("hidden");
    revealResultUI(selectedIndex, isCorrect, pointsEarned, bonusPoints, false, isTimeout, isCheated);

    saveLocalProfile();
    renderHeader();
    renderCalendar();

    await upsertScoreToSupabase();
    await fetchLeaderboard();
  }

  function revealResultUI(
    selectedIndex,
    isCorrect,
    pointsEarned,
    bonusPoints,
    isReview,
    isTimeout = false,
    isCheated = false
  ) {
    const q = state.activeQuestion;
    const buttons = dom.quizOptions.querySelectorAll(".option-btn");

    buttons.forEach((btn) => {
      const origIdx = Number(btn.dataset.origIndex);
      btn.disabled = true;
      if (origIdx === q.correctIndex) {
        btn.classList.add("option-btn--correct");
      } else if (origIdx === selectedIndex && !isCorrect) {
        btn.classList.add("option-btn--wrong");
      }
    });

    dom.quizFeedback.classList.remove("hidden", "quiz-feedback--correct", "quiz-feedback--wrong");
    dom.quizFeedback.classList.add(isCorrect && !isCheated ? "quiz-feedback--correct" : "quiz-feedback--wrong");

    if (isCheated) {
      dom.feedbackVerdict.textContent = isCorrect
        ? `${ANTICHEAT_MESSAGE} (Penalità AI)`
        : `${ANTICHEAT_MESSAGE} — Risposta errata`;
      dom.feedbackPoints.textContent = isCorrect
        ? `+${pointsEarned} pt (penalità AI)`
        : "+0 pt (penalità AI)";
    } else if (isReview) {
      dom.feedbackVerdict.textContent =
        selectedIndex === null
          ? "Risposta corretta evidenziata"
          : isCorrect
          ? "Risposta corretta"
          : "Risposta errata";
      dom.feedbackPoints.textContent =
        selectedIndex === null ? "Completato" : `+${pointsEarned} pt ottenuti`;
    } else if (isTimeout) {
      dom.feedbackVerdict.textContent = "Tempo scaduto!";
      dom.feedbackPoints.textContent = "+0 pt";
    } else if (isCorrect) {
      dom.feedbackVerdict.textContent = "Risposta esatta!";
      if (state.activeMode === "today") {
        dom.feedbackPoints.textContent =
          bonusPoints > 0
            ? `+${pointsEarned} pt (${TODAY_BASE_POINTS} base + ${bonusPoints} velocità)`
            : `+${pointsEarned} pt (${TODAY_BASE_POINTS} base)`;
      } else {
        dom.feedbackPoints.textContent = `+${pointsEarned} pt (recupero)`;
      }
    } else {
      dom.feedbackVerdict.textContent = "Risposta errata";
      dom.feedbackPoints.textContent = "+0 pt";
    }

    dom.feedbackExplanation.textContent = q.explanation;
  }

  function closeQuizModal() {
    // Impedisce la chiusura prima della risposta per evitare reset o ricerche esterne
    if ((state.activeMode === "today" || state.activeMode === "past") && !state.questionAnswered) {
      showToast("Devi rispondere alla domanda prima di chiudere!");
      return;
    }
    const finishedFinalDay =
      state.activeQuestion &&
      state.activeQuestion.unlockDate === QUESTIONS[QUESTIONS.length - 1].unlockDate &&
      state.activeMode !== "review" &&
      state.questionAnswered;

    clearActiveTimer();
    dom.quizModal.classList.add("hidden");
    document.body.style.overflow = "";
    state.activeQuestion = null;
    state.activeMode = null;
    state.shuffledOptionOrder = null;
    state.aiPenaltyTriggered = false;

    if (finishedFinalDay) {
      if (isQuizFinished()) {
        openWinnerModal();
      } else {
        showToast("🎄 Giorno 15 completato! La proclamazione ufficiale del vincitore sarà alle 21:00!");
      }
    }
  }

  // =========================================================================
  // Condivisione WhatsApp
  // =========================================================================
  function shareOnWhatsApp() {
    const completed = state.completedDays.length;
    const currentUrl = window.location.href;
    const message =
      `🛡️ Road to Avengers: Doomsday - Quiz MCU\n` +
      `Agente: ${state.nickname}\n` +
      `🏆 Punteggio attuale: ${state.totalPoints} punti (${completed}/${QUESTIONS.length} giorni completati)\n` +
      `Riesci a battermi prima che il Dottor Destino conquisti il Multiverso?\n` +
      `Gioca qui: ${currentUrl}`;

    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  // =========================================================================
  // Navigazione & Event Listeners
  // =========================================================================
  function switchTab(tabName) {
    dom.tabBtns.forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    dom.tabCalendar.classList.toggle("active", tabName === "calendar");
    dom.tabLeaderboard.classList.toggle("active", tabName === "leaderboard");

    if (tabName === "leaderboard") {
      fetchLeaderboard();
    }
  }

  function showAuthScreen(prefill = "") {
    dom.appShell.classList.add("hidden");
    dom.authScreen.classList.remove("hidden");
    dom.nicknameInput.value = prefill;
    dom.nicknameError.classList.add("hidden");
    dom.nicknameInput.focus();
  }

  async function enterAppWithNickname(rawNickname, isReturningDeviceSession = false) {
    const cleaned = rawNickname.trim();
    if (cleaned.length < 2 || cleaned.length > 24) {
      dom.nicknameError.textContent = "Inserisci un nickname tra 2 e 24 caratteri.";
      dom.nicknameError.classList.remove("hidden");
      return;
    }

    dom.nicknameError.classList.add("hidden");
    dom.nicknameSubmit.disabled = true;
    dom.nicknameSubmit.textContent = "Accesso in corso...";

    const result = await syncPlayerOnLogin(cleaned, isReturningDeviceSession);

    dom.nicknameSubmit.disabled = false;
    dom.nicknameSubmit.textContent = "Entra nel Multiverso";

    if (!result.ok) {
      dom.nicknameError.textContent = result.error;
      dom.nicknameError.classList.remove("hidden");
      return;
    }

    dom.authScreen.classList.add("hidden");
    dom.appShell.classList.remove("hidden");

    renderHeader();
    renderCalendar();
    await fetchLeaderboard();
    startRevealCountdownTicker();
    subscribeLeaderboardRealtime();
    startLeaderboardPolling();
  }

  function bindEvents() {
    dom.nicknameForm.addEventListener("submit", (e) => {
      e.preventDefault();
      enterAppWithNickname(dom.nicknameInput.value, false);
    });

    dom.tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    dom.whatsappShareBtn.addEventListener("click", shareOnWhatsApp);
    dom.modalWhatsappBtn.addEventListener("click", shareOnWhatsApp);
    dom.refreshLeaderboardBtn.addEventListener("click", () => {
      fetchLeaderboard();
      showToast("Classifica aggiornata");
    });

    dom.quizCloseBtn.addEventListener("click", closeQuizModal);
    dom.modalBackBtn.addEventListener("click", closeQuizModal);

    if (dom.openWinnerScreenBtn) {
      dom.openWinnerScreenBtn.addEventListener("click", openWinnerModal);
    }
    if (dom.winnerCloseBtn) {
      dom.winnerCloseBtn.addEventListener("click", closeWinnerModal);
    }
    if (dom.winnerToLeaderboardBtn) {
      dom.winnerToLeaderboardBtn.addEventListener("click", () => {
        closeWinnerModal();
        switchTab("leaderboard");
      });
    }
    if (dom.winnerWhatsappBtn) {
      dom.winnerWhatsappBtn.addEventListener("click", shareWinnerOnWhatsApp);
    }
    if (dom.winnerModal) {
      dom.winnerModal.addEventListener("click", (e) => {
        if (e.target === dom.winnerModal) {
          closeWinnerModal();
        }
      });
    }

    dom.quizModal.addEventListener("click", (e) => {
      if (e.target === dom.quizModal) {
        closeQuizModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (dom.winnerModal && !dom.winnerModal.classList.contains("hidden")) {
          closeWinnerModal();
        } else if (!dom.quizModal.classList.contains("hidden")) {
          closeQuizModal();
        }
      }
    });

    // Anti-cheat: rileva uscita reale dall'app o cambio scheda (niente falsi allarmi da notifiche/batteria)
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        handleAntiCheatViolation();
      }
    });

    window.addEventListener("pagehide", () => {
      handleAntiCheatViolation();
    });

    // Blocca copia, taglio e menu contestuale (long-press su mobile) nel modal del quiz
    ["copy", "cut", "contextmenu"].forEach((evtName) => {
      dom.quizModal.addEventListener(evtName, (e) => {
        if (!dom.quizModal.classList.contains("hidden")) {
          e.preventDefault();
          showToast("Copia disabilitata durante il quiz!");
        }
      });
    });
  }

  // =========================================================================
  // Bootstrap Applicazione
  // =========================================================================
  async function init() {
    initSupabase();
    bindEvents();

    const savedNickname = (localStorage.getItem(STORAGE_KEYS.NICKNAME) || "").trim();
    if (savedNickname.length >= 2) {
      await enterAppWithNickname(savedNickname, true);
    } else {
      showAuthScreen("");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
