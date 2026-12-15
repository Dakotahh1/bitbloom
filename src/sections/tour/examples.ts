// The tour's examples, picked for the current world. A world without its own examples
// uses those of the language its code is written in.
import type { LangId } from '$lib/content/types';
import { runtimeOf } from '$lib/languages/registry';
import examples from './examples.json';

type Kind = 'intro' | 'learn' | 'practice' | 'game';
type Example<K extends Kind> = (typeof examples)[K]['python'];

export function tourExample<K extends Kind>(kind: K, lang: LangId): Example<K> {
  const set = examples[kind] as unknown as Record<string, Example<K> | undefined>;
  return set[lang] ?? set[runtimeOf(lang)] ?? (examples[kind].python as Example<K>);
}

export default examples;
