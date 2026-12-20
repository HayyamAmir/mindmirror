
/* =========================================================
   MindMirror — languages (browser only)
   English (US) · English (UK) · Español · Italiano
   Every text is stored as [English US, English UK, Spanish, Italian].
   Needs data.js (TYPES, TRAITS, TRAIT_TR) to be loaded first.
   ========================================================= */
const LANGS = {
  en: { native: 'English (US)', short: 'EN-US', dir: 'ltr', html: 'en-US', locale: 'en-US' },
  gb: { native: 'English (UK)', short: 'EN-GB', dir: 'ltr', html: 'en-GB', locale: 'en-GB' },
  es: { native: 'Español',      short: 'ES',    dir: 'ltr', html: 'es',    locale: 'es-ES' },
  it: { native: 'Italiano',     short: 'IT',    dir: 'ltr', html: 'it',    locale: 'it-IT' },
};
const ORDER = ['en', 'gb', 'es', 'it'];


const K = {
  'nav.home': ['Home', 'Home', 'Inicio', 'Home'],
  'nav.about': ['About', 'About', 'Acerca de', 'Chi siamo'],
  'nav.test': ['Take Test', 'Take Test', 'Hacer el test', 'Fai il test'],
  'nav.types': ['Types', 'Types', 'Tipos', 'Tipi'],
  'nav.history': ['My Results', 'My Results', 'Mis resultados', 'I miei risultati'],
  'nav.stats': ['Statistics', 'Statistics', 'Estadísticas', 'Statistiche'],
  'nav.questions': ['Questions', 'Questions', 'Preguntas', 'Domande'],
  'nav.dashboard': ['Dashboard', 'Dashboard', 'Panel', 'Pannello'],
  'nav.userResults': ["Users' Results", "Users' Results", 'Resultados de usuarios', 'Risultati utenti'],
  'signup': ['Sign up', 'Sign up', 'Registrarse', 'Registrati'],
  'logout': ['Log out', 'Log out', 'Cerrar sesión', 'Esci'],
  'admin': ['admin', 'admin', 'admin', 'admin'],
  'lang.label': ['Language', 'Language', 'Idioma', 'Lingua'],
  'menu': ['Menu', 'Menu', 'Menú', 'Menu'],
  'totop': ['Back to top', 'Back to top', 'Volver arriba', 'Torna su'],
  'theme.toLight': ['Switch to light mode', 'Switch to light mode', 'Cambiar a modo claro', 'Passa al tema chiaro'],
  'theme.toDark': ['Switch to dark mode', 'Switch to dark mode', 'Cambiar a modo oscuro', 'Passa al tema scuro'],
  'foot.d1': ['MindMirror is a simple, friendly personality test that helps you see how you think, feel and connect with other people.', 'MindMirror is a simple, friendly personality test that helps you see how you think, feel and connect with other people.', 'MindMirror es un test de personalidad sencillo y cercano que te ayuda a ver cómo piensas, sientes y te relacionas con los demás.', 'MindMirror è un test di personalità semplice e cordiale che ti aiuta a vedere come pensi, senti e ti relazioni con gli altri.'],
  'foot.d2': ['Answer 20 short questions and discover your type, your strengths and where you can grow.', 'Answer 20 short questions and discover your type, your strengths and where you can grow.', 'Responde 20 preguntas breves y descubre tu tipo, tus fortalezas y en qué puedes crecer.', 'Rispondi a 20 brevi domande e scopri il tuo tipo, i tuoi punti di forza e dove puoi crescere.'],
  'foot.explore': ['Explore', 'Explore', 'Explorar', 'Esplora'],
  'foot.account': ['Account', 'Account', 'Cuenta', 'Account'],
  'foot.rights': ['All rights reserved.', 'All rights reserved.', 'Todos los derechos reservados.', 'Tutti i diritti riservati.'],
 
  'btn.take': ['Take the test', 'Take the test', 'Hacer el test', 'Fai il test'],
  'wait': ['Please wait…', 'Please wait…', 'Un momento…', 'Attendi…'],
  'str.h': ['Strengths', 'Strengths', 'Fortalezas', 'Punti di forza'],
  'grow.h': ['Grow in', 'Grow in', 'Para crecer', 'Da migliorare'],
  'err.h': ['Something went wrong', 'Something went wrong', 'Algo salió mal', 'Qualcosa è andato storto'],
  'err.home': ['Go home', 'Go home', 'Ir al inicio', 'Torna alla home'],
  'err.net': ['Cannot reach the server. Is "npm start" running?', 'Cannot reach the server. Is "npm start" running?', 'No se puede conectar con el servidor. ¿Está funcionando "npm start"?', 'Impossibile raggiungere il server. "npm start" è in esecuzione?'],
  'gate.login.h': ['Please log in', 'Please log in', 'Inicia sesión', 'Accedi'],
  'gate.login.p': ['This page shows your own data, so you need to log in first.', 'This page shows your own data, so you need to log in first.', 'Esta página muestra tus propios datos, así que primero debes iniciar sesión.', 'Questa pagina mostra i tuoi dati personali, quindi devi prima accedere.'],
  'gate.login.b': ['Log in / Sign up', 'Log in / Sign up', 'Iniciar sesión / Registrarse', 'Accedi / Registrati'],
  'gate.admin.h': ['Admins only', 'Admins only', 'Solo administradores', 'Solo amministratori'],
  'gate.admin.p': ['This page is for the admin. Log in with the admin account to continue.', 'This page is for the admin. Log in with the admin account to continue.', 'Esta página es para el administrador. Inicia sesión con la cuenta de administrador del archivo .', 'Questa pagina è per l\'amministratore. Accedi con l\'account amministratore indicato nel file .'],
  'gate.admin.b': ['Go to login', 'Go to login', 'Ir a iniciar sesión', 'Vai all\'accesso'],
  'home.tag': ['Personality test', 'Personality test', 'Test de personalidad', 'Test di personalità'],
  'home.h1': ['See yourself clearly', 'See yourself clearly', 'Mírate con claridad', 'Guardati con chiarezza'],
  'home.lead': ['Take a short personality test and find out your type, your strengths and where you can grow  in simple words.', 'Take a short personality test and find out your type, your strengths and where you can grow  in simple words.', 'Haz un breve test de personalidad y descubre tu tipo, tus fortalezas y en qué puedes crecer, explicado con palabras sencillas.', 'Fai un breve test di personalità e scopri il tuo tipo, i tuoi punti di forza e dove puoi crescere, spiegato in parole semplici.'],
  'home.start': ['Start the test', 'Start the test', 'Empezar el test', 'Inizia il test'],
  'home.explore': ['Explore the types', 'Explore the types', 'Ver los tipos', 'Scopri i tipi'],
  'home.stat1': ['Questions', 'Questions', 'Preguntas', 'Domande'],
  'home.stat2': ['Personality types', 'Personality types', 'Tipos de personalidad', 'Tipi di personalità'],
  'home.stat3': ['Traits measured', 'Traits measured', 'Rasgos medidos', 'Tratti misurati'],
  'home.types.h2': ['A few of the 15 types', 'A few of the 15 types', 'Algunos de los 15 tipos', 'Alcuni dei 15 tipi'],
  'home.how.tag': ['How it works', 'How it works', 'Cómo funciona', 'Come funziona'],
  'home.how.h2': ['Four simple steps', 'Four simple steps', 'Cuatro pasos sencillos', 'Quattro semplici passi'],
  'home.s1.t': ['Create an account', 'Create an account', 'Crea una cuenta', 'Crea un account'],
  'home.s1.p': ['Sign up free so your results are saved for you.', 'Sign up free so your results are saved for you.', 'Regístrate gratis para que tus resultados queden guardados.', 'Registrati gratis così i tuoi risultati vengono salvati.'],
  'home.s2.t': ['Answer 20 questions', 'Answer 20 questions', 'Responde 20 preguntas', 'Rispondi a 20 domande'],
  'home.s2.p': ['Simple agree/disagree and everyday-situation questions. Half of them change every time.', 'Simple agree/disagree and everyday-situation questions. Half of them change every time.', 'Preguntas sencillas de acuerdo/desacuerdo y situaciones cotidianas. La mitad cambia cada vez.', 'Semplici domande d\'accordo/disaccordo e situazioni quotidiane. Metà cambiano ogni volta.'],
  'home.s3.t': ['We score your traits', 'We score your traits', 'Puntuamos tus rasgos', 'Calcoliamo i tuoi tratti'],
  'home.s3.p': ['Each trait is scored from 0 to 100. Some questions are reverse-scored for fairness.', 'Each trait is scored from 0 to 100. Some questions are reverse-scored for fairness.', 'Cada rasgo se puntúa de 0 a 100. Algunas preguntas se puntúan al revés para que el resultado sea justo.', 'Ogni tratto riceve un punteggio da 0 a 100. Alcune domande sono a punteggio inverso, per un risultato equo.'],
  'home.s4.t': ['Read your insight', 'Read your insight', 'Lee tu análisis', 'Leggi la tua analisi'],
  'home.s4.p': ['See your type, style, strengths and where to grow — explained in simple words.', 'See your type, style, strengths and where to grow — explained in simple words.', 'Descubre tu tipo, tu estilo, tus fortalezas y en qué crecer, explicado con palabras sencillas.', 'Scopri il tuo tipo, il tuo stile, i punti di forza e dove crescere, spiegati in parole semplici.'],
  'home.traits.tag': ['What we measure', 'What we measure', 'Lo que medimos', 'Cosa misuriamo'],
  'home.traits.h2': ['Six personality traits', 'Six personality traits', 'Seis rasgos de personalidad', 'Sei tratti di personalità'],
  'home.cta.h2': ['Ready to meet yourself?', 'Ready to meet yourself?', '¿Listo para conocerte?', 'Pronto a conoscerti?'],
  'home.cta.p': ['It takes about five minutes. Your result is saved in your account.', 'It takes about five minutes. Your result is saved in your account.', 'Te llevará unos cinco minutos. Tu resultado se guarda en tu cuenta.', 'Ci vogliono circa cinque minuti. Il risultato viene salvato nel tuo account.'],
  'about.tag': ['About MindMirror', 'About MindMirror', 'Acerca de MindMirror', 'Chi è MindMirror'],
  'about.h1': ['A mirror for your mind', 'A mirror for your mind', 'Un espejo para tu mente', 'Uno specchio per la tua mente'],
  'about.lead': ['MindMirror is a simple personality test. It helps you notice how you think, feel and deal with people  so you can understand yourself better.', 'MindMirror is a simple personality test. It helps you notice how you think, feel and deal with people  so you can understand yourself better.', 'MindMirror es un test de personalidad sencillo. Te ayuda a notar cómo piensas, sientes y tratas con la gente, para que te entiendas mejor.', 'MindMirror è un semplice test di personalità. Ti aiuta a notare come pensi, senti e ti comporti con le persone, per capirti meglio.'],
  'about.what.h': ['What is MindMirror?', 'What is MindMirror?', '¿Qué es MindMirror?', 'Che cos\'è MindMirror?'],
  'about.what.p': ['It is a web app where you answer 20 short questions. Based on your answers we show your main type (Introvert, Extrovert, Ambivert, Omnivert or Otrovert), your style, and the traits that stand out in you.', 'It is a web app where you answer 20 short questions. Based on your answers we show your main type (Introvert, Extrovert, Ambivert, Omnivert or Otrovert), your style, and the traits that stand out in you.', 'Es una aplicación web en la que respondes 20 preguntas breves. Según tus respuestas, te mostramos tu tipo principal (Introvertido, Extrovertido, Ambivertido, Omnivertido u Otrovertido), tu estilo y los rasgos que más destacan en ti.', 'È un\'app web in cui rispondi a 20 brevi domande. In base alle risposte ti mostriamo il tuo tipo principale (Introverso, Estroverso, Ambiverso, Omniverso o Otroverso), il tuo stile e i tratti che spiccano in te.'],
  'about.does.h': ['What it does', 'What it does', 'Lo que hace', 'Cosa fa'],
  'about.does.1': ['Shows your personality type and style in plain, friendly language', 'Shows your personality type and style in plain, friendly language', 'Muestra tu tipo de personalidad y tu estilo con un lenguaje claro y cercano', 'Mostra il tuo tipo di personalità e il tuo stile con un linguaggio chiaro e cordiale'],
  'about.does.2': ['Scores six traits from 0 to 100 so you can see where you stand', 'Scores six traits from 0 to 100 so you can see where you stand', 'Puntúa seis rasgos de 0 a 100 para que veas dónde estás', 'Assegna un punteggio da 0 a 100 a sei tratti, così vedi dove ti trovi'],
  'about.does.3': ['Lists your strengths and the areas where you can grow', 'Lists your strengths and the areas where you can grow', 'Enumera tus fortalezas y los aspectos en los que puedes crecer', 'Elenca i tuoi punti di forza e gli aspetti in cui puoi crescere'],
  'about.does.4': ['Saves every result in your account so you can compare over time', 'Saves every result in your account so you can compare over time', 'Guarda cada resultado en tu cuenta para que puedas compararlos con el tiempo', 'Salva ogni risultato nel tuo account, così puoi confrontarli nel tempo'],
  'about.does.5': ['Changes half of the questions every time, so each test feels fresh', 'Changes half of the questions every time, so each test feels fresh', 'Cambia la mitad de las preguntas cada vez, así cada test se siente nuevo', 'Cambia metà delle domande ogni volta, così ogni test è diverso'],
  'about.not.h': ['What it does not do', 'What it does not do', 'Lo que no hace', 'Cosa non fa'],
  'about.not.1': ['It is not a medical or clinical test and cannot diagnose anything', 'It is not a medical or clinical test and cannot diagnose anything', 'No es una prueba médica ni clínica y no puede diagnosticar nada', 'Non è un test medico o clinico e non può diagnosticare nulla'],
  'about.not.2': ['It does not put you in a box — people change, and so can your results', 'It does not put you in a box — people change, and so can your results', 'No te encasilla: las personas cambian, y tus resultados también', 'Non ti chiude in una scatola: le persone cambiano, e anche i risultati'],
  'about.not.3': ['It does not share your answers with other users', 'It does not share your answers with other users', 'No comparte tus respuestas con otros usuarios', 'Non condivide le tue risposte con altri utenti'],
  'about.not.4': ['It does not replace advice from a doctor or counselor', 'It does not replace advice from a doctor or counsellor', 'No sustituye el consejo de un médico o de un orientador', 'Non sostituisce il consiglio di un medico o di un consulente'],
  'about.how.h': ['How it works', 'How it works', 'Cómo funciona', 'Come funziona'],
  'about.how.1.t': ['Answer', 'Answer', 'Responder', 'Rispondi'],
  'about.how.1.p': ['20 questions: 10 are always the same and 10 are picked from a larger pool, mixed together.', '20 questions: 10 are always the same and 10 are picked from a larger pool, mixed together.', '20 preguntas: 10 son siempre las mismas y 10 se eligen de un banco más grande, todas mezcladas.', '20 domande: 10 sono sempre le stesse e 10 vengono scelte da un insieme più ampio, tutte mescolate.'],
  'about.how.2.t': ['Score', 'Score', 'Puntuar', 'Punteggio'],
  'about.how.2.p': ['Every answer gives points to one of six traits. Some questions are reverse-scored so that one-sided answers do not unfairly push the result.', 'Every answer gives points to one of six traits. Some questions are reverse-scored so that one-sided answers do not unfairly push the result.', 'Cada respuesta suma puntos a uno de los seis rasgos. Algunas preguntas se puntúan al revés para que las respuestas extremas no inclinen el resultado injustamente.', 'Ogni risposta assegna punti a uno dei sei tratti. Alcune domande sono a punteggio inverso, così le risposte estreme non falsano il risultato.'],
  'about.how.3.t': ['Match', 'Match', 'Encajar', 'Abbinamento'],
  'about.how.3.p': ['Your social-energy score decides your main type. The trait that stands out most gives your style.', 'Your social-energy score decides your main type. The trait that stands out most gives your style.', 'Tu puntuación de energía social decide tu tipo principal. El rasgo que más destaca te da tu estilo.', 'Il punteggio di energia sociale decide il tuo tipo principale. Il tratto che spicca di più ti dà lo stile.'],
  'about.how.4.t': ['Understand', 'Understand', 'Comprender', 'Capire'],
  'about.how.4.p': ['You get a short explanation, your strengths and areas to grow. AI writes it in your language; if AI is busy, a built-in explanation is shown.', 'You get a short explanation, your strengths and areas to grow. AI writes it in your language; if AI is busy, a built-in explanation is shown.', 'Recibes una breve explicación, tus fortalezas y los aspectos para crecer. La IA la escribe en tu idioma; si está ocupada, se muestra una explicación integrada.', 'Ricevi una breve spiegazione, i tuoi punti di forza e gli aspetti da migliorare. L\'IA la scrive nella tua lingua; se è occupata, viene mostrata una spiegazione integrata.'],
  'about.priv.h': ['Your data', 'Your data', 'Tus datos', 'I tuoi dati'],
  'about.priv.p': ['Your password is stored in a protected (hashed) form. Your results belong to your account and only you can see or delete them.', 'Your password is stored in a protected (hashed) form. Your results belong to your account and only you can see or delete them.', 'Tu contraseña se guarda de forma protegida (cifrada). Tus resultados pertenecen a tu cuenta y solo tú puedes verlos o borrarlos.', 'La tua password è salvata in forma protetta (cifrata). I risultati appartengono al tuo account e solo tu puoi vederli o eliminarli.'],
  'login.h1': ['Welcome to MindMirror', 'Welcome to MindMirror', 'Bienvenido a MindMirror', 'Benvenuto in MindMirror'],
  
  'login.chip1': ['Passwords are protected', 'Passwords are protected', 'Contraseñas protegidas', 'Password protette'],
  'login.chip2': ['Results saved to your account', 'Results saved to your account', 'Resultados guardados en tu cuenta', 'Risultati salvati nel tuo account'],
  'login.chip3': ['4 languages', '4 languages', '4 idiomas', '4 lingue'],
  'f.email': ['Email', 'Email', 'Correo electrónico', 'Email'],
  'f.password': ['Password', 'Password', 'Contraseña', 'Password'],
  'f.name': ['Full name', 'Full name', 'Nombre completo', 'Nome e cognome'],
  'f.confirm': ['Confirm password', 'Confirm password', 'Confirmar contraseña', 'Conferma password'],
  'ph.name': ['Name', 'Name', 'Nombre', 'Nome'],
  'ph.pass': ['At least 8 characters', 'At least 8characters', 'Al menos 8 caracteres', 'Almeno 8 caratteri'],
  'btn.create': ['Create account', 'Create account', 'Crear cuenta', 'Crea account'],

  'err.email': ['Enter a valid email address.', 'Enter a valid email address.', 'Introduce un correo electrónico válido.', 'Inserisci un indirizzo email valido.'],
  'err.pass8': ['Password must have at least 8 characters.', 'Password must have at least 8 characters.', 'La contraseña debe tener al menos 8 caracteres.', 'La password deve avere almeno 8 caratteri.'],
  'err.name': ['Name must have at least 2 characters.', 'Name must have at least 2 characters.', 'El nombre debe tener al menos 2 caracteres.', 'Il nome deve avere almeno 2 caratteri.'],
  'err.match': ['The two passwords do not match.', 'The two passwords do not match.', 'Las dos contraseñas no coinciden.', 'Le due password non coincidono.'],
  'test.tag': ['Personality Test', 'Personality Test', 'Test de personalidad', 'Test di personalità'],
  'test.h1': ['Before you start', 'Before you start', 'Antes de empezar', 'Prima di iniziare'],
  'test.lead': ['Answer honestly  there are no right or wrong answers. Choose what you usually do, not what you think is best.', 'Answer honestly  there are no right or wrong answers. Choose what you usually do, not what you think is best.', 'Responde con sinceridad: no hay respuestas correctas ni incorrectas. Elige lo que sueles hacer, no lo que crees que es mejor.', 'Rispondi con sincerità: non ci sono risposte giuste o sbagliate. Scegli quello che fai di solito, non quello che ritieni migliore.'],
  'test.c1': ['{n} questions', '{n} questions', '{n} preguntas', '{n} domande'],
  'test.c1n': ['Agree / disagree and situation questions', 'Agree / disagree and situation questions', 'Preguntas de acuerdo/desacuerdo y de situaciones', 'Domande d\'accordo/disaccordo e su situazioni'],
  'test.c2': ['About {n} minutes', 'About {n} minutes', 'Unos {n} minutos', 'Circa {n} minuti'],
  'test.c2n': ['Go back any time to change an answer', 'Go back any time to change an answer', 'Puedes volver atrás para cambiar una respuesta', 'Puoi tornare indietro per cambiare una risposta'],
  'test.c3': ['Fresh every time', 'Fresh every time', 'Distinto cada vez', 'Diverso ogni volta'],
  'test.c3n': ['Half of the questions change on every test', 'Half of the questions change on every test', 'La mitad de las preguntas cambia en cada test', 'Metà delle domande cambia a ogni test'],
  'test.keys': ['Tip: press 1–5 to answer and Enter for next.', 'Tip: press 1–5 to answer and Enter for next.', 'Consejo: pulsa 1–5 para responder y Enter para seguir.', 'Suggerimento: premi 1–5 per rispondere e Invio per proseguire.'],
  'test.loading': ['Loading questions…', 'Loading questions…', 'Cargando preguntas…', 'Caricamento domande…'],
  'test.start': ['Start the test', 'Start the test', 'Empezar el test', 'Inizia il test'],
  'test.q': ['Question {i} of {n}', 'Question {i} of {n}', 'Pregunta {i} de {n}', 'Domanda {i} di {n}'],
  'test.done': ['{p}% done', '{p}% done', '{p}% completado', '{p}% completato'],
  'test.back': ['Back', 'Back', 'Atrás', 'Indietro'],
  'test.next': ['Next', 'Next', 'Siguiente', 'Avanti'],
  'test.see': ['See my result', 'See my result', 'Ver mi resultado', 'Vedi il risultato'],
  'test.working': ['Reading your answers…', 'Reading your answers…', 'Leyendo tus respuestas…', 'Stiamo leggendo le tue risposte…'],
  'test.workingp': ['Calculating your trait scores and writing your insight.', 'Calculating your trait scores and writing your insight.', 'Calculando tus rasgos y escribiendo tu análisis.', 'Calcoliamo i tuoi tratti e scriviamo la tua analisi.'],
  'test.answerall': ['Please answer every question.', 'Please answer every question.', 'Responde todas las preguntas, por favor.', 'Rispondi a tutte le domande.'],
  'lk.0': ['Strongly disagree', 'Strongly disagree', 'Totalmente en desacuerdo', 'Per niente d\'accordo'],
  'lk.25': ['Disagree', 'Disagree', 'En desacuerdo', 'In disaccordo'],
  'lk.50': ['Neutral', 'Neutral', 'Neutral', 'Neutrale'],
  'lk.75': ['Agree', 'Agree', 'De acuerdo', 'D\'accordo'],
  'lk.100': ['Strongly agree', 'Strongly agree', 'Totalmente de acuerdo', 'Completamente d\'accordo'],
  'res.title': ['Your personality type is', 'Your personality type is', 'Tu tipo de personalidad es', 'Il tuo tipo di personalità è'],
  'res.style': ['Style: {style}', 'Style: {style}', 'con estilo {style}', 'con stile {style}'],
  'res.balanced': ['with a well-balanced style', 'with a well-balanced style', 'con un estilo equilibrado', 'con uno stile equilibrato'],
  'res.match': ['{n}% match', '{n}% match', '{n}% de coincidencia', 'corrispondenza {n}%'],
  'res.retake': ['Retake test', 'Retake test', 'Repetir el test', 'Rifai il test'],
  'res.copy': ['Copy result', 'Copy result', 'Copiar resultado', 'Copia risultato'],
  'res.copied': ['Result copied', 'Result copied', 'Resultado copiado', 'Risultato copiato'],
  'res.nocopy': ['Copy is not allowed here', 'Copy is not allowed here', 'Aquí no se permite copiar', 'Qui non è possibile copiare'],
  'res.attempt': ['Attempt #{n}', 'Attempt #{n}', 'Intento n.º {n}', 'Tentativo n. {n}'],
  'res.profile': ['Your trait profile', 'Your trait profile', 'Tu perfil de rasgos', 'Il tuo profilo dei tratti'],
  'res.oth': ['Otherness score · {n}%', 'Otherness score · {n}%', 'Puntuación de alteridad · {n}%', 'Punteggio di alterità · {n}%'],
  'res.othnote': ['Otrovert is a new idea (psychiatrist Rami Kaminski, 2025) and not yet an established type in psychology research.', 'Otrovert is a new idea (psychiatrist Rami Kaminski, 2025) and not yet an established type in psychology research.', 'Otrovertido es una idea nueva (psiquiatra Rami Kaminski, 2025) y aún no es un tipo establecido en la investigación psicológica.', 'Otroverso è un\'idea nuova (psichiatra Rami Kaminski, 2025) e non è ancora un tipo consolidato nella ricerca psicologica.'],
  'res.ai': ['AI insight', 'AI insight', 'Análisis con IA', 'Analisi con IA'],
  'res.ai.gemini': ['Written by Google Gemini from your answers.', 'Written by Google Gemini from your answers.', 'Escrito por Google Gemini a partir de tus respuestas.', 'Scritto da Google Gemini in base alle tue risposte.'],
  'res.ai.rules': ['Written by MindMirror\'s built-in rules (AI was not available).', 'Written by MindMirror\'s built-in rules (AI was not available).', 'Escrito por las reglas integradas de MindMirror (la IA no estaba disponible).', 'Scritto dalle regole integrate di MindMirror (l\'IA non era disponibile).'],
  'res.top3': ['Your top 3 styles', 'Your top 3 styles', 'Tus 3 estilos principales', 'I tuoi 3 stili principali'],
  'res.share': ['My MindMirror result: {t}', 'My MindMirror result: {t}', 'Mi resultado en MindMirror: {t}', 'Il mio risultato su MindMirror: {t}'],
  'res.none': ['No result yet', 'No result yet', 'Aún no hay resultados', 'Nessun risultato'],
  'res.nonep': ['Take the test to see your personality type.', 'Take the test to see your personality type.', 'Haz el test para ver tu tipo de personalidad.', 'Fai il test per scoprire il tuo tipo di personalità.'],
  'types.tag': ['Personality Types', 'Personality Types', 'Tipos de personalidad', 'Tipi di personalità'],
  'types.h1': ['15 types, in two groups', '15 types, in two groups', '15 tipos, en dos grupos', '15 tipi, in due gruppi'],
  'types.lead': ['Your result shows one main type (how you use your social energy) and one style (the trait that stands out most in you).', 'Your result shows one main type (how you use your social energy) and one style (the trait that stands out most in you).', 'Tu resultado muestra un tipo principal (cómo usas tu energía social) y un estilo (el rasgo que más destaca en ti).', 'Il risultato mostra un tipo principale (come usi la tua energia sociale) e uno stile (il tratto che spicca di più in te).'],
  'types.all': ['All 15', 'All 15', 'Los 15', 'Tutti e 15'],
  'types.main': ['Main types (5)', 'Main types (5)', 'Tipos principales (5)', 'Tipi principali (5)'],
  'types.styles': ['Styles (10)', 'Styles (10)', 'Estilos (10)', 'Stili (10)'],
  'types.search': ['Search a type or strength…', 'Search a type or strength…', 'Busca un tipo o una fortaleza…', 'Cerca un tipo o un punto di forza…'],
  'types.g.main': ['Main type · Social energy', 'Main type · Social energy', 'Tipo principal · Energía social', 'Tipo principale · Energia sociale'],
  'types.g.style': ['Style · {t} ({p})', 'Style · {t} ({p})', 'Estilo · {t} ({p})', 'Stile · {t} ({p})'],
  'pole.hi': ['high', 'high', 'alto', 'alto'],
  'pole.lo': ['low', 'low', 'bajo', 'basso'],
  'types.emerging': ['New, emerging idea (2025) — not yet an established type in psychology research.', 'New, emerging idea (2025) — not yet an established type in psychology research.', 'Idea nueva y emergente (2025): aún no es un tipo establecido en la investigación psicológica.', 'Idea nuova ed emergente (2025): non è ancora un tipo consolidato nella ricerca psicologica.'],
  'types.nomatch': ['No type matches “{q}”.', 'No type matches “{q}”.', 'Ningún tipo coincide con “{q}”.', 'Nessun tipo corrisponde a “{q}”.'],
  'hist.tag': ['My Results', 'My Results', 'Mis resultados', 'I miei risultati'],
  'hist.h1': ['Your past tests', 'Your past tests', 'Tus tests anteriores', 'I tuoi test precedenti'],
  'hist.lead': ['Every test you take is saved. Open one to see it again, or delete it.', 'Every test you take is saved. Open one to see it again, or delete it.', 'Cada test que haces se guarda. Ábrelo para verlo otra vez o bórralo.', 'Ogni test che fai viene salvato. Aprilo per rivederlo oppure eliminalo.'],
  'hist.taken': ['Tests taken', 'Tests taken', 'Tests realizados', 'Test svolti'],
  'hist.common': ['Most common type', 'Most common type', 'Tipo más frecuente', 'Tipo più frequente'],
  'hist.latest': ['Latest result', 'Latest result', 'Último resultado', 'Ultimo risultato'],
  'hist.empty': ['No results yet', 'No results yet', 'Aún no hay resultados', 'Nessun risultato'],
  'hist.emptyp': ['Take your first test to see it here.', 'Take your first test to see it here.', 'Haz tu primer test para verlo aquí.', 'Fai il tuo primo test per vederlo qui.'],
  'hist.view': ['View', 'View', 'Ver', 'Apri'],
  'hist.del': ['Delete', 'Delete', 'Borrar', 'Elimina'],
  'hist.cancel': ['Cancel', 'Cancel', 'Cancelar', 'Annulla'],
  'hist.delq': ['Delete this result?', 'Delete this result?', '¿Borrar este resultado?', 'Eliminare questo risultato?'],
  'hist.delp': ['This removes the result permanently. This cannot be undone.', 'This removes the result permanently. This cannot be undone.', 'El resultado se eliminará para siempre. No se puede deshacer.', 'Il risultato verrà eliminato definitivamente. L\'operazione non si può annullare.'],
  'hist.deleted': ['Result deleted', 'Result deleted', 'Resultado borrado', 'Risultato eliminato'],
  'res.pdf': ['Download PDF', 'Download PDF', 'Descargar PDF', 'Scarica PDF'],
  'res.pdf.making': ['Preparing PDF…', 'Preparing PDF…', 'Preparando el PDF…', 'Preparazione del PDF…'],
  'res.pdf.done': ['PDF downloaded', 'PDF downloaded', 'PDF descargado', 'PDF scaricato'],
  'res.pdf.fail': ['Could not create the PDF. Please try again.', 'Could not create the PDF. Please try again.', 'No se pudo crear el PDF. Inténtalo de nuevo.', 'Impossibile creare il PDF. Riprova.'],
  'pdf.report': ['Personality report', 'Personality report', 'Informe de personalidad', 'Report di personalità'],
  'pdf.for': ['Prepared for', 'Prepared for', 'Preparado para', 'Preparato per'],
  'prof.open': ['Open your profile', 'Open your profile', 'Abrir tu perfil', 'Apri il tuo profilo'],
  'prof.tag': ['Profile', 'Profile', 'Perfil', 'Profilo'],
  'prof.h1': ['Your profile', 'Your profile', 'Tu perfil', 'Il tuo profilo'],
  'prof.since': ['Joined {d}', 'Joined {d}', 'Miembro desde {d}', 'Iscritto dal {d}'],
  'prof.role.user': ['Member', 'Member', 'Miembro', 'Membro'],
  'prof.role.admin': ['Admin', 'Admin', 'Administrador', 'Amministratore'],
  'prof.edit.h': ['Edit your name', 'Edit your name', 'Cambiar tu nombre', 'Modifica il nome'],
  'prof.save': ['Save changes', 'Save changes', 'Guardar cambios', 'Salva modifiche'],
  'prof.saved': ['Profile updated', 'Profile updated', 'Perfil actualizado', 'Profilo aggiornato'],
  'prof.pw.h': ['Change password', 'Change password', 'Cambiar contraseña', 'Cambia password'],
  'prof.pw.cur': ['Current password', 'Current password', 'Contraseña actual', 'Password attuale'],
  'prof.pw.new': ['New password', 'New password', 'Nueva contraseña', 'Nuova password'],
  'prof.pw.saved': ['Password changed', 'Password changed', 'Contraseña cambiada', 'Password cambiata'],
  'prof.del.h': ['Delete account', 'Delete account', 'Eliminar cuenta', 'Elimina account'],
  'prof.del.p': ['This permanently deletes your account and all of your test results. It cannot be undone.', 'This permanently deletes your account and all of your test results. It cannot be undone.', 'Esto elimina para siempre tu cuenta y todos tus resultados. No se puede deshacer.', 'Questo elimina per sempre il tuo account e tutti i tuoi risultati. Non si può annullare.'],
  'prof.del.pw': ['Your password', 'Your password', 'Tu contraseña', 'La tua password'],
  'prof.del.type': ['Type DELETE to confirm', 'Type DELETE to confirm', 'Escribe DELETE para confirmar', 'Scrivi DELETE per confermare'],
  'prof.del.btn': ['Delete my account', 'Delete my account', 'Eliminar mi cuenta', 'Elimina il mio account'],
  'prof.del.done': ['Your account was deleted', 'Your account was deleted', 'Tu cuenta fue eliminada', 'Il tuo account è stato eliminato'],
  'prof.recent': ['Recent results', 'Recent results', 'Resultados recientes', 'Risultati recenti'],
  'prof.all': ['View all results', 'View all results', 'Ver todos los resultados', 'Vedi tutti i risultati'],
};

