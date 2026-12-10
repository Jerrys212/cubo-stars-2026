export type Place = 1 | 2 | 3;
export type PhraseFx = "glitch" | "mega" | "mega2";

export interface Phrase {
  // *palabras* se pintan doradas y \n parte el renglón.
  text: string;
  fx?: PhraseFx;
  gold?: boolean;
  durationMs?: number;
}

export const PARTICIPANTS: readonly string[] = [
  "Germán Argüelles",
  "Renata Reyes",
  "María Emilia",
  "Luis Montiel",
  "Miguel Angel",
  "Fernanda Zamora",
  "Daniel Vargas",
  "Brenda Elizalde",
  "Salvador Cabeza",
];

// El sorteo se ve al azar, pero siempre cae en estos nombres.
export const WINNERS: Readonly<Record<Place, string>> = {
  3: "Brenda Elizalde",
  2: "Renata Reyes",
  1: "Fernanda Zamora",
};

export const INTRO_PHRASES: readonly Phrase[] = [
  { text: "SE ATREVIERON A CREAR" },
  { text: "SE CONVIRTIERON EN EDITORES" },
  { text: "ESCRIBIERON GUIONES" },
  { text: "CREARON HISTORIAS Y CONTENIDOS" },
  { text: "HICIERON BLOGS" },
  { text: "DESCUBRIERON NUEVAS HABILIDADES" },
  { text: "", durationMs: 1300 },
  { text: "PLOT TWIST…", fx: "glitch", gold: true, durationMs: 3400 },
  { text: "¡HICIERON MARKETING!", fx: "mega", gold: true, durationMs: 3800 },
  { text: "SÓLO NECESITABAN UN PEQUEÑO EMPUJÓN PARA DESCUBRIRLO.", durationMs: 3400 },
  { text: "PERO TODA GRAN HISTORIA TIENE SUS ESTRELLAS…", durationMs: 3200 },
  { text: "Y HOY ES… MOMENTO DE DESCUBRIRLAS.", durationMs: 3600 },
];

export const OUTRO_PHRASES: readonly Phrase[] = [
  { text: "¡ESPEREN!\nUNA ÚLTIMA COSA…", durationMs: 3000 },
  { text: "CADA UNO DE USTEDES FUE PARTE DE ESTA *HISTORIA*", durationMs: 3200 },
  { text: "CADA IDEA" },
  { text: "CADA PUBLICACIÓN" },
  { text: "CADA INTENTO" },
  { text: "HICIERON QUE *CUBO STARS* FUERA MUCHO MÁS…", durationMs: 3200 },
  { text: "¡DEMOSTRARON QUE LAS GRANDES COSAS SE *CONSTRUYEN JUNTOS!*", durationMs: 3600 },
  { text: "GRACIAS POR BRILLAR", fx: "mega2", gold: true, durationMs: 2600 },
];

export const DURATIONS = {
  sceneLeaveMs: 700,
  countdownTickMs: 1000,
  introCountdownFrom: 10,
  finalCountdownFrom: 5,
  phraseDefaultMs: 2500,
  phraseStartDelayMs: 600,
  introReadyToDrawMs: 3400,
  secondPlaceTransitionMs: 4200,
  suspenseMs: 4600,
  teaseFirstMs: 400,
  teaseSecondMs: 3400,
  teaseEndMs: 7400,
  drawKickoffMs: 120,
  drawSettleMs: 250,
  drawAutoAdvanceMs: 2800,
  drawSpinSeconds: { regular: 7, first: 10 },
  drawEasing: "cubic-bezier(.4,.2,.3,1)",
  reelLength: { regular: 48, first: 74 },
  sealFadeSeconds: 1.6,
  sealLeadSeconds: 2.4,
} as const;

export const IMAGES = {
  logo: "/images/logo.png",
  mascot: "/images/cubo.png",
  screenshots: [1, 2, 3, 4, 5, 6].map((n) => `/images/captura-${n}.png`),
};

