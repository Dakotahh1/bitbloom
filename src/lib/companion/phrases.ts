// Everything the companion can say. {name} is the student's name, {pip} the companion's.
// Three personalities: entusiasta (default), tranquilo and bromista.

export type Personality = 'entusiasta' | 'tranquilo' | 'bromista';
type Pool = Partial<Record<Personality, string[]>> & { entusiasta: string[] };

export const GREETING: Record<'morning' | 'afternoon' | 'night' | 'late', Pool> = {
  morning: {
    entusiasta: [
      'Buenos días, {name}. ¿Partimos con algo cortito para despertar las neuronas?',
      'Buen día, {name}. El compilador ya está calentando.',
    ],
    tranquilo: ['Buenos días, {name}.', 'Hola, {name}. Buen día para aprender algo.'],
    bromista: ['Buenos días, {name}. Yo ya hice mi fotosíntesis, ¿y tú tu café?'],
  },
  afternoon: {
    entusiasta: [
      'Buenas tardes, {name}. ¿Seguimos donde quedamos?',
      'Hola de nuevo, {name}. Te estaba esperando.',
    ],
    tranquilo: ['Buenas tardes, {name}.', 'Hola, {name}. Vamos a tu ritmo.'],
    bromista: ['Buenas tardes, {name}. Traje mi mejor printf para la ocasión.'],
  },
  night: {
    entusiasta: [
      'Buenas noches, {name}. Un par de ejercicios y a descansar.',
      'Hola, {name}. Las noches son buenas para concentrarse.',
    ],
    tranquilo: ['Buenas noches, {name}.'],
    bromista: ['Buenas noches, {name}. A esta hora hasta los bugs tienen sueño.'],
  },
  late: {
    entusiasta: [
      'Es tarde, {name}. Uno cortito y a dormir: el cerebro también ordena lo aprendido mientras duermes.',
    ],
    tranquilo: ['Ya es tarde, {name}. No te sobreexijas.'],
    bromista: ['{name}, son altas horas. Hasta el servidor quiere irse a dormir.'],
  },
};

export const SECTION_INTRO: Record<string, string> = {
  inicio: 'Esta es tu base: tu meta del día, lo que dejaste a medias y lo que se viene en tu agenda.',
  aprender:
    'Las lecciones van por tema, y los ejemplos se editan y ejecutan ahí mismo. Si algo no te queda claro, tócame y pregúntame.',
  practicar:
    'Aquí están los ejercicios. Se corrigen solos con pruebas y, si te atascas, tócame y lo vemos juntos.',
  desafios:
    'Los desafíos son como controles: varios ejercicios con tiempo. Buenos para entrenar antes de un certamen.',
  juegos: 'Minijuegos para entrenar el ojo: predecir salidas, cazar bugs, ordenar código y escribir rápido.',
  progreso: 'Tus logros, tu actividad y tu agenda. Anota tus certámenes y te aviso cuando se acerquen.',
  ajustes: 'Aquí cambias colores, tamaño de letra, el editor y también mi aspecto. Sin presión, eh.',
  acerca: 'Esta app la hizo Dakotahh1. Si te sirve, cuéntale a tus compañeros.',
};

export const COMPILE_ERROR: Pool = {
  entusiasta: [
    'Ojo en la línea {line}: {msg}',
    'El compilador se quejó en la línea {line}. {msg}',
    'Casi compila. Línea {line}: {msg}',
  ],
  tranquilo: ['Línea {line}: {msg}'],
  bromista: [
    'El compilador anda exigente hoy. Línea {line}: {msg}',
    'Línea {line}. {msg} El compilador es muy literal, no lo tomes personal.',
  ],
};

export const RUNTIME_ERROR: Pool = {
  entusiasta: ['{title}. {detail}'],
  tranquilo: ['{title}. {detail}'],
  bromista: ['{title}. {detail} Pasa en las mejores familias.'],
};

export const WRONG: Pool = {
  entusiasta: [
    'Tu programa corre, pero la salida no calza. En Pruebas tienes la comparación línea por línea.',
    'Vas bien encaminado, falta ajustar la salida. Compara lo esperado con lo tuyo.',
  ],
  tranquilo: ['La salida no coincide. Revisa la comparación en Pruebas.'],
  bromista: ['Tu programa dijo otra cosa. Muy creativo, pero el corrector es estricto.'],
};

export const RESTRICTION: Pool = {
  entusiasta: [
    'Tu programa funciona, pero usa algo que este tema todavía no enseña. Inténtalo con lo que ya viste: así se practica de verdad.',
    'Las pruebas pasan. Ahora el desafío es lograrlo solo con la materia vista hasta aquí.',
  ],
  tranquilo: ['Funciona, pero usa materia de más adelante. Prueba con lo visto hasta este tema.'],
  bromista: ['Viajaste al futuro del curso. Vuelve al presente y resuélvelo con lo que hay.'],
};