const UI = {};
ORDER.forEach((l, i) => { UI[l] = {}; for (const k in K) UI[l][k] = K[k][i]; });

let LANG = (() => {
  try { const v = JSON.parse(localStorage.getItem('mm_lang')); if (LANGS[v]) return v; } catch {}
  const nav = (navigator.language || 'en').toLowerCase();
  return nav.startsWith('es') ? 'es' : nav.startsWith('it') ? 'it' : nav === 'en-gb' ? 'gb' : 'en';
})();

/* t('key', { n: 5 }) → text in the current language (falls back to English) */
function t(key, vars) {
  let s = (UI[LANG] && UI[LANG][key]) || UI.en[key] || key;
  if (vars) for (const v in vars) s = s.split('{' + v + '}').join(vars[v]);
  return s;
}
function applyLangAttrs() {
  document.documentElement.lang = LANGS[LANG].html;
  document.documentElement.dir = LANGS[LANG].dir;
  document.documentElement.setAttribute('data-lang', LANG);
}
function setLang(l) {
  if (!LANGS[l]) return;
  LANG = l;
  try { localStorage.setItem('mm_lang', JSON.stringify(l)); } catch {}
  applyLangAttrs();
}
/* Translates static HTML marked with data-i18n (text), data-i18n-ph (placeholder), data-i18n-aria (aria-label) */
function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
  root.querySelectorAll('[data-i18n-ph]').forEach((el) => el.setAttribute('placeholder', t(el.dataset.i18nPh)));
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
}
applyLangAttrs();

