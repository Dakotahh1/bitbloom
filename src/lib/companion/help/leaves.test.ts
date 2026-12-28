import { describe, expect, it } from 'vitest';
import { emptyHelp, isPaid, LEAVES_PER_DAY, pay, refill, regrow } from './leaves';

const today = () => {
  const h = emptyHelp();
  refill(h, '2026-12-27');
  return h;
};

describe('leaves', () => {
  it('starts every day with all of them, without adding up', () => {
    const h = today();
    pay(h, 'c:a', 'steps');
    pay(h, 'c:b', 'steps');
    refill(h, '2026-12-27');
    expect(h.leaves).toBe(LEAVES_PER_DAY - 2);
    refill(h, '2026-12-28');
    expect(h.leaves).toBe(LEAVES_PER_DAY);
  });

  it('charges each kind of help once per exercise', () => {
    const h = today();
    expect(pay(h, 'c:a', 'steps')).toBe(true);
    expect(pay(h, 'c:a', 'steps')).toBe(true);
    expect(h.leaves).toBe(LEAVES_PER_DAY - 1);
    expect(pay(h, 'c:a', 'result')).toBe(true);
    expect(h.leaves).toBe(LEAVES_PER_DAY - 2);
    refill(h, '2026-12-28');
    expect(isPaid(h, 'c:a', 'steps')).toBe(true);
  });

  it('says no when there are none left, but keeps open what was paid', () => {
    const h = today();
    for (let i = 0; i < LEAVES_PER_DAY; i++) expect(pay(h, `c:${i}`, 'result')).toBe(true);
    expect(pay(h, 'c:other', 'result')).toBe(false);
    expect(isPaid(h, 'c:other', 'result')).toBe(false);
    expect(pay(h, 'c:0', 'result')).toBe(true);
    expect(h.leaves).toBe(0);
  });

  it('grows one back for an exercise solved without help, up to the daily amount', () => {
    const h = today();
    expect(regrow(h, 'c:a')).toBe(false);
    pay(h, 'c:a', 'steps');
    expect(regrow(h, 'c:a')).toBe(false);
    expect(regrow(h, 'c:b')).toBe(true);
    expect(h.leaves).toBe(LEAVES_PER_DAY);
  });
});