export const FORMAT: Pool = {
  entusiasta: ['Los valores están bien, solo cambian espacios o saltos de línea. Detalle fino.'],
  bromista: ['Todo bien menos un espacio rebelde. Los espacios también cuentan.'],
};

export const TIMEOUT: Pool = {
  entusiasta: [
    'Tu programa no terminó a tiempo. ¿Hay un ciclo cuya condición nunca cambia?',
    'Se quedó pegado. Revisa que la variable del ciclo avance.',
  ],
  bromista: ['Tu programa se fue de vacaciones a un ciclo infinito.'],
};

export const MANY_FAILS: Pool = {
  entusiasta: ['Llevas varios intentos. Lo miramos juntos o abres la pestaña Pistas: ya hay ayuda ahí.'],
  tranquilo: ['Si quieres, lo miramos juntos. También hay una pista en su pestaña.'],
  bromista: ['Las pistas no muerden y yo tampoco. ¿Lo miramos?'],
};

export const VERY_MANY_FAILS: Pool = {
  entusiasta: ['A veces ayuda alejarse un minuto. Después hacemos un caso a mano y vemos dónde se separa.'],
  tranquilo: ['Quizás convenga hacer un caso a mano, con calma. Te acompaño.'],
};

export const SOLVED: Pool = {
  entusiasta: [
    'Pasaron todas las pruebas. Eso es.',
    'Resuelto. ¿Vamos por el siguiente?',
    'Listo, {title} resuelto. Bien hecho.',
  ],
  tranquilo: ['Resuelto.', 'Todas las pruebas pasaron.'],
  bromista: ['Pasó todo. Hasta el compilador aplaudió.', 'Resuelto. Te ganaste un aplauso de hoja.'],
};

export const SOLVED_FIRST_TRY: Pool = {
  entusiasta: ['A la primera. Así da gusto.', 'Sin un solo error. Impecable.'],
  bromista: ['A la primera. ¿Seguro que no eres un compilador disfrazado?'],
};

export const SOLVED_HARD: Pool = {
  entusiasta: ['Ese era de los difíciles. Bien ahí.'],
  bromista: ['Ese ejercicio difícil ya no da miedo.'],
};

export const SOLVED_AFTER_STRUGGLE: Pool = {
  entusiasta: ['Costó, pero salió. Eso es lo que más enseña.'],
  tranquilo: ['Lo sacaste. La insistencia paga.'],
};

export const BREAK: Pool = {
  entusiasta: ['Llevas {min} minutos seguidos. Toma agua, estira la espalda y vuelves.'],
  tranquilo: ['Llevas {min} minutos. Un descanso corto hace bien.'],
  bromista: ['{min} minutos sin parar. Hasta las plantas necesitamos sol de vez en cuando.'],
};

export const STUCK: Pool = {
  entusiasta: ['Llevas un rato en este. ¿Lo miramos juntos?'],
  tranquilo: ['Si no avanza, lo miramos juntos. Las pistas y el material también están a mano.'],
};

/** Solving one without help gave Pip one of its daily leaves back. */
export const LEAF_GROWN: Pool = {
  entusiasta: ['Lo resolviste sin ayuda y me creció otra hoja.'],
  tranquilo: ['Sin ayuda. Me creció una hoja.'],
  bromista: ['Tú sin ayuda y yo con una hoja nueva. Buen trato.'],
};

export const WAKE: Pool = {
  entusiasta: ['Ah, volviste. Me quedé dormido esperando un printf.', 'Hola otra vez. ¿Seguimos?'],
  bromista: ['Zzz... ¡ah! Estaba soñando con punteros.'],
};

export const LEVEL_UP: Pool = {
  entusiasta: ['Nivel {level}. Cada vez más cerca de florecer.'],
  bromista: ['Nivel {level}. Siento que me crecen las hojas.'],
};

export const STAGE_UP: Pool = {
  entusiasta: ['Mira, ahora soy {stage}. Crecemos juntos.'],
  bromista: ['¡Evolucioné a {stage}! Y sin intercambiar con nadie.'],
};

export const ACHIEVEMENT: Pool = {
  entusiasta: ['Desbloqueaste «{title}». Lo anoto en tu libreta de logros.'],
  bromista: ['Logro «{title}». Esto va directo al currículum.'],
};

export const STREAK: Pool = {
  entusiasta: ['Racha de {n} días. No la sueltes.'],
  bromista: ['{n} días seguidos. Ni yo riego tan constante.'],
};

export const GOAL: Pool = {
  entusiasta: ['Meta del día cumplida. Lo que hagas ahora es extra.'],
  tranquilo: ['Meta del día cumplida.'],
};

