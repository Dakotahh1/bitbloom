---
title: Cuántos distintos
difficulty: facil
minutes: 12
tags:
  - complejidad
  - calloc
  - conteo
summary: Cuenta los valores distintos y el más repetido con un arreglo de contadores, en tiempo lineal.
hints:
  - Los datos van de 0 a 999 999. Pide con calloc un arreglo de un millón de contadores, todos en cero.
  - text: Recorre los datos sumando 1 en veces[a[i]]. Después recorre los contadores para contar los que no son cero y encontrar el mayor.
    after: 2
  - text: Para que en un empate gane el valor más chico, recorre los contadores de menor a mayor y cambia el más repetido solo si encuentras uno estrictamente mayor.
    after: 3
tests:
  - in: 10 4
    out: |
      Datos: 465257 575232 74330 338648 332983 151100 240111 824651 680233 502897
      Distintos: 10
      Mas repetido: 74330 (veces: 1)
  - in: 1 3
    out: |
      Datos: 931867
      Distintos: 1
      Mas repetido: 931867 (veces: 1)
  - in: 5000 8
    out: |
      Distintos: 4994
      Mas repetido: 14080 (veces: 2)
  - in: 200000 31
    hidden: true
    out: |
      Distintos: 181396
      Mas repetido: 246791 (veces: 6)
  - in: 200000 64
    hidden: true
    out: |
      Distintos: 181113
      Mas repetido: 58463 (veces: 5)
---

La entrada trae `n` y una semilla, y la plantilla genera `n` datos entre 0 y 999 999. Completa `analizar`, que deja en `*distintos` cuántos valores distintos hay y en `*valor` y `*veces` el que más se repite y cuántas veces aparece. Si hay empate, gana el valor más chico.

Con la entrada `10 4`:

```output
Datos: 465257 575232 74330 338648 332983 151100 240111 824651 680233 502897
Distintos: 10
Mas repetido: 74330 (veces: 1)
```

Con 200 000 datos, comparar cada uno con todos los anteriores es O(n²). Los valores están en un rango conocido: aprovéchalo.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

#define RANGO 1000000

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

void analizar(int *a, int n, int *distintos, int *valor, int *veces) {
    *distintos = 0;
    *valor = 0;
    *veces = 0;
}

int main(void) {
    int n;
    scanf("%d %u", &n, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % RANGO;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }
    int distintos, valor, veces;
    analizar(a, n, &distintos, &valor, &veces);
    printf("Distintos: %d\n", distintos);
    printf("Mas repetido: %d (veces: %d)\n", valor, veces);
    free(a);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

#define RANGO 1000000

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

void analizar(int *a, int n, int *distintos, int *valor, int *veces) {
    int *cuenta = calloc(RANGO, sizeof(int));
    for (int i = 0; i < n; i++) {
        cuenta[a[i]]++;
    }
    *distintos = 0;
    *valor = 0;
    *veces = 0;
    for (int v = 0; v < RANGO; v++) {
        if (cuenta[v] > 0) {
            (*distintos)++;
        }
        if (cuenta[v] > *veces) {
            *veces = cuenta[v];
            *valor = v;
        }
    }
    free(cuenta);
}

int main(void) {
    int n;
    scanf("%d %u", &n, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % RANGO;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }
    int distintos, valor, veces;
    analizar(a, n, &distintos, &valor, &veces);
    printf("Distintos: %d\n", distintos);
    printf("Mas repetido: %d (veces: %d)\n", valor, veces);
    free(a);
    return 0;
}
```

<!-- explicacion -->
El arreglo de contadores responde "¿cuántas veces apareció v?" en O(1), mirando la casilla `v`. Llenarlo cuesta O(n) y revisarlo O(R), con R = 1 000 000, así que el total es O(n + R): unos pocos millones de pasos, contra los 20 000 millones de comparar todos los pares.

El precio es la memoria: un millón de `int` son 4 MB, se use o no la mayoría de las casillas. Si los valores pudieran ser cualquier `int`, este arreglo no cabría, y harían falta las tablas hash del segundo módulo.

<!-- pasos -->
1. Pide un contador para cada valor posible, todos en cero.
2. Recorre los datos una vez, sumando uno al contador de cada valor.
3. Recorre los contadores, del valor más chico al más grande.
4. Cada contador que no está en cero es un valor distinto.
5. En ese mismo recorrido, guarda el valor con la cuenta más alta.

<!-- ojo -->
El tamaño del arreglo de contadores depende del rango de los valores, y no de cuántos datos hay.

<!-- pregunta -->
```quiz
question: Los datos son 7, 3, 7, 3 y 9. ¿Cuál se muestra como el más repetido?
options:
  - "3"
  - "7"
  - "9"
answer: 0
explain: El 3 y el 7 aparecen dos veces, y con empate gana el más chico.
```
