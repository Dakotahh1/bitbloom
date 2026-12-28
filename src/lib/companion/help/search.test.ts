import { describe, expect, it } from 'vitest';
import type { Doubt } from '$lib/content/types';
import { buildIndex, distance, GOOD, search, searchLessons, stem, stemsOf } from './search.js';

const doubt = (id: string, question: string, also: string[], html = ''): Doubt => ({
  id,
  topicId: id.split('/')[0],
  question,
  also,
  html,
  lessonId: 'x/x',
});

const index = buildIndex([
  doubt('decisiones/1', '¿Cuál es la diferencia entre = y ==?', [
    'un solo igual en el if',
    'comparar o asignar',
  ]),
  doubt('decisiones/2', '¿Para qué sirve el break en un switch?', ['se ejecutan todos los case']),
  doubt('ciclos/1', '¿Cómo corto un ciclo antes de que termine?', ['salir de un while', 'break en un for']),
  doubt('ciclos/2', '¿Por qué mi ciclo no termina nunca?', ['while infinito', 'el programa se queda pegado']),
  doubt('punteros/1', '¿Qué significa & en scanf?', [
    'por qué se pone ampersand',
    'dirección de una variable',
  ]),
  doubt(
    'punteros/2',
    '¿Qué es un puntero?',
    ['asterisco en la declaración', 'guardar una dirección'],
    'Guarda la dirección de otra variable.',
  ),
  doubt('vectores/1', '¿Cómo recorro un arreglo?', ['pasar por todos los elementos', 'for con índice']),
]);
const first = (q: string, topicId?: string) => search(index, q, { topicId })[0];

describe('words', () => {
  it('forget plurals, endings and accents', () => {
    expect(stem('ciclos')).toBe(stem('ciclo'));
    expect(stem('imprimir')).toBe(stem('imprime'));
    expect(stem('funciones')).toBe(stem('funcion'));
    expect(stem('datos')).toBe(stem('dato'));
    expect(stem('lados')).toBe(stem('lado'));
    expect(stem('paso')).toBe(stem('pasar'));
    expect(stem('matrices')).toBe(stem('matriz'));
    expect(stem('char')).toBe('char');
    expect(stemsOf('¿Qué es una Función?')).toEqual([stem('funcion')]);
  });

  it('bring together the forms of a verb that changes a vowel', () => {
    expect(stem('cuento')).toBe(stem('contar'));
    expect(stem('muestra')).toBe(stem('mostrar'));
    expect(stem('cierro')).toBe(stem('cerrar'));
    expect(stem('salgo')).toBe(stem('salir'));
    expect(stem('repito')).toBe(stem('repetir'));
    expect(stem('leo')).toBe(stem('leer'));
    expect(stem('salida')).not.toBe(stem('salir'));
    expect(stem('parar')).not.toBe(stem('par'));
    expect(stem('fuera')).not.toBe('for');
    expect(stem('fila')).not.toBe(stem('file'));
    expect(stem('resto')).not.toBe(stem('restar'));
    expect(stem('range')).not.toBe(stem('rango'));
    expect(stem('contador')).not.toBe(stem('contar'));
    expect(stem('orden')).toBe(stem('ordenar'));
  });

  it('keep the symbols of the code, but not the ones of normal writing', () => {
    expect(stemsOf('if (a == b)')).toEqual(['if', '==']);
    expect(stemsOf('scanf("%d", &n);')).toContain('%d');
    expect(stemsOf('scanf("%d", &n);')).toContain('&');
    expect(stemsOf('Hola, mundo. (Chao)')).toEqual(['hola', 'mundo', 'chao'].map(stem));
    expect(stemsOf('para que son los :')).toEqual([':']);
    expect(stemsOf('por qué es O(n log n)')).toEqual(['o(nlogn)']);
    expect(stemsOf('la f antes de las comillas')).toContain('f');
    expect(stemsOf('qué hace del')).toEqual(['del']);
    expect(stemsOf('el final del ciclo')).not.toContain('del');
  });

  it('hear "entre" only when it is about a range', () => {
    expect(stemsOf('un número entre 1 y 10')).toEqual(['numero', 'rango'].map(stem).concat('1', '10'));
    expect(stemsOf('diferencia entre while y for')).toEqual([stem('while'), 'for']);
  });

  it('counts the edits between two words', () => {
    expect(distance('puntero', 'puntro', 2)).toBe(1);
    expect(distance('puntero', 'putnero', 2)).toBe(1);
    expect(distance('puntero', 'ciclo', 2)).toBe(3);
  });
});