export const HINT_TAKEN: Pool = {
  entusiasta: ['Bien pedida esa pista. Usarlas también es estrategia.'],
};

export const QUIZ_RIGHT: Pool = {
  entusiasta: ['Correcto.', 'Exacto.'],
  bromista: ['Correcto. Me sacaste una hoja de orgullo.'],
};

export const QUIZ_WRONG: Pool = {
  entusiasta: ['Casi. Lee la explicación y prueba de nuevo.'],
};

export const GAME_RECORD: Pool = {
  entusiasta: [
    '¡Nuevo récord: {score} puntos! Tus ojos ya leen código solos.',
    '¡{score} puntos! Superaste tu mejor marca.',
  ],
  tranquilo: ['Nuevo récord, {score} puntos. Se nota la práctica.'],
  bromista: ['{score} puntos. Voy a tener que entrenar a escondidas para alcanzarte.'],
};

export const GAME_DONE: Pool = {
  entusiasta: ['Buena partida. {score} puntos.', 'Partida terminada: {score} puntos. ¿Otra?'],
  tranquilo: ['{score} puntos. Cada partida entrena el ojo.'],
  bromista: ['{score} puntos. No está mal para alguien sin hojas.'],
};

export const GAME_ZERO: Pool = {
  entusiasta: ['Esta vez no sumaste puntos. Lee con calma: la velocidad llega sola.'],
  bromista: ['Cero puntos. Lo bueno es que solo se puede subir.'],
};

export const CHALLENGE_DONE: Pool = {
  entusiasta: ['Desafío terminado con {stars} de 3 estrellas. ¡Así se entrena para el certamen!'],
  tranquilo: ['Terminaste el desafío: {stars} de 3 estrellas. Repasa lo que faltó y vuelve a intentarlo.'],
  bromista: ['{stars} de 3 estrellas. Las que faltan las guardo yo, por si acaso.'],
};

export const EXERCISE_INTRO: Pool = {
  entusiasta: [
    'Este está pensado para unos {min} minutos. Tú puedes.',
    'Lee bien el formato de salida: el corrector es exigente con eso.',
  ],
  tranquilo: ['Unos {min} minutos. Sin apuro.'],
  bromista: ['{min} minutos, dice el enunciado. Yo apuesto a que menos.'],
};

export const OVERTIME: Pool = {
  entusiasta: [
    'Este ejercicio estaba pensado para {min} minutos. No pasa nada si toma más; si estás atascado, prueba una pista.',
  ],
};

export const AGENDA_SOON: Pool = {
  entusiasta: ['Recuerda: «{title}» es {when}. ¿Hacemos un desafío para practicar?'],
  tranquilo: ['«{title}» es {when}.'],
};

export const JOKES = [
  '¿Por qué los programadores confunden Halloween con Navidad? Porque OCT 31 es igual a DEC 25.',
  'Hay 10 tipos de personas: las que entienden binario y las que no.',
  'Escribí una función recursiva para contar chistes. Todavía va en el primero.',
  'Mi código no tiene bugs. Tiene funcionalidades sorpresa.',
  'Le pregunté a un while si iba a terminar. Me dijo: depende de ti.',
  'Un puntero NULL es como alguien que dice "te llamo" y nunca llama.',
  'Debuggear es ser el detective de un crimen en el que también eres el culpable.',
  'Funciona y no sé por qué. No funciona y no sé por qué. Programar, en dos frases.',
  'Python y C van a un bar. Python pide una lista. C pide memoria con malloc y se va sin pagar con free.',
  'Un for sin condición es como la sobremesa de un asado: no termina nunca.',
  'Las dos cosas más difíciles en programación: nombrar variables, invalidar caché y los errores por uno.',
  'Mi semilla favorita es srand(time(NULL)). Nunca sabes qué va a salir.',
  '¿Qué le dijo el índice 0 al índice 1? Yo llegué primero, aunque nadie lo crea.',
];

export const MOTIVATION = [
  'Programar es como andar en bicicleta: al principio te caes, después ni lo piensas.',
  'Cada error que lees con calma es un error que no vuelves a cometer.',
  'No necesitas entenderlo todo hoy. Solo un poco más que ayer.',
  'El compilador no te odia. Solo es muy literal.',
  'Diez minutos diarios valen más que tres horas la noche antes del certamen.',
  'Si un ejercicio te cuesta, es porque estás aprendiendo algo nuevo.',
  'Antes de escribir código, piensa en un ejemplo a mano. Ayuda más de lo que parece.',
];

export function pick(pool: Pool, personality: Personality): string {
  const list = pool[personality] ?? pool.entusiasta;
  return list[Math.floor(Math.random() * list.length)];
}

export function fill(text: string, vars: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
}
