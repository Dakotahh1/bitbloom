---
title: Distintos con tu propia tabla
difficulty: media
minutes: 25
tags:
  - hash
  - sondeo lineal
  - complejidad
summary: Cuenta los valores distintos de muchos datos con un conjunto hash propio que crece.
hints:
  - Guarda los valores en un arreglo de enteros con VACIA en las casillas libres. La casilla de x es x % capacidad.
  - text: Al insertar un valor nuevo, súmalo al tamaño y revisa si tamano * 10 > capacidad * 7. Si es así, crece al primo siguiente del doble y vuelve a ubicar cada valor.
    after: 2
  - text: Si el valor ya estaba, no hagas nada. Al final, el tamaño es la cantidad de distintos.
    after: 3
tests:
  - in: 10 100 3
    out: |
      Datos: 67 21 33 33 51 12 80 16 78 46
      Distintos: 9
      Capacidad: 17
  - in: 30 25 5
    out: |
      Distintos: 15
      Capacidad: 37
  - in: 10 8 7
    hidden: true
    out: |
      Datos: 5 7 0 5 0 4 0 0 6 5
      Distintos: 5
      Capacidad: 17
  - in: 1 9 1
    hidden: true
    out: |
      Datos: 5
      Distintos: 1
      Capacidad: 17
  - in: 200000 1000000 13
    hidden: true
    out: |
      Distintos: 181187
      Capacidad: 350899
  - in: 200000 50000 21
    hidden: true
    out: |
      Distintos: 49073
      Capacidad: 87719
---

Escribe un conjunto de enteros con tu propia tabla hash: sondeo lineal, la casilla de `x` es `x % capacidad` y la capacidad parte en 17. Cada vez que entra un valor nuevo, si la tabla tiene más del 70 % ocupado, crece al primer primo mayor o igual al doble de su capacidad.

Los datos los genera la plantilla: lee `n`, `m` y una semilla, y cada valor está entre 0 y `m - 1`. Muestra cuántos valores distintos hay y la capacidad final de la tabla. Con la entrada `10 100 3`, la salida es:

```output
Datos: 67 21 33 33 51 12 80 16 78 46
Distintos: 9
Capacidad: 17
```

`n` llega a 200000: comparar cada valor con los anteriores no alcanza. La capacidad final muestra si la tabla creció según la regla.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

#define VACIA -1

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int esPrimo(int n) {
    if (n < 2) {
        return 0;
    }
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            return 0;
        }
    }
    return 1;
}

int siguientePrimo(int n) {
    while (!esPrimo(n)) {
        n++;
    }
    return n;
}

int main(void) {
    int n, m;
    scanf("%d %d %u", &n, &m, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % m;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }

    int distintos = 0, capacidad = 17;

    printf("Distintos: %d\n", distintos);
    printf("Capacidad: %d\n", capacidad);
    free(a);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

#define VACIA -1

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int esPrimo(int n) {
    if (n < 2) {
        return 0;
    }
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            return 0;
        }
    }
    return 1;
}

int siguientePrimo(int n) {
    while (!esPrimo(n)) {
        n++;
    }
    return n;
}

typedef struct {
    int *casillas;
    int capacidad;
    int tamano;
} Conjunto;

int *casillasVacias(int capacidad) {
    int *c = malloc(capacidad * sizeof(int));
    for (int i = 0; i < capacidad; i++) {
        c[i] = VACIA;
    }
    return c;
}

/* Casilla donde está x, o la casilla vacía donde iría. */
int lugar(Conjunto *S, int x) {
    int i = x % S->capacidad;
    while (S->casillas[i] != VACIA && S->casillas[i] != x) {
        i = (i + 1) % S->capacidad;
    }
    return i;
}

void crecer(Conjunto *S) {
    int *viejas = S->casillas;
    int capacidadVieja = S->capacidad;
    S->capacidad = siguientePrimo(2 * capacidadVieja);
    S->casillas = casillasVacias(S->capacidad);
    for (int i = 0; i < capacidadVieja; i++) {
        if (viejas[i] != VACIA) {
            S->casillas[lugar(S, viejas[i])] = viejas[i];
        }
    }
    free(viejas);
}

void agregar(Conjunto *S, int x) {
    int i = lugar(S, x);
    if (S->casillas[i] == x) {
        return;
    }
    S->casillas[i] = x;
    S->tamano++;
    if (S->tamano * 10 > S->capacidad * 7) {
        crecer(S);
    }
}

int main(void) {
    int n, m;
    scanf("%d %d %u", &n, &m, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % m;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }

    Conjunto S;
    S.capacidad = 17;
    S.tamano = 0;
    S.casillas = casillasVacias(S.capacidad);
    for (int i = 0; i < n; i++) {
        agregar(&S, a[i]);
    }

    printf("Distintos: %d\n", S.tamano);
    printf("Capacidad: %d\n", S.capacidad);
    free(S.casillas);
    free(a);
    return 0;
}
```

<!-- explicacion -->
`lugar` resume el sondeo lineal en una función: avanza hasta encontrar `x` o una casilla vacía, y en los dos casos esa casilla es la respuesta. Agregar es revisar qué hay en ella, y crecer es ubicar cada valor viejo en el lugar que le toca en la tabla nueva.

Cada valor cuesta tiempo constante en promedio, gracias a que la tabla nunca pasa del 70 %, así que el total es O(n). La capacidad final depende solo de cuántos valores distintos hubo: con 181187 distintos, la tabla crece desde 17 hasta 350899.

<!-- pasos -->
1. Parte con 17 casillas vacías y ningún valor.
2. Con cada dato, avanza desde su casilla hasta encontrarlo o llegar a una vacía.
3. Si lo encontraste, sigue con el próximo. Si no, guárdalo ahí y cuenta uno más.
4. Si con ese valor se pasa del 70 %, crea una tabla más grande y vuelve a ubicar todos los valores.
5. Al final, la cuenta de valores guardados es la respuesta.

<!-- ojo -->
Al crecer, la casilla de cada valor cambia, porque depende de la capacidad.

<!-- pregunta -->
```quiz
question: Una tabla de 17 casillas tiene que crecer. ¿Cuál es la capacidad nueva?
options:
  - "34"
  - "35"
  - "37"
answer: 2
explain: "34 y 36 son pares, y 35 es 5 por 7. El primer primo desde ahí es 37."
```
