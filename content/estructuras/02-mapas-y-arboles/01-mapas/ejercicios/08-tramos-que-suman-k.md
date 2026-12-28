---
title: Tramos que suman k
difficulty: dificil
minutes: 30
tags:
  - map.h
  - sumas acumuladas
  - complejidad
summary: Cuenta los tramos contiguos que suman exactamente k, con sumas acumuladas y un mapa.
hints:
  - Si P es la suma acumulada hasta j, el tramo que termina en j y empieza después de i suma P(j) - P(i). Ese tramo suma k cuando P(i) = P(j) - k.
  - text: Recorre el arreglo una vez llevando la suma acumulada. El mapa cuenta cuántas veces apareció cada suma acumulada anterior; empieza con la suma 0 contada una vez.
    after: 2
  - text: Para cada posición, primero suma a la respuesta las veces que apareció P - k y después cuenta P en el mapa.
    after: 3
tests:
  - in: 10 0 7 5
    out: |
      Datos: -1 3 -3 -3 -2 0 0 1 1 -2
      Tramos: 8
  - in: 6 4 9 2
    out: |
      Datos: 4 -2 -3 -4 -4 4
      Tramos: 2
  - in: 8 3 11 7
    hidden: true
    out: |
      Datos: -4 1 -2 -1 -3 0 4 -4
      Tramos: 0
  - in: 10 5 11 13
    hidden: true
    out: |
      Datos: -5 -1 4 2 -5 -5 5 -1 3 -4
      Tramos: 2
  - in: 200000 5 21 99
    hidden: true
    out: |
      Tramos: 8953391
  - in: 200000 0 3 7
    hidden: true
    out: |
      Tramos: 61765338
---

Cuenta cuántos **tramos** contiguos `a[i..j]` suman exactamente `k`. Los valores pueden ser negativos, así que la técnica de la ventana no sirve: agregar un valor no siempre hace crecer la suma.

Los datos los genera la plantilla: lee `n`, `k`, `m` y una semilla, y cada valor está entre `-m/2` y `m - 1 - m/2`. Con la entrada `10 0 7 5`, la salida es:

```output
Datos: -1 3 -3 -3 -2 0 0 1 1 -2
Tramos: 8
```

`n` llega a 200000, así que revisar todos los tramos, que son unos 20 mil millones, no alcanza.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "map.h"

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

int main(void) {
    int n, k, m;
    scanf("%d %d %d %u", &n, &k, &m, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % m - m / 2;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }

    long long tramos = 0;

    printf("Tramos: %lld\n", tramos);
    free(a);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "map.h"

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

/* Suma 1 a la cuenta de la clave x, creándola si no está. */
void contar(Map *M, int x) {
    MapPair *par = map_search(M, &x);
    if (par == NULL) {
        map_insert(M, nuevoEntero(x), nuevoEntero(1));
    } else {
        int *veces = par->value;
        (*veces)++;
    }
}

int main(void) {
    int n, k, m;
    scanf("%d %d %d %u", &n, &k, &m, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % m - m / 2;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }

    long long tramos = 0;
    Map *vistas = map_create(hash_int, equal_int);   /* suma acumulada -> veces */
    contar(vistas, 0);
    int suma = 0;
    for (int j = 0; j < n; j++) {
        suma += a[j];
        int buscada = suma - k;
        MapPair *par = map_search(vistas, &buscada);
        if (par != NULL) {
            tramos += *(int *) par->value;
        }
        contar(vistas, suma);
    }

    printf("Tramos: %lld\n", tramos);
    for (MapPair *par = map_first(vistas); par != NULL; par = map_next(vistas)) {
        free(par->key);
        free(par->value);
    }
    map_destroy(vistas);
    free(a);
    return 0;
}
```

<!-- explicacion -->
La suma de un tramo es la diferencia de dos sumas acumuladas: si `P` es la suma hasta la posición `j` y `Q` la suma hasta justo antes de `i`, el tramo suma `P - Q`. Entonces, los tramos que terminan en `j` y suman `k` son tantos como las sumas acumuladas anteriores iguales a `P - k`.

El mapa cuenta las sumas acumuladas vistas, empezando por el 0, que representa el tramo que parte en la posición 0. Cada paso hace una búsqueda y una inserción o actualización, así que el total es O(n) en promedio. La respuesta puede pasar del rango de un `int`, por eso es `long long`.

<!-- pasos -->
1. Lleva la suma de todos los datos leídos hasta ahora.
2. Un tramo que termina aquí suma k si antes hubo una suma acumulada igual a la de ahora menos k.
3. Guarda en un mapa cuántas veces apareció cada suma acumulada.
4. En cada dato, busca la suma que hace falta y agrega al total las veces que apareció.
5. Después anota en el mapa la suma de ahora.

<!-- ojo -->
Antes de leer el primer dato la suma acumulada es cero, y esa también cuenta como una vez.

<!-- pregunta -->
```quiz
question: Los datos son 2, -2 y 3, y k es 3. ¿Cuántos tramos suman k?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: "El 3 solo, y los tres datos juntos: el 2 y el -2 se anulan."
```
