---
title: Contar sin contar
difficulty: facil
minutes: 12
tags:
  - complejidad
  - long long
summary: Calcula cuántos pasos dan tres fragmentos de código con fórmulas, sin ejecutar sus ciclos.
hints:
  - En A, cuando i vale 0 el ciclo interno da n - 1 vueltas, cuando vale 1 da n - 2, y así hasta 0. Esa suma es n(n - 1) / 2.
  - text: B da una vuelta por cada potencia de 2 que no pasa de n. Ese ciclo da a lo más unas 30 vueltas, así que sí lo puedes ejecutar para contarlas.
    after: 2
  - text: En C, el ciclo interno da siempre las mismas vueltas que B, y se repite n veces.
    after: 3
tests:
  - in: |-
      3
      5
      1
      8
    out: |
      n = 5: A = 10, B = 3, C = 15
      n = 1: A = 0, B = 1, C = 1
      n = 8: A = 28, B = 4, C = 32
  - in: |-
      1
      1000000000
    hidden: true
    out: |
      n = 1000000000: A = 499999999500000000, B = 30, C = 30000000000
  - in: |-
      2
      2
      999999999
    hidden: true
    out: |
      n = 2: A = 1, B = 2, C = 4
      n = 999999999: A = 499999998500000001, B = 30, C = 29999999970
---

Lee `k` y después `k` valores de `n`, con `n` entre 1 y 1 000 000 000. Para cada uno, muestra cuántas veces se llama a `paso()` en cada fragmento:

```c
/* A */
for (long long i = 0; i < n; i++)
    for (long long j = i + 1; j < n; j++)
        paso();

/* B */
for (long long i = 1; i <= n; i *= 2)
    paso();

/* C */
for (long long i = 0; i < n; i++)
    for (long long j = 1; j <= n; j *= 2)
        paso();
```

Con `n` de mil millones, A da medio trillón de vueltas: simularlo no termina nunca. Calcula las cantidades con fórmulas. Con la entrada:

```
3
5
1
8
```

La salida es:

```output
n = 5: A = 10, B = 3, C = 15
n = 1: A = 0, B = 1, C = 1
n = 8: A = 28, B = 4, C = 32
```

<!-- plantilla -->
```c
#include <stdio.h>

long long pasosA(long long n) {
    return 0;
}

long long pasosB(long long n) {
    return 0;
}

long long pasosC(long long n) {
    return 0;
}

int main(void) {
    int k;
    scanf("%d", &k);
    for (int i = 0; i < k; i++) {
        long long n;
        scanf("%lld", &n);
        printf("n = %lld: A = %lld, B = %lld, C = %lld\n", n, pasosA(n), pasosB(n), pasosC(n));
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

long long pasosA(long long n) {
    return n * (n - 1) / 2;
}

long long pasosB(long long n) {
    long long vueltas = 0;
    for (long long i = 1; i <= n; i *= 2) {
        vueltas++;
    }
    return vueltas;
}

long long pasosC(long long n) {
    return n * pasosB(n);
}

int main(void) {
    int k;
    scanf("%d", &k);
    for (int i = 0; i < k; i++) {
        long long n;
        scanf("%lld", &n);
        printf("n = %lld: A = %lld, B = %lld, C = %lld\n", n, pasosA(n), pasosB(n), pasosC(n));
    }
    return 0;
}
```

<!-- explicacion -->
A es O(n²): la suma (n - 1) + (n - 2) + ... + 1 + 0 es n(n - 1) / 2. Con mil millones da casi 5 × 10¹⁷, que cabe en un `long long` pero que ningún computador alcanza a contar de a uno.

B es O(log n): `i` toma los valores 1, 2, 4, 8... y llegar a mil millones toma 30 vueltas. Por eso contarlo con un ciclo es perfectamente rápido. C es un ciclo de `n` vueltas con B adentro, O(n log n), y su cuenta es el producto de las dos.

<!-- pasos -->
1. En A, el ciclo de adentro da cada vez una vuelta menos. Sumarlas todas es contar las parejas distintas, y eso tiene fórmula.
2. En B, el contador se duplica: da tan pocas vueltas que se pueden contar con un ciclo.
3. En C, el de adentro da siempre las mismas vueltas que B, y se repite en cada vuelta del de afuera.

<!-- ojo -->
En B también cuenta la vuelta en que el contador es igual a n.

<!-- pregunta -->
```quiz
question: Con n = 4, ¿cuántas veces se llama a paso() en A?
options:
  - "4"
  - "6"
  - "16"
answer: 1
explain: El ciclo de adentro da 3, 2, 1 y 0 vueltas.
```
