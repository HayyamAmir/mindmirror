/* =========================================================
   MindMirror — translated content (types, traits, insight text)
   Languages: en (English, US), gb (English, UK), es (Español), it (Italiano)
   The English (US) text lives in data.js. Used by the browser AND the Node server.
   ========================================================= */
(function (root) {
/* name, low side, high side of every scale */
const TRAIT_TR = {"gb":{"social":["Social Energy","Introvert","Extrovert"],
  "decision":["Decision Style","Feeler","Thinker"],
  "life":["Lifestyle","Free Spirit","Planner"],
  "imag":["Imagination","Practical","Creative"],
  "emotion":["Emotional Balance","Sensitive","Calm"],
  "lead":["Leadership","Supporter","Leader"],
  "otherness":["Otherness","",""]},
 "es":{"social":["Energía social","Introvertido","Extrovertido"],
  "decision":["Forma de decidir","Sentimiento","Lógica"],
  "life":["Estilo de vida","Espíritu libre","Planificador"],
  "imag":["Imaginación","Práctico","Creativo"],
  "emotion":["Equilibrio emocional","Sensible","Tranquilo"],
  "lead":["Liderazgo","Apoyo","Líder"],
  "otherness":["Alteridad","",""]},
 "it":{"social":["Energia sociale","Introverso","Estroverso"],
  "decision":["Modo di decidere","Sentimento","Logica"],
  "life":["Stile di vita","Spirito libero","Pianificatore"],
  "imag":["Immaginazione","Pratico","Creativo"],
  "emotion":["Equilibrio emotivo","Sensibile","Calmo"],
  "lead":["Leadership","Sostenitore","Leader"],
  "otherness":["Alterità","",""]}};

/* name, tagline, description, strengths, grow-in — for every type */
const TYPE_TR = {
 "gb": {
  "Introvert": {
   "n": "Introvert",
   "tag": "Recharges alone",
   "desc": "You feel most like yourself in calm places or with a few close people. Big crowds tire you, and you think carefully before you speak.",
   "str": [
    "Deep thinker",
    "Good listener",
    "Focused",
    "Independent"
   ],
   "grow": [
    "Speaking up",
    "Meeting new people",
    "Asking for help"
   ]
  },
  "Extrovert": {
   "n": "Extrovert",
   "tag": "Energised by people",
   "desc": "People give you energy. You enjoy talking, meeting new faces and being where things are happening, and you bring life to any group.",
   "str": [
    "Confident",
    "Friendly",
    "Energetic",
    "Great at networking"
   ],
   "grow": [
    "Quiet reflection",
    "Listening fully",
    "Slowing down"
   ]
  },
  "Ambivert": {
   "n": "Ambivert",
   "tag": "Balance of both",
   "desc": "You enjoy people and conversations, but you also value your quiet time. You adjust easily — lively with friends, calm and focused when alone.",
   "str": [
    "Adaptable",
    "Balanced",
    "Easy to talk to",
    "Reads situations well"
   ],
   "grow": [
    "Knowing your limits",
    "Saying no",
    "Rest time"
   ]
  },
  "Omnivert": {
   "n": "Omnivert",
   "tag": "Changes with mood",
   "desc": "Some days you are the life of the party, other days you want no one around. Your social side switches strongly with your mood and situation.",
   "str": [
    "Flexible",
    "Expressive",
    "Understands both sides"
   ],
   "grow": [
    "Planning around moods",
    "Explaining your needs",
    "Steady routines"
   ]
  },
  "Otrovert": {
   "n": "Otrovert",
   "tag": "Walks their own path",
   "desc": "You can be friendly and social, but you rarely feel that you truly belong to any group. You prefer your own path over following the crowd and think independently.",
   "str": [
    "Independent thinker",
    "Original",
    "Self-reliant"
   ],
   "grow": [
    "Letting people in",
    "Asking for support",
    "Sharing your ideas"
   ]
  },
  "Thinker": {
   "n": "Thinker",
   "tag": "Logic first",
   "desc": "You decide with facts and reasons, and you stay fair even when feelings run high.",
   "str": [
    "Logical",
    "Fair",
    "Problem solver"
   ],
   "grow": [
    "Showing feelings",
    "Patience with others"
   ]
  },
  "Empath": {
   "n": "Empath",
   "tag": "Feels deeply",
   "desc": "You notice how others feel and care a lot about keeping people happy and comfortable.",
   "str": [
    "Caring",
    "Kind",
    "Understanding"
   ],
   "grow": [
    "Protecting your energy",
    "Setting boundaries"
   ]
  },
  "Planner": {
   "n": "Planner",
   "tag": "Organised and on time",
   "desc": "You like lists, plans and finishing things on time. Order and routine make you feel calm.",
   "str": [
    "Organised",
    "Reliable",
    "Punctual"
   ],
   "grow": [
    "Handling surprises",
    "Relaxing plans"
   ]
  },
  "Free Spirit": {
   "n": "Free Spirit",
   "tag": "Goes with the flow",
   "desc": "You love freedom and surprises, and you do your best work without strict rules or timetables.",
   "str": [
    "Spontaneous",
    "Flexible",
    "Fun to be around"
   ],
   "grow": [
    "Meeting deadlines",
    "Finishing tasks"
   ]
  },
  "Creator": {
   "n": "Creator",
   "tag": "Full of ideas",
   "desc": "Your mind is full of ideas, stories and new ways of doing things. You enjoy art, design and imagination.",
   "str": [
    "Imaginative",
    "Original",
    "Curious"
   ],
   "grow": [
    "Finishing ideas",
    "Practical next steps"
   ]
  },
  "Realist": {
   "n": "Realist",
   "tag": "Down to earth",
   "desc": "You trust what works. You are practical, notice details and turn plans into real results.",
   "str": [
    "Practical",
    "Detail-oriented",
    "Hands-on"
   ],
   "grow": [
    "Trying new ideas",
    "Thinking big picture"
   ]
  },
  "Anchor": {
   "n": "Anchor",
   "tag": "Calm under pressure",
   "desc": "You stay steady when things go wrong. Others feel safe around you because you rarely panic.",
   "str": [
    "Calm",
    "Patient",
    "Dependable in a crisis"
   ],
   "grow": [
    "Sharing your feelings",
    "Showing excitement"
   ]
  },
  "Sensitive Soul": {
   "n": "Sensitive Soul",
   "tag": "Feels everything",
   "desc": "You feel emotions strongly — joy, worry and excitement. This makes you warm, honest and very aware of your world.",
   "str": [
    "Emotionally aware",
    "Honest",
    "Warm"
   ],
   "grow": [
    "Managing stress",
    "Self-confidence"
   ]
  },
  "Leader": {
   "n": "Leader",
   "tag": "Takes charge",
   "desc": "You step forward, make decisions and guide your group towards the goal.",
   "str": [
    "Decisive",
    "Responsible",
    "Motivating"
   ],
   "grow": [
    "Sharing control",
    "Listening to the team"
   ]
  },
  "Supporter": {
   "n": "Supporter",
   "tag": "Team player",
   "desc": "You help the team succeed from behind the scenes. You are loyal, cooperative and happy to support others.",
   "str": [
    "Loyal",
    "Cooperative",
    "Helpful"
   ],
   "grow": [
    "Leading sometimes",
    "Speaking your opinion"
   ]
  }
 },
 "es": {
  "Introvert": {
   "n": "Introvertido",
   "tag": "Recarga energía a solas",
   "desc": "Te sientes más tú en lugares tranquilos o con unas pocas personas cercanas. Las multitudes te cansan y piensas bien antes de hablar.",
   "str": [
    "Pensamiento profundo",
    "Sabe escuchar",
    "Concentrado",
    "Independiente"
   ],
   "grow": [
    "Expresar tu opinión",
    "Conocer gente nueva",
    "Pedir ayuda"
   ]
  },
  "Extrovert": {
   "n": "Extrovertido",
   "tag": "La gente le da energía",
   "desc": "La gente te da energía. Disfrutas hablando, conociendo caras nuevas y estando donde pasan cosas, y das vida a cualquier grupo.",
   "str": [
    "Seguro de sí",
    "Amable",
    "Enérgico",
    "Hace contactos con facilidad"
   ],
   "grow": [
    "Reflexionar en calma",
    "Escuchar con atención",
    "Bajar el ritmo"
   ]
  },
  "Ambivert": {
   "n": "Ambivertido",
   "tag": "Equilibrio entre ambos",
   "desc": "Disfrutas de la gente y de las conversaciones, pero también valoras tu tiempo tranquilo. Te adaptas con facilidad: animado con amigos, tranquilo y centrado cuando estás solo.",
   "str": [
    "Adaptable",
    "Equilibrado",
    "Fácil de hablar",
    "Lee bien las situaciones"
   ],
   "grow": [
    "Conocer tus límites",
    "Saber decir que no",
    "Tiempo de descanso"
   ]
  },
  "Omnivert": {
   "n": "Omnivertido",
   "tag": "Cambia según el ánimo",
   "desc": "Algunos días eres el alma de la fiesta y otros no quieres a nadie cerca. Tu lado social cambia mucho según tu ánimo y la situación.",
   "str": [
    "Flexible",
    "Expresivo",
    "Entiende ambas partes"
   ],
   "grow": [
    "Planificar según tu ánimo",
    "Explicar lo que necesitas",
    "Rutinas estables"
   ]
  },
  "Otrovert": {
   "n": "Otrovertido",
   "tag": "Sigue su propio camino",
   "desc": "Puedes ser amable y sociable, pero rara vez sientes que perteneces de verdad a un grupo. Prefieres tu propio camino a seguir a la multitud y piensas con independencia.",
   "str": [
    "Pensador independiente",
    "Original",
    "Autosuficiente"
   ],
   "grow": [
    "Dejar que otros se acerquen",
    "Pedir apoyo",
    "Compartir tus ideas"
   ]
  },
  "Thinker": {
   "n": "Pensador",
   "tag": "Primero la lógica",
   "desc": "Decides con hechos y razones, y eres justo incluso cuando las emociones están a flor de piel.",
   "str": [
    "Lógico",
    "Justo",
    "Resuelve problemas"
   ],
   "grow": [
    "Mostrar tus sentimientos",
    "Paciencia con los demás"
   ]
  },
  "Empath": {
   "n": "Empático",
   "tag": "Siente profundamente",
   "desc": "Notas cómo se sienten los demás y te importa mucho que la gente esté feliz y cómoda.",
   "str": [
    "Atento",
    "Amable",
    "Comprensivo"
   ],
   "grow": [
    "Proteger tu energía",
    "Poner límites"
   ]
  },
  "Planner": {
   "n": "Planificador",
   "tag": "Organizado y puntual",
   "desc": "Te gustan las listas, los planes y terminar las cosas a tiempo. El orden y la rutina te dan calma.",
   "str": [
    "Organizado",
    "Fiable",
    "Puntual"
   ],
   "grow": [
    "Afrontar imprevistos",
    "Flexibilizar los planes"
   ]
  },
  "Free Spirit": {
   "n": "Espíritu libre",
   "tag": "Se deja llevar",
   "desc": "Te encantan la libertad y las sorpresas, y trabajas mejor sin reglas ni horarios estrictos.",
   "str": [
    "Espontáneo",
    "Flexible",
    "Divertido"
   ],
   "grow": [
    "Cumplir plazos",
    "Terminar las tareas"
   ]
  },
  "Creator": {
   "n": "Creador",
   "tag": "Lleno de ideas",
   "desc": "Tu mente está llena de ideas, historias y nuevas formas de hacer las cosas. Disfrutas del arte, el diseño y la imaginación.",
   "str": [
    "Imaginativo",
    "Original",
    "Curioso"
   ],
   "grow": [
    "Terminar tus ideas",
    "Pasos prácticos"
   ]
  },
  "Realist": {
   "n": "Realista",
   "tag": "Con los pies en la tierra",
   "desc": "Confías en lo que funciona. Eres práctico, te fijas en los detalles y conviertes los planes en resultados reales.",
   "str": [
    "Práctico",
    "Detallista",
    "Resolutivo"
   ],
   "grow": [
    "Probar ideas nuevas",
    "Ver el panorama general"
   ]
  },
  "Anchor": {
   "n": "Ancla",
   "tag": "Calma bajo presión",
   "desc": "Te mantienes firme cuando las cosas salen mal. Los demás se sienten seguros contigo porque rara vez te alteras.",
   "str": [
    "Tranquilo",
    "Paciente",
    "Fiable en una crisis"
   ],
   "grow": [
    "Compartir tus sentimientos",
    "Mostrar entusiasmo"
   ]
  },
  "Sensitive Soul": {
   "n": "Alma sensible",
   "tag": "Lo siente todo",
   "desc": "Sientes las emociones con intensidad: alegría, preocupación e ilusión. Eso te hace cálido, sincero y muy consciente de tu entorno.",
   "str": [
    "Consciente de sus emociones",
    "Sincero",
    "Cálido"
   ],
   "grow": [
    "Manejar el estrés",
    "Confianza en ti mismo"
   ]
  },
  "Leader": {
   "n": "Líder",
   "tag": "Toma la iniciativa",
   "desc": "Das un paso al frente, tomas decisiones y guías a tu grupo hacia la meta.",
   "str": [
    "Decidido",
    "Responsable",
    "Motivador"
   ],
   "grow": [
    "Compartir el control",
    "Escuchar al equipo"
   ]
  },
  "Supporter": {
   "n": "Apoyo",
   "tag": "Compañero de equipo",
   "desc": "Ayudas a que el equipo triunfe desde un segundo plano. Eres leal, colaborador y te gusta apoyar a los demás.",
   "str": [
    "Leal",
    "Colaborador",
    "Servicial"
   ],
   "grow": [
    "Liderar de vez en cuando",
    "Dar tu opinión"
   ]
  }
 },
 "it": {
  "Introvert": {
   "n": "Introverso",
   "tag": "Si ricarica da solo",
   "desc": "Ti senti più te stesso in luoghi tranquilli o con poche persone vicine. La folla ti stanca e rifletti bene prima di parlare.",
   "str": [
    "Pensiero profondo",
    "Sa ascoltare",
    "Concentrato",
    "Indipendente"
   ],
   "grow": [
    "Esprimere la tua opinione",
    "Conoscere persone nuove",
    "Chiedere aiuto"
   ]
  },
  "Extrovert": {
   "n": "Estroverso",
   "tag": "Le persone gli danno energia",
   "desc": "Le persone ti danno energia. Ti piace parlare, conoscere volti nuovi e stare dove succedono le cose, e porti vita in ogni gruppo.",
   "str": [
    "Sicuro di sé",
    "Cordiale",
    "Energico",
    "Bravo a creare contatti"
   ],
   "grow": [
    "Riflettere in silenzio",
    "Ascoltare fino in fondo",
    "Rallentare"
   ]
  },
  "Ambivert": {
   "n": "Ambiverso",
   "tag": "Equilibrio tra i due",
   "desc": "Ti piacciono le persone e le conversazioni, ma apprezzi anche il tuo tempo tranquillo. Ti adatti facilmente: vivace con gli amici, calmo e concentrato quando sei solo.",
   "str": [
    "Adattabile",
    "Equilibrato",
    "Facile da avvicinare",
    "Legge bene le situazioni"
   ],
   "grow": [
    "Conoscere i tuoi limiti",
    "Saper dire di no",
    "Tempo per riposare"
   ]
  },
  "Omnivert": {
   "n": "Omniverso",
   "tag": "Cambia con l'umore",
   "desc": "Alcuni giorni sei l'anima della festa, altri non vuoi nessuno intorno. Il tuo lato sociale cambia molto con l'umore e la situazione.",
   "str": [
    "Flessibile",
    "Espressivo",
    "Capisce entrambe le parti"
   ],
   "grow": [
    "Organizzarti in base all'umore",
    "Spiegare di cosa hai bisogno",
    "Routine stabili"
   ]
  },
  "Otrovert": {
   "n": "Otroverso",
   "tag": "Segue la propria strada",
   "desc": "Puoi essere cordiale e socievole, ma raramente senti di appartenere davvero a un gruppo. Preferisci la tua strada al seguire la massa e pensi in modo indipendente.",
   "str": [
    "Pensatore indipendente",
    "Originale",
    "Autonomo"
   ],
   "grow": [
    "Lasciare avvicinare gli altri",
    "Chiedere sostegno",
    "Condividere le tue idee"
   ]
  },
  "Thinker": {
   "n": "Pensatore",
   "tag": "Prima la logica",
   "desc": "Decidi con fatti e ragioni, e resti giusto anche quando le emozioni sono forti.",
   "str": [
    "Logico",
    "Giusto",
    "Risolve problemi"
   ],
   "grow": [
    "Mostrare i sentimenti",
    "Pazienza con gli altri"
   ]
  },
  "Empath": {
   "n": "Empatico",
   "tag": "Sente in profondità",
   "desc": "Noti come si sentono gli altri e ci tieni molto a far stare le persone serene e a proprio agio.",
   "str": [
    "Premuroso",
    "Gentile",
    "Comprensivo"
   ],
   "grow": [
    "Proteggere la tua energia",
    "Mettere dei limiti"
   ]
  },
  "Planner": {
   "n": "Pianificatore",
   "tag": "Organizzato e puntuale",
   "desc": "Ti piacciono le liste, i piani e finire le cose in tempo. Ordine e routine ti danno calma.",
   "str": [
    "Organizzato",
    "Affidabile",
    "Puntuale"
   ],
   "grow": [
    "Gestire gli imprevisti",
    "Rendere i piani più flessibili"
   ]
  },
  "Free Spirit": {
   "n": "Spirito libero",
   "tag": "Segue il flusso",
   "desc": "Ami la libertà e le sorprese, e lavori al meglio senza regole o orari rigidi.",
   "str": [
    "Spontaneo",
    "Flessibile",
    "Piacevole compagnia"
   ],
   "grow": [
    "Rispettare le scadenze",
    "Portare a termine i compiti"
   ]
  },
  "Creator": {
   "n": "Creativo",
   "tag": "Pieno di idee",
   "desc": "La tua mente è piena di idee, storie e modi nuovi di fare le cose. Ami l'arte, il design e l'immaginazione.",
   "str": [
    "Fantasioso",
    "Originale",
    "Curioso"
   ],
   "grow": [
    "Completare le idee",
    "Passi pratici"
   ]
  },
  "Realist": {
   "n": "Realista",
   "tag": "Con i piedi per terra",
   "desc": "Ti fidi di ciò che funziona. Sei pratico, noti i dettagli e trasformi i piani in risultati concreti.",
   "str": [
    "Pratico",
    "Attento ai dettagli",
    "Operativo"
   ],
   "grow": [
    "Provare idee nuove",
    "Vedere il quadro generale"
   ]
  },
  "Anchor": {
   "n": "Àncora",
   "tag": "Calmo sotto pressione",
   "desc": "Resti saldo quando le cose vanno male. Gli altri si sentono al sicuro con te perché raramente ti fai prendere dal panico.",
   "str": [
    "Calmo",
    "Paziente",
    "Affidabile nelle crisi"
   ],
   "grow": [
    "Condividere i sentimenti",
    "Mostrare entusiasmo"
   ]
  },
  "Sensitive Soul": {
   "n": "Anima sensibile",
   "tag": "Sente tutto",
   "desc": "Provi le emozioni con intensità: gioia, preoccupazione ed entusiasmo. Questo ti rende caloroso, sincero e molto attento al mondo intorno a te.",
   "str": [
    "Consapevole delle emozioni",
    "Sincero",
    "Caloroso"
   ],
   "grow": [
    "Gestire lo stress",
    "Fiducia in te stesso"
   ]
  },
  "Leader": {
   "n": "Leader",
   "tag": "Prende l'iniziativa",
   "desc": "Fai un passo avanti, prendi decisioni e guidi il tuo gruppo verso l'obiettivo.",
   "str": [
    "Deciso",
    "Responsabile",
    "Motivante"
   ],
   "grow": [
    "Condividere il controllo",
    "Ascoltare la squadra"
   ]
  },
  "Supporter": {
   "n": "Sostenitore",
   "tag": "Gioco di squadra",
   "desc": "Aiuti la squadra a riuscire stando dietro le quinte. Sei leale, collaborativo e felice di sostenere gli altri.",
   "str": [
    "Leale",
    "Collaborativo",
    "Disponibile"
   ],
   "grow": [
    "Guidare ogni tanto",
    "Dire la tua opinione"
   ]
  }
 }
};

/* Built-in explanation sentences (used when the AI does not answer) */
const INSIGHT = {
 "en": {
  "m": {
   "Otrovert": "Your answers show that you can enjoy people but rarely feel you belong to any group — you like to walk your own path.",
   "Introvert": "Your answers show that you recharge best with quiet time and a few close people.",
   "Extrovert": "Your answers show that you get your energy from people and lively places.",
   "Ambivert": "Your answers show that you move easily between social time and quiet time.",
   "Omnivert": "Your answers show that your social side changes strongly with your mood."
  },
  "l": {
   "hi": "You like planning ahead.",
   "lo": "You prefer to keep things flexible.",
   "mid": "You plan when needed but stay flexible."
  },
  "d": {
   "hi": "You make decisions with logic.",
   "lo": "You make decisions with your heart.",
   "mid": "You mix logic and feelings when deciding."
  },
  "e": {
   "hi": "You handle pressure calmly, which helps others trust you.",
   "lo": "You feel things strongly — short breaks and talking to someone you trust can help on stressful days.",
   "mid": "You usually stay steady, though big pressure can shake you a little."
  },
  "fit": {
   "Leader": "Leading a group project would suit you.",
   "Supporter": "You shine in teams where you can help others succeed.",
   "Creator": "Creative work like design, writing or new ideas would suit you.",
   "Realist": "Hands-on, practical work where results are visible would suit you.",
   "Planner": "Roles that need organizing — like managing a project plan — would suit you.",
   "Free Spirit": "Work with variety and freedom would suit you more than a strict routine.",
   "Thinker": "Problem-solving work like coding or analysis would suit you.",
   "Empath": "Work that helps people, like teaching or counseling, would suit you.",
   "Anchor": "People will rely on you when things get stressful — a great quality for any team.",
   "Sensitive Soul": "Your strong feelings are a strength in creative and caring work.",
   "none": "You are well balanced, so you can fit into many kinds of roles."
  }
 },
 "gb": {
  "m": {
   "Otrovert": "Your answers show that you can enjoy people but rarely feel you belong to any group — you like to walk your own path.",
   "Introvert": "Your answers show that you recharge best with quiet time and a few close people.",
   "Extrovert": "Your answers show that you get your energy from people and lively places.",
   "Ambivert": "Your answers show that you move easily between social time and quiet time.",
   "Omnivert": "Your answers show that your social side changes strongly with your mood."
  },
  "l": {
   "hi": "You like planning ahead.",
   "lo": "You prefer to keep things flexible.",
   "mid": "You plan when needed but stay flexible."
  },
  "d": {
   "hi": "You make decisions with logic.",
   "lo": "You make decisions with your heart.",
   "mid": "You mix logic and feelings when deciding."
  },
  "e": {
   "hi": "You handle pressure calmly, which helps others trust you.",
   "lo": "You feel things strongly — short breaks and talking to someone you trust can help on stressful days.",
   "mid": "You usually stay steady, though big pressure can shake you a little."
  },
  "fit": {
   "Leader": "Leading a group project would suit you.",
   "Supporter": "You shine in teams where you can help others succeed.",
   "Creator": "Creative work like design, writing or new ideas would suit you.",
   "Realist": "Hands-on, practical work where results are visible would suit you.",
   "Planner": "Roles that need organising — like managing a project plan — would suit you.",
   "Free Spirit": "Work with variety and freedom would suit you more than a strict routine.",
   "Thinker": "Problem-solving work like coding or analysis would suit you.",
   "Empath": "Work that helps people, like teaching or counselling, would suit you.",
   "Anchor": "People will rely on you when things get stressful — a great quality for any team.",
   "Sensitive Soul": "Your strong feelings are a strength in creative and caring work.",
   "none": "You are well balanced, so you can fit into many kinds of roles."
  }
 },
 "es": {
  "m": {
   "Otrovert": "Tus respuestas muestran que puedes disfrutar de la gente, pero rara vez sientes que perteneces a un grupo: te gusta seguir tu propio camino.",
   "Introvert": "Tus respuestas muestran que recargas energía con tiempo tranquilo y unas pocas personas cercanas.",
   "Extrovert": "Tus respuestas muestran que la gente y los lugares animados te dan energía.",
   "Ambivert": "Tus respuestas muestran que pasas con facilidad del tiempo social al tiempo tranquilo.",
   "Omnivert": "Tus respuestas muestran que tu lado social cambia mucho según tu ánimo."
  },
  "l": {
   "hi": "Te gusta planificar con antelación.",
   "lo": "Prefieres mantener las cosas flexibles.",
   "mid": "Planificas cuando hace falta, pero sigues siendo flexible."
  },
  "d": {
   "hi": "Tomas decisiones con lógica.",
   "lo": "Tomas decisiones con el corazón.",
   "mid": "Mezclas lógica y sentimientos al decidir."
  },
  "e": {
   "hi": "Manejas la presión con calma, y eso hace que los demás confíen en ti.",
   "lo": "Sientes las cosas con intensidad: en los días difíciles te ayudarán pequeñas pausas y hablar con alguien de confianza.",
   "mid": "Sueles mantenerte firme, aunque una gran presión puede afectarte un poco."
  },
  "fit": {
   "Leader": "Dirigir un proyecto de grupo encajaría contigo.",
   "Supporter": "Brillas en equipos donde puedes ayudar a otros a tener éxito.",
   "Creator": "Un trabajo creativo, como diseño, escritura o nuevas ideas, encajaría contigo.",
   "Realist": "Un trabajo práctico, con resultados visibles, encajaría contigo.",
   "Planner": "Los puestos que requieren organización, como gestionar el plan de un proyecto, encajarían contigo.",
   "Free Spirit": "Un trabajo con variedad y libertad te iría mejor que una rutina estricta.",
   "Thinker": "Un trabajo de resolver problemas, como programación o análisis, encajaría contigo.",
   "Empath": "Un trabajo que ayude a la gente, como la enseñanza o la orientación, encajaría contigo.",
   "Anchor": "La gente confiará en ti cuando haya tensión: una gran cualidad para cualquier equipo.",
   "Sensitive Soul": "Tus sentimientos intensos son una fortaleza en trabajos creativos y de cuidado.",
   "none": "Eres equilibrado, así que puedes encajar en muchos tipos de puestos."
  }
 },
 "it": {
  "m": {
   "Otrovert": "Le tue risposte mostrano che puoi stare bene con gli altri, ma raramente senti di appartenere a un gruppo: ti piace seguire la tua strada.",
   "Introvert": "Le tue risposte mostrano che ti ricarichi meglio con il tempo tranquillo e poche persone vicine.",
   "Extrovert": "Le tue risposte mostrano che prendi energia dalle persone e dai luoghi vivaci.",
   "Ambivert": "Le tue risposte mostrano che passi con facilità dal tempo sociale al tempo tranquillo.",
   "Omnivert": "Le tue risposte mostrano che il tuo lato sociale cambia molto con l'umore."
  },
  "l": {
   "hi": "Ti piace pianificare in anticipo.",
   "lo": "Preferisci mantenere le cose flessibili.",
   "mid": "Pianifichi quando serve, ma resti flessibile."
  },
  "d": {
   "hi": "Prendi decisioni con la logica.",
   "lo": "Prendi decisioni con il cuore.",
   "mid": "Unisci logica e sentimenti quando decidi."
  },
  "e": {
   "hi": "Gestisci la pressione con calma, e questo fa sì che gli altri si fidino di te.",
   "lo": "Senti le cose con intensità: nei giorni difficili possono aiutarti brevi pause e parlare con una persona di fiducia.",
   "mid": "Di solito resti saldo, anche se una forte pressione può scuoterti un po'."
  },
  "fit": {
   "Leader": "Guidare un progetto di gruppo farebbe per te.",
   "Supporter": "Dai il meglio nelle squadre in cui puoi aiutare gli altri a riuscire.",
   "Creator": "Un lavoro creativo, come design, scrittura o nuove idee, farebbe per te.",
   "Realist": "Un lavoro pratico, con risultati visibili, farebbe per te.",
   "Planner": "I ruoli che richiedono organizzazione, come gestire il piano di un progetto, farebbero per te.",
   "Free Spirit": "Un lavoro vario e libero ti si addice più di una routine rigida.",
   "Thinker": "Un lavoro di risoluzione dei problemi, come la programmazione o l'analisi, farebbe per te.",
   "Empath": "Un lavoro che aiuta le persone, come l'insegnamento o la consulenza, farebbe per te.",
   "Anchor": "Le persone conteranno su di te nei momenti di tensione: una grande qualità per qualsiasi squadra.",
   "Sensitive Soul": "I tuoi sentimenti intensi sono una forza nei lavori creativi e di cura.",
   "none": "Sei equilibrato, quindi puoi adattarti a molti tipi di ruoli."
  }
 }
};

/* Language names used in the AI prompt */
const LANG_PROMPT = {"en":"American English","gb":"British English","es":"Spanish","it":"Italian"};

const API = { TRAIT_TR, TYPE_TR, INSIGHT, LANG_PROMPT };
if (typeof module === 'object' && module.exports) module.exports = API;
else root.LANGC = API;
})(typeof window !== 'undefined' ? window : globalThis);
