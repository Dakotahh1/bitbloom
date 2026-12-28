---
title: Alturas posibles
difficulty: facil
minutes: 15
tags:
  - AVL
  - altura
summary: Calcula entre qué alturas puede quedar un AVL de n nodos y entre cuántos nodos puede tener uno de altura h.
hints:
  - Un árbol de altura h tiene a lo más 2^(h+1) - 1 nodos, o sea 1, 3, 7, 15... Para la altura mínima, sube h hasta que esa capacidad alcance para n.
  - text: Para los mínimos, avanza por la sucesión N(0) = 1, N(1) = 2, N(h) = N(h - 1) + N(h - 2) + 1 guardando solo los dos últimos valores.
    after: 2
  - text: La altura máxima de un AVL con n nodos es la mayor h con N(h) menor o igual que n. Mientras el siguiente valor de la sucesión no pase de n, la altura puede crecer.
    after: 3
tests:
  - in: |-
      NODOS 1
      NODOS 7
      NODOS 12
      NODOS 1000
      ALTURA 0
      ALTURA 3
      ALTURA 10
    out: |
      n = 1: altura entre 0 y 0
      n = 7: altura entre 2 y 3
      n = 12: altura entre 3 y 4
      n = 1000: altura entre 9 y 13
      h = 0: nodos entre 1 y 1
      h = 3: nodos entre 7 y 15
      h = 10: nodos entre 232 y 2047
  - in: |-
      NODOS 4
      NODOS 20
      ALTURA 5
    out: |
      n = 4: altura entre 2 y 2
      n = 20: altura entre 4 y 5
      h = 5: nodos entre 20 y 63
  - in: |-
      NODOS 2
      NODOS 3
      NODOS 4
      NODOS 1000000000
      ALTURA 1
      ALTURA 2
      ALTURA 40
      NODOS 832039
      NODOS 832038
    hidden: true
    out: |
      n = 2: altura entre 1 y 1
      n = 3: altura entre 1 y 1
      n = 4: altura entre 2 y 2
      n = 1000000000: altura entre 29 y 41
      h = 1: nodos entre 2 y 3
      h = 2: nodos entre 4 y 7
      h = 40: nodos entre 433494436 y 2199023255551
      n = 832039: altura entre 19 y 27
      n = 832038: altura entre 19 y 26
  - in: |-
      NODOS 1000000000000
      ALTURA 50
      NODOS 999999999999
      NODOS 433494436
      NODOS 433494435
      ALTURA 27
    hidden: true
    out: |
      n = 1000000000000: altura entre 39 y 56
      h = 50: nodos entre 53316291172 y 2251799813685247
      n = 999999999999: altura entre 39 y 56
      n = 433494436: altura entre 28 y 40
      n = 433494435: altura entre 28 y 39
      h = 27: nodos entre 832039 y 268435455
---

Con `n` nodos, ¿qué tan bajo y qué tan alto puede quedar un AVL?

- El más bajo es un árbol lleno al máximo. Un árbol de altura `h` tiene a lo más 2^(h+1) - 1 nodos, y un árbol así cumple la regla del AVL.
- El más alto tiene la menor cantidad de nodos posible para su altura. Como viste en la lección, esa cantidad es N(0) = 1, N(1) = 2 y N(h) = N(h - 1) + N(h - 2) + 1.

Cada línea de la entrada es un comando:

- `NODOS n`: muestra la menor y la mayor altura de un AVL con `n` nodos.
- `ALTURA h`: muestra la menor y la mayor cantidad de nodos de un AVL de altura `h`.

Completa las cuatro funciones. Los valores cumplen 1 ≤ `n` ≤ 10^12 y 0 ≤ `h` ≤ 50, así que usa `long long` para las cantidades de nodos.

Con la entrada:

```
NODOS 1
NODOS 7
NODOS 12
NODOS 1000
ALTURA 0
ALTURA 3
ALTURA 10
```

La salida es:

```output
n = 1: altura entre 0 y 0
n = 7: altura entre 2 y 3
n = 12: altura entre 3 y 4
n = 1000: altura entre 9 y 13
h = 0: nodos entre 1 y 1
h = 3: nodos entre 7 y 15
h = 10: nodos entre 232 y 2047
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <string.h>

int alturaMinima(long long n) {
    return 0;
}

int alturaMaxima(long long n) {
    return 0;
}

long long nodosMinimos(int h) {
    return 0;
}

long long nodosMaximos(int h) {
    return 0;
}

int main(void) {
    char comando[20];
    long long valor;
    while (scanf("%19s %lld", comando, &valor) == 2) {
        if (strcmp(comando, "NODOS") == 0) {
            printf("n = %lld: altura entre %d y %d\n", valor, alturaMinima(valor), alturaMaxima(valor));
        } else {
            int h = (int) valor;
            printf("h = %d: nodos entre %lld y %lld\n", h, nodosMinimos(h), nodosMaximos(h));
        }
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <string.h>

int alturaMinima(long long n) {
    int h = 0;
    long long capacidad = 1;
    while (capacidad < n) {
        h++;
        capacidad = 2 * capacidad + 1;
    }
    return h;
}

int alturaMaxima(long long n) {
    int h = 0;
    long long a = 1;    /* N(h) */
    long long b = 2;    /* N(h + 1) */
    while (b <= n) {
        h++;
        long long c = a + b + 1;
        a = b;
        b = c;
    }
    return h;
}

long long nodosMinimos(int h) {
    long long a = 1;
    long long b = 2;
    for (int i = 0; i < h; i++) {
        long long c = a + b + 1;
        a = b;
        b = c;
    }
    return a;
}

long long nodosMaximos(int h) {
    long long total = 1;
    for (int i = 0; i < h; i++) {
        total = 2 * total + 1;
    }
    return total;
}

int main(void) {
    char comando[20];
    long long valor;
    while (scanf("%19s %lld", comando, &valor) == 2) {
        if (strcmp(comando, "NODOS") == 0) {
            printf("n = %lld: altura entre %d y %d\n", valor, alturaMinima(valor), alturaMaxima(valor));
        } else {
            int h = (int) valor;
            printf("h = %d: nodos entre %lld y %lld\n", h, nodosMinimos(h), nodosMaximos(h));
        }
    }
    return 0;
}
```

<!-- explicacion -->
Las dos sucesiones crecen de forma exponencial: la capacidad se duplica en cada nivel, y N(h) crece cerca de 1,6 veces. Por eso los ciclos dan pocas vueltas: con un billón de nodos, la altura de un AVL queda entre 39 y 56. Un ABB común con esos mismos nodos podría tener altura 999 999 999 999.

Para la altura máxima basta guardar dos valores seguidos de la sucesión: mientras N(h + 1) no pase de `n`, se puede armar un AVL de altura h + 1 con esos nodos, y los que sobran se agregan sin aumentar la altura.

<!-- pasos -->
1. Para la altura más baja, llena niveles: con cada uno, los nodos que caben son el doble más uno.
2. Sube de altura hasta que quepan todos.
3. La cantidad mínima de nodos de cada altura es la suma de las dos anteriores, más uno.
4. Para la altura más alta, sube mientras la cantidad mínima de la próxima no se pase de n.
5. Las funciones de nodos hacen esas mismas cuentas, tantas veces como dice la altura.

<!-- ojo -->
Un árbol de un solo nodo tiene altura 0, y no 1.
