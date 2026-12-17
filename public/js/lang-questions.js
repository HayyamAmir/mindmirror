/* =========================================================
   MindMirror — question translations (gb, es, it). English (US) text lives in data.js.
   A string = Agree/Disagree question. An array = [question, option 1, option 2, ...] in the same order as data.js.
   ========================================================= */
(function (root) {
const QTR = {
 "gb": {
  "Q02": "I enjoy being the centre of attention at gatherings.",
  "Q31": "I like to keep my room, desk and bag neat and organised."
 },
 "es": {
  "Q01": "Después de un día largo con mucha gente, necesito tiempo a solas y en silencio para recargarme.",
  "Q02": "Me gusta ser el centro de atención en las reuniones.",
  "Q03": "Prefiero escribir un mensaje antes que hacer una llamada.",
  "Q04": [
   "Tienes el fin de semana libre. ¿Qué te apetece más?",
   "Salir con un grupo grande de amigos",
   "Quedar con uno o dos amigos cercanos",
   "Quedarme en casa con una película o un libro",
   "Depende totalmente de mi ánimo ese día"
  ],
  "Q05": "Cuando tomo una decisión importante, confío más en los hechos que en mis sentimientos.",
  "Q06": "Me afecta durante mucho tiempo si hago daño a alguien, aunque sea sin querer.",
  "Q07": "Puedo hacer una crítica sincera aunque la otra persona se ponga triste.",
  "Q08": [
   "Un amigo está disgustado por una mala nota en un examen. Lo primero que haces es…",
   "Consolarlo y escuchar cómo se siente",
   "Ayudarle a ver qué falló y a planificar mejor",
   "Un poco de las dos cosas"
  ],
  "Q09": "Hago una lista de tareas o un plan antes de empezar el día.",
  "Q10": "A menudo dejo mi trabajo para el último momento.",
  "Q11": "Los cambios de planes repentinos me incomodan.",
  "Q12": [
   "Te vas de viaje. ¿Cómo te preparas?",
   "Plan completo: billetes, horarios y lugares reservados con antelación",
   "Un plan general, el resto sobre la marcha",
   "Sin plan: me gusta ver qué pasa"
  ],
  "Q13": "A menudo sueño despierto o imagino ideas e historias nuevas.",
  "Q14": "Prefiero los métodos probados antes que intentar algo nuevo.",
  "Q15": "En mi tiempo libre disfruto del arte, el diseño, la escritura o la música.",
  "Q16": [
   "Tu profesor propone un proyecto abierto, sin reglas. Te sientes…",
   "Ilusionado: puedo probar mi propia idea creativa",
   "Bien, pero me gustarían algunos ejemplos",
   "Preocupado: prefiero instrucciones claras"
  ],
  "Q17": "Mantengo la calma cuando las cosas salen mal.",
  "Q18": "Los problemas pequeños pueden arruinarme el día entero.",
  "Q19": "Me preocupa mucho lo que los demás piensan de mí.",
  "Q20": [
   "Cinco minutos antes de una presentación, te sientes…",
   "Relajado y preparado",
   "Un poco nervioso, pero con control",
   "Muy nervioso: el corazón me va a mil"
  ],
  "Q21": "En los proyectos de grupo, normalmente tomo la iniciativa.",
  "Q22": "Prefiero seguir instrucciones antes que darlas.",
  "Q23": "Me siento cómodo tomando decisiones por un grupo.",
  "Q24": [
   "Tu grupo no se pone de acuerdo sobre una idea. Tú…",
   "Tomas la iniciativa y decides el plan",
   "Propones votar para que todos sean escuchados",
   "Aceptas lo que el grupo elija"
  ],
  "Q25": "Incluso con mis amigos, a menudo siento que no formo parte del grupo de verdad.",
  "Q26": "Prefiero seguir mi propio camino antes que hacer lo que hace la mayoría.",
  "Q27": [
   "Tu clase crea un chat de grupo para un viaje. Tú…",
   "Me uno y hablo mucho: me encanta formar parte del grupo",
   "Me uno y respondo a veces",
   "Me uno, pero nunca siento que encajo",
   "No me uno: lo organizaré a mi manera"
  ],
  "Q28": "Me siento lleno de energía después de pasar tiempo con un grupo grande de gente.",
  "Q29": "Me resulta fácil empezar una conversación con alguien a quien acabo de conocer.",
  "Q30": "Cuando dos amigos discuten, decido quién tiene razón por los hechos, no por a quién aprecio más.",
  "Q31": "Me gusta tener mi habitación, mi escritorio y mi mochila ordenados.",
  "Q32": "Disfruto pensando en nuevas formas de hacer las cosas de cada día.",
  "Q33": "Después de un mal momento, puedo dejarlo atrás y seguir adelante rápido."
 },
 "it": {
  "Q01": "Dopo una lunga giornata con tante persone, ho bisogno di tempo da solo e in silenzio per ricaricarmi.",
  "Q02": "Mi piace essere al centro dell'attenzione durante gli incontri.",
  "Q03": "Preferisco scrivere un messaggio piuttosto che fare una telefonata.",
  "Q04": [
   "Hai il fine settimana libero. Cosa ti piace di più?",
   "Uscire con un grande gruppo di amici",
   "Vedermi con uno o due amici stretti",
   "Restare a casa con un film o un libro",
   "Dipende del tutto dal mio umore quel giorno"
  ],
  "Q05": "Quando prendo una decisione importante, mi fido più dei fatti che dei sentimenti.",
  "Q06": "Mi dispiace a lungo se ferisco qualcuno, anche per sbaglio.",
  "Q07": "Riesco a fare una critica sincera anche se l'altra persona ci resta male.",
  "Q08": [
   "Un amico è giù per un brutto voto all'esame. La prima cosa che fai è…",
   "Consolarlo e ascoltare come si sente",
   "Aiutarlo a capire cosa non ha funzionato e a organizzarsi meglio",
   "Un po' entrambe le cose"
  ],
  "Q09": "Faccio una lista di cose da fare o un piano prima di iniziare la giornata.",
  "Q10": "Spesso rimando il lavoro all'ultimo momento.",
  "Q11": "I cambi di programma improvvisi mi mettono a disagio.",
  "Q12": [
   "Stai partendo per un viaggio. Come ti prepari?",
   "Piano completo: biglietti, orari e posti prenotati in anticipo",
   "Un piano di massima, il resto sul momento",
   "Nessun piano: mi piace vedere cosa succede"
  ],
  "Q13": "Spesso sogno a occhi aperti o immagino idee e storie nuove.",
  "Q14": "Preferisco i metodi collaudati al provare qualcosa di nuovo.",
  "Q15": "Nel tempo libero mi piacciono l'arte, il design, la scrittura o la musica.",
  "Q16": [
   "Il tuo insegnante assegna un progetto libero, senza regole. Ti senti…",
   "Entusiasta: posso provare una mia idea creativa",
   "Bene, ma vorrei qualche esempio",
   "Preoccupato: preferisco istruzioni chiare"
  ],
  "Q17": "Resto calmo quando le cose vanno storte.",
  "Q18": "I piccoli problemi possono rovinarmi l'intera giornata.",
  "Q19": "Mi preoccupo molto di cosa pensano gli altri di me.",
  "Q20": [
   "Cinque minuti prima di una presentazione, ti senti…",
   "Rilassato e pronto",
   "Un po' nervoso, ma sotto controllo",
   "Molto agitato: il cuore mi batte forte"
  ],
  "Q21": "Nei progetti di gruppo di solito prendo l'iniziativa.",
  "Q22": "Preferisco seguire le istruzioni piuttosto che darle.",
  "Q23": "Mi sento a mio agio a prendere decisioni per un gruppo.",
  "Q24": [
   "Il tuo gruppo non riesce a mettersi d'accordo su un'idea. Tu…",
   "Prendi l'iniziativa e decidi il piano",
   "Proponi di votare così tutti vengono ascoltati",
   "Accetti quello che sceglie il gruppo"
  ],
  "Q25": "Anche con i miei amici, spesso sento di non far davvero parte del gruppo.",
  "Q26": "Preferisco seguire la mia strada piuttosto che fare come la maggior parte delle persone intorno a me.",
  "Q27": [
   "La tua classe crea una chat di gruppo per una gita. Tu…",
   "Entro e scrivo molto: adoro far parte del gruppo",
   "Entro e rispondo ogni tanto",
   "Entro, ma non mi sento mai a mio posto",
   "Non entro: mi organizzo a modo mio"
  ],
  "Q28": "Mi sento pieno di energia dopo aver passato del tempo con un grande gruppo di persone.",
  "Q29": "Mi viene facile iniziare una conversazione con qualcuno appena conosciuto.",
  "Q30": "Quando due amici litigano, decido chi ha ragione in base ai fatti, non a chi mi è più simpatico.",
  "Q31": "Mi piace tenere ordinati la mia stanza, la scrivania e lo zaino.",
  "Q32": "Mi piace pensare a modi nuovi di fare le cose di tutti i giorni.",
  "Q33": "Dopo un brutto momento, riesco a lasciarlo andare e ad andare avanti in fretta."
 }
};

/* Convert to the shape stored in MongoDB:  { es: { text, options: [..] }, ... } */
function build(code) {
  const out = {};
  for (const lang of Object.keys(QTR)) {
    const v = QTR[lang][code];
    if (v === undefined) continue;
    out[lang] = Array.isArray(v) ? { text: v[0], options: v.slice(1) } : { text: v };
  }
  return out;
}

const API = { QTR, buildQuestionTr: build };
if (typeof module === 'object' && module.exports) module.exports = API;
else root.LANGQ = API;
})(typeof window !== 'undefined' ? window : globalThis);
