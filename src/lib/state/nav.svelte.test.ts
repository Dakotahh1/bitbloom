import { expect, it, vi } from 'vitest';

const saved = {
  lang: 'java',
  worlds: {
    java: {
      section: 'practicar',
      learn: { topicId: 'herencia', lessonId: 'herencia/polimorfismo' },
      practice: {
        open: ['herencia/animales', 'clases/punto', 'desafio-certamen-2/nomina'],
        active: 'herencia/animales',
        topic: 'herencia',
        difficulty: null,
        status: null,
      },
    },
  },
};
vi.stubGlobal('localStorage', {
  getItem: (key: string) => (key.endsWith('nav') ? JSON.stringify(saved) : null),
  setItem: () => {},
});

it('keeps open what an update gave another name', async () => {
  const { practice, learn } = (await import('./nav.svelte')).nav.worlds.java;
  expect(practice.open).toEqual([
    'sobrescritura-y-polimorfismo/animales',
    'clases/punto',
    'desafio-catedra-2/nomina',
  ]);
  expect(practice.active).toBe('sobrescritura-y-polimorfismo/animales');
  expect(practice.topic).toBe('herencia');
  expect(learn).toEqual({
    topicId: 'sobrescritura-y-polimorfismo',
    lessonId: 'sobrescritura-y-polimorfismo/polimorfismo',
  });
});
