import { describe, expect, it } from 'vitest';
import { doubtProblems, exerciseHelp, exerciseProblems, listItems, momentProblems, pickCase, topicDoubts } from './help.mjs';
import { splitExercise } from './lib.mjs';
import { createRenderer } from './markdown.mjs';

const { render, inline } = createRenderer('c');
const tests = [
  { input: '7\n', expected: '14\n', hidden: false },
  { input: '4\n', expected: '8\n', hidden: false },
  { input: '-3\n', expected: '-6\n', hidden: true },
];
const statement = 'Con la entrada `7`:\n\n```output\n14\n```';
const body = `${statement}\n\n<!-- solucion -->\n\`\`\`c\nint b;\n\`\`\`\n\n<!-- pasos -->\n1. Lee el número.\n2. Muestra\n   su doble.\n\n<!-- ojo -->\nEl número puede ser negativo.\n`;

describe('exercise help', () => {
  it('reads the plan and the detail to watch', () => {
    const parts = splitExercise(body, 'x.md');
    const help = exerciseHelp(parts, {}, tests, { inline, file: 'x.md' });
    expect(help.steps).toEqual(['Lee el número.', 'Muestra su doble.']);
    expect(help.watch).toBe('El número puede ser negativo.');
    expect(exerciseProblems({ help, tests })).toEqual([]);
  });

  it('is empty until something is written', () => {
    const parts = splitExercise('Hola\n\n<!-- solucion -->\n```c\nint b;\n```', 'x.md');
    expect(exerciseHelp(parts, {}, tests, { inline, file: 'x.md' })).toBeUndefined();
  });

  it('only takes a numbered list', () => {
    expect(() => listItems('Primero lee', 'x.md')).toThrow(/lista numerada/);
  });

  it('asks for a case the statement does not solve', () => {
    expect(pickCase(statement, tests)).toBe(1);
    expect(pickCase(statement, tests, 1)).toBe(0);
    expect(pickCase(statement, tests.slice(0, 1))).toBe(-1);
    expect(pickCase('Nada', [{ input: '', expected: 'x\n'.repeat(20) }])).toBe(-1);
  });

  it('finds the example of the statement after a block of code', () => {
    const md = 'Escribe la función:\n\n```c\nint doble(int x);\n```\n\nCon la entrada `2`:\n\n```output\n4\n```\n';
    const list = [
      { input: '2', expected: '4\n' },
      { input: '5', expected: '10\n' },
    ];
    expect(pickCase(md, list)).toBe(1);
  });

  it('rejects code in the steps and a missing case', () => {
    const help = { steps: ['Escribe printf("%d", n);', 'Listo.'], watch: 'Algo.' };
    const problems = exerciseProblems({ help, tests }).join('\n');
    expect(problems).toMatch(/tiene código/);
    expect(problems).toMatch(/sirve de caso/);
  });
});

describe('lesson moments', () => {
  it('become a placeholder with the idea already rendered', () => {
    const html = render('```pip\nidea: Usa `==` para comparar.\nquestion: ¿Cuál compara?\noptions: ["=", "=="]\nanswer: 1\nexplain: Sí.\n```');
    const json = html.match(/data-moment="([^"]*)"/)[1].replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const moment = JSON.parse(json);
    expect(moment.idea).toBe('Usa <code>==</code> para comparar.');
    expect(momentProblems([moment])).toEqual([]);
    expect(momentProblems([])).toHaveLength(1);
    const split = render('Se escribe así:\n\n```pip\nidea: Lleva punto y coma.\n```\n\n```c\nint a;\n```');
    expect(momentProblems([moment], split).join()).toMatch(/separa una frase/);
    expect(momentProblems([{ idea: 'x', question: '¿Y?', options: ['a'], answer: 0 }])).toHaveLength(1);
  });
});

describe('doubts', () => {
  const list = [
    { question: '¿Qué hace break?', also: ['salir del ciclo', 'cortar un switch'], lesson: 'ciclos#break', answer: 'Termina el ciclo.' },
    { question: '¿Qué hace continue?', also: ['saltar una vuelta', 'pasar a la siguiente vuelta'], lesson: 'ciclos', answer: 'Salta a la siguiente vuelta.' },
  ];
  const lessonHtml = new Map([['ciclos/ciclos', '<h2 id="break">break</h2>']]);

  it('point to a lesson of their topic', () => {
    const doubts = topicDoubts(list, { topicId: 'ciclos', file: 'dudas.yaml', render });
    expect(doubts[0]).toMatchObject({ id: 'ciclos/1', lessonId: 'ciclos/ciclos', section: 'break' });
    expect(doubtProblems(doubts, { lessonHtml })).toEqual([]);
  });

  it('must have an answer, and a lesson that exists', () => {
    expect(() => topicDoubts([{ question: '¿A?' }], { topicId: 't', file: 'dudas.yaml', render })).toThrow(/necesita/);
    const doubts = topicDoubts([{ ...list[0], lesson: 'otra' }], { topicId: 'ciclos', file: 'dudas.yaml', render });
    expect(doubtProblems(doubts, { lessonHtml }).join()).toMatch(/no existe/);
  });
});