describe('search', () => {
  it('finds a doubt asked in other words', () => {
    expect(first('que es un puntero').doubt.id).toBe('punteros/2');
    expect(first('mi while no para nunca').doubt.id).toBe('ciclos/2');
    expect(first('como salgo de un bucle').doubt.id).toBe('ciclos/1');
    expect(first('para que sirve el & ').doubt.id).toBe('punteros/1');
    expect(first('igual o doble igual ==').doubt.id).toBe('decisiones/1');
    expect(first('recorrer un vector').doubt.id).toBe('vectores/1');
  });

  it('does not take a short word for another that only looks like it', () => {
    const list = buildIndex([
      doubt('a/1', '¿Por qué da una vuelta de menos?', ['le falta un caso']),
      doubt('a/2', '¿Cómo funciona el while?', ['ciclo while']),
      doubt('a/3', '¿Cómo muestro un texto?', ['usar print']),
    ]);
    const find = (q: string) => search(list, q)[0]?.doubt.id;
    expect(find('como hago un menú')).toBeUndefined();
    expect(find('como hago una clase')).toBeUndefined();
    // A letter that is missing or out of place is still a typo.
    expect(find('como funciona el whle')).toBe('a/2');
    expect(find('usar pritn')).toBe('a/3');
    expect(find('un cilco')).toBe('a/2');
  });

  it('forgives typos and works while the word is still being typed', () => {
    expect(first('que es un puntreo').doubt.id).toBe('punteros/2');
    expect(first('punte').doubt.id).toBe('punteros/2');
    // Filler words say nothing either way: with a typo they are still filler.
    expect(first('cual es la diferensia entre un igual y dos iguales').doubt.id).toBe('decisiones/1');
    expect(first('cual es la diferensia entre un igual y dos iguales').score).toBeGreaterThan(GOOD);
  });

  it('reads what Java shows for an object, whose code changes every time', () => {
    const java = buildIndex([
      doubt('objetos/1', '¿Por qué sale un código raro al mostrar un objeto?', ['para qué sirve toString']),
      doubt('arreglos/1', '¿Cómo muestro un arreglo completo?', ['usar Arrays.toString']),
      doubt('salida/1', '¿Cómo muestro un texto?', ['System.out.println']),
    ]);
    expect(search(java, 'me sale Libro@1b6d3586')[0].doubt.id).toBe('objetos/1');
    expect(search(java, 'me sale tienda.Libro@4554617c')[0].doubt.id).toBe('objetos/1');
    expect(search(java, 'me sale [I@74a14482')[0].doubt.id).toBe('arreglos/1');
  });

  it('tells apart the same words in another order', () => {
    const sorts = buildIndex([
      doubt('ordenar/1', '¿Cómo ordeno un arreglo?', ['ordenar de menor a mayor']),
      doubt('ordenar/2', '¿Cómo ordeno al revés?', ['ordenar de mayor a menor']),
    ]);
    expect(search(sorts, 'como ordeno de menor a mayor')[0].doubt.id).toBe('ordenar/1');
    expect(search(sorts, 'como ordeno de mayor a menor')[0].doubt.id).toBe('ordenar/2');
  });

  it('leaves out the numbers nobody wrote about', () => {
    expect(first('como recorro un arreglo de 3x3').score).toBe(first('como recorro un arreglo').score);
  });

  it('prefers the topic at hand when two answers are as good', () => {
    expect(first('break', 'decisiones').doubt.id).toBe('decisiones/2');
    expect(first('break', 'ciclos').doubt.id).toBe('ciclos/1');
  });

  it('does not pretend to know what nobody wrote', () => {
    for (const q of ['como instalo visual studio', 'que es la recursividad', 'polimorfismo'])
      expect(first(q)?.score ?? 0).toBeLessThan(GOOD);
    expect(search(index, '¿qué es?')).toEqual([]);
  });
});

describe('searchLessons', () => {
  it('goes to the section that talks about it', () => {
    const lessons = [
      {
        id: 'a/uno',
        title: 'Punteros',
        topicTitle: 'Punteros',
        html: '<p>Hola</p><h2 id="nulo">El puntero nulo</h2><p>NULL</p>',
      },
      { id: 'b/dos', title: 'Ciclos', topicTitle: 'Ciclos', html: '<p>while</p>' },
    ];
    expect(searchLessons(lessons, 'puntero nulo')[0]).toMatchObject({ lessonId: 'a/uno', section: 'nulo' });
    expect(searchLessons(lessons, 'polimorfismo')).toEqual([]);
  });
});