export const TEXT = {
  welcome: { title: "BIENVENIDOS", button: "INICIAR" },
  next: "→",
  nextLabel: "SIGUIENTE",
  back: "← REGRESAR",
  countdown: { corner: "THE SHOW IS ABOUT TO BEGIN" },
  logoAlt: "MÉXICO AL CUBO",
  mascotAlt: "CUBO, LA MASCOTA DE MÉXICO AL CUBO",
  cover: {
    kicker: "MÉXICO AL CUBO PRESENTA",
    title: "CUBO STARS 2026",
    subtitle: "THE FINAL SHOW",
    tagline: "UNA EDICIÓN. MUCHAS ESTRELLAS. UNA GRAN HISTORIA.",
    button: "COMENZAR →",
  },
  collage: {
    kicker: "CUBO STARS 2026",
    title: "¡MIRA TODO LO QUE *CREARON!*",
    placeholder: "CAPTURA AQUÍ",
    cards: [
      "IDEAS QUE INSPIRAN",
      "CREAR ES ATREVERSE",
      "▶ PLAY",
      "DESLIZA Y DESCUBRE →",
      "HISTORIAS CON IMPACTO",
      "MOMENTOS QUE BRILLAN",
    ],
  },
  sequence: {
    introMessage: "LA PRIMERA ESTRELLA ESTÁ POR APARECER…",
    introReady: "¿ESTÁN LISTOS?",
  },
  draw: {
    kicker: "EN VIVO",
    titles: { 3: "TERCER LUGAR", 2: "SEGUNDO LUGAR", 1: "PRIMER LUGAR" } satisfies Record<Place, string>,
    idle: "¿QUIÉN SERÁ?",
    start: "INICIAR REVELACIÓN",
    spinning: "REVELANDO…",
    found: "¡TENEMOS ESTRELLA!",
    sealTitle: "LA ESTRELLA HA SIDO ELEGIDA",
  },
  winners: {
    3: {
      place: "TERCER LUGAR",
      tag: "¡TU CREATIVIDAD BRILLÓ!",
      body: "POR ATREVERTE A CREAR, COMPARTIR TUS IDEAS Y DEMOSTRAR QUE SIEMPRE HAY UNA NUEVA FORMA DE CONSTRUIR HISTORIAS. ¡FELICIDADES!",
    },
    2: {
      place: "SEGUNDO LUGAR",
      tag: "¡UNA ESTRELLA IMPARABLE!",
      body: "TU CREATIVIDAD, INICIATIVA Y CONSTANCIA FUERON CONSTRUYENDO ALGO EXTRAORDINARIO. ¡FELICIDADES!",
    },
    1: {
      place: "PRIMER LUGAR",
      tag: "¡CONSTRUCTOR DE ESTRELLAS!",
      body: "TE LLEVAS LA ESTRELLA MÁS BRILLANTE DE ESTA EDICIÓN. CON TU COMPROMISO, CREATIVIDAD Y ENTUSIASMO CONSTRUISTE ALGO EXTRAORDINARIO. ¡FELICIDADES!",
    },
  } satisfies Record<Place, { place: string; tag: string; body: string }>,
  secondPlaceTransition: "¿QUIÉN OCUPARÁ EL SEGUNDO LUGAR?",
  lastStar: { title: "SOLO QUEDA UNA ESTRELLA", button: "¿LISTOS?" },
  suspense: "Y EL GANADOR ES",
  podium: {
    titleFirstLine: "TRES ESTRELLAS QUE DEMOSTRARON QUE LAS",
    titleSecondLine: "GRANDES IDEAS SE CONSTRUYEN.",
  },
  tease: { first: "¿CREÍAN QUE ESTO ERA TODO?", second: "NOS VEMOS PRONTO" },
  closing: { brand: "CUBO STARS", year: "2027", tagline: "TO BE CONTINUED" },
  reset: "↻ Reiniciar",
  missingName: "—",
};