/* ---- helpers for content that comes from data.js / the database ---- */
function tType(name) {                       // translated view of one personality type
  const b = TYPES[name], tr = (LANG !== 'en' && b.tr && b.tr[LANG]) || {};
  return { ...b, iconKey: b.icon, icon: icon(b.icon, 22), n: tr.n || name, tag: tr.tag || b.tag, desc: tr.desc || b.desc, str: tr.str || b.str, grow: tr.grow || b.grow };
}
function tTrait(k) {                         // translated name / low side / high side of a trait
  const b = SCALES[k], tr = LANG !== 'en' && TRAIT_TR[LANG] && TRAIT_TR[LANG][k];
  return { ...b, iconKey: b.icon, icon: icon(b.icon, 18), name: tr ? tr[0] : b.name, lo: tr ? tr[1] : b.lo, hi: tr ? tr[2] : b.hi };
}
function qText(q) { const tr = LANG !== 'en' && q.tr && q.tr[LANG]; return (tr && tr.text) || q.text; }
function qOptLabel(q, k) {                   // label of option k of a question
  if (q.kind === 'likert') return t('lk.' + q.options[k].score);
  const tr = LANG !== 'en' && q.tr && q.tr[LANG];
  return (tr && tr.options && tr.options[k]) || q.options[k].label;
}

