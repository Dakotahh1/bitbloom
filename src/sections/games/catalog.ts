// What each game is, how a round goes and what each level covers. The hub lists the games in
// groups, and the lobby shows the rules and the level topics before you play.
import type { LangId } from '$lib/content/types';
import type { IconName } from '$lib/icons';
import type { GameId, GameLevel } from './record';

export interface GameInfo {
  id: GameId;
  name: string;
  icon: IconName;
  /** Petal family. */
  color: string;
  /** One line for the list. */
  line: string;
  /** How long a round lasts. */
  format: string;
  /** How a round goes, shown in the lobby. */
  rules: string[];
}

export const GROUPS: { title: string; games: GameInfo[] }[] = [
  {
    title: 'Leer código',
    games: [
      {
        id: 'outputRush',
        name: 'Predice la salida',
        icon: 'eye',
        color: 'c-sky',
        line: 'Lee el código y elige lo que imprime.',
        format: '60 segundos de juego',
        rules: [
          'Tienes 60 segundos de juego. Al responder, el reloj se detiene.',
          'Si fallas, lee la explicación y sigue cuando quieras.',
          'Las rachas multiplican los puntos, hasta por tres.',
        ],
      },
      {
        id: 'trace',
        name: 'Traza',
        icon: 'path',
        color: 'c-sun',
        line: 'Sigue el programa y escribe exactamente lo que imprime.',
        format: '6 programas, con cronómetro',
        rules: [
          'Escribe la salida tal cual, sin opciones para elegir.',
          'Cada acierto da 20 puntos, y hasta 10 más si respondes rápido.',
          'El cronómetro se detiene mientras lees cada respuesta.',
        ],
      },
      {
        id: 'fill',
        name: 'Completa',
        icon: 'pencil-simple',
        color: 'c-grape',
        line: 'Elige la pieza que falta para que el programa imprima lo pedido.',
        format: '60 segundos de juego',
        rules: [
          'Ves el programa con un hueco y lo que debe imprimir.',
          'Solo una de las cuatro opciones lo logra: las demás imprimen otra cosa o fallan.',
          'El reloj se detiene al responder, y las rachas multiplican los puntos.',
        ],
      },
    ],
  },
  {
    title: 'Corregir y armar',
    games: [
      {
        id: 'bugHunt',
        name: 'Caza el bug',
        icon: 'bug',
        color: 'c-pink',
        line: 'Cada programa tiene una línea con un error. Encuéntrala.',
        format: '90 segundos de juego',
        rules: [
          'Haz clic en la línea que causa el error. Tienes dos intentos por programa.',
          'Encontrarlo en menos de 12 segundos da puntos extra.',
          'El reloj se detiene mientras lees la corrección.',
        ],
      },
      {
        id: 'parsons',
        name: 'Ordena el código',
        icon: 'puzzle-piece',
        color: 'c-lime',
        line: 'Las líneas de un programa están revueltas. Ponlas en orden.',
        format: '5 programas, con cronómetro',
        rules: [
          'Pasa las líneas a tu programa en orden y comprueba.',
          'Acertar al primer intento da 25 puntos; cada intento extra resta 5.',
          'El cronómetro se detiene cuando el programa queda bien.',
        ],
      },
    ],
  },
  {
    title: 'Rapidez',
    games: [
      {
        id: 'pairs',
        name: 'Parejas',
        icon: 'equals',
        color: 'c-sky',
        line: 'Une cada expresión con el valor que imprime, contra el reloj.',
        format: '3 tableros de 6 parejas',
        rules: [
          'Elige una expresión y luego su valor, o al revés.',
          'Cada error suma 3 segundos a tu tiempo y resta 5 puntos.',
          'Terminar antes de dos minutos da puntos extra.',
        ],
      },
      {
        id: 'typing',
        name: 'Teclado veloz',
        icon: 'keyboard',
        color: 'c-tangerine',
        line: 'Escribe código real rápido y sin errores. La sangría se pone sola.',
        format: 'Un programa',
        rules: [
          'El cronómetro parte con tu primera tecla.',
          'El puntaje son tus palabras por minuto multiplicadas por tu precisión.',
          'Al pulsar Enter, la sangría de la línea siguiente se pone sola.',
        ],
      },
    ],
  },
];

export const GAMES: GameInfo[] = GROUPS.flatMap((g) => g.games);

export function gameInfo(id: string | null): GameInfo | undefined {
  return GAMES.find((g) => g.id === id);
}

/** What the programs of each level use, following the course. */
export const LEVEL_TOPICS: Record<LangId, Record<GameLevel, string>> = {
  c: {
    1: 'Variables, operadores y decisiones',
    2: 'Ciclos, funciones y arreglos',
    3: 'Punteros, cadenas, structs y memoria',
  },
  python: {
    1: 'Variables, operadores y decisiones',
    2: 'Ciclos y funciones',
    3: 'Listas, tuplas y cadenas',
  },
  java: {
    1: 'Tipos, decisiones, ciclos y arreglos',
    2: 'Clases, objetos y colecciones',
    3: 'Herencia, interfaces y excepciones',
  },
  datos: {
    1: 'Arreglos de NumPy y operaciones vectorizadas',
    2: 'Series y DataFrames: seleccionar, filtrar y ordenar',
    3: 'Limpiar, agrupar y combinar tablas',
  },
  estructuras: {
    1: 'Memoria, listas, pilas y colas',
    2: 'Complejidad, mapas y árboles',
    3: 'Montículos y grafos',
  },
  algoritmos: {
    1: 'Algoritmos iterativos e invariantes',
    2: 'Divide y vencerás, recurrencias y grafos',
    3: 'Programación dinámica, reducciones y heurísticas',
  },
};
