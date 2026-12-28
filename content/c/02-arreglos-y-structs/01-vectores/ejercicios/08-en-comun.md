---
title: Elementos en común
difficulty: dificil
minutes: 15
tags:
  - arreglos
  - búsqueda lineal
summary: Muestra los valores que aparecen en dos listas, sin repetir y en orden de aparición.
hints:
  - 'Escribe una función que diga si un valor está en un arreglo: int contiene(int v[], int n, int x).'
  - text: Recorre la primera lista. Un valor va en el resultado si está en la segunda lista y no apareció antes en la primera.
    after: 2
  - text: Para saber si apareció antes, usa la misma función con la primera lista, pero mirando solo las posiciones anteriores, es decir, con largo i.
    after: 3
tests:
  - in: |-
      6
      4 1 7 4 9 3
      5
      9 4 4 2 8
    out: |
      En común: 4 9
  - in: |-
      3
      1 2 3
      3
      4 5 6
    out: |
      No tienen elementos en común
  - in: |-
      5
      5 5 5 5 5
      1
      5
    hidden: true
    out: |
      En común: 5
  - in: |-
      4
      -1 0 1 2
      6
      2 1 0 -1 0 1
    hidden: true
    out: |
      En común: -1 0 1 2
  - in: |-
      1
      7
      1
      8
    hidden: true
    out: |
      No tienen elementos en común
---

Lee dos listas de enteros, cada una precedida por su largo (entre 1 y 100). Muestra los valores que aparecen en las dos, sin repetir ninguno, en el orden en que aparecen por primera vez en la primera lista. Si no comparten ningún valor, muestra `No tienen elementos en común`.

Con la entrada:

```
6
4 1 7 4 9 3
5
9 4 4 2 8
```

La salida es:

```output
En común: 4 9
```

<!-- plantilla -->
```c
#include <stdio.h>

int contiene(int v[], int n, int x) {

}

int main(void) {
    int a[100], b[100];
    int n, m;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>

int contiene(int v[], int n, int x) {
    for (int i = 0; i < n; i++) {
        if (v[i] == x) {
            return 1;
        }
    }
    return 0;
}

int main(void) {
    int a[100], b[100];
    int n, m;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }
    scanf("%d", &m);
    for (int i = 0; i < m; i++) {
        scanf("%d", &b[i]);
    }
    int comunes = 0;
    for (int i = 0; i < n; i++) {
        if (contiene(b, m, a[i]) && !contiene(a, i, a[i])) {
            if (comunes == 0) {
                printf("En común:");
            }
            printf(" %d", a[i]);
            comunes++;
        }
    }
    if (comunes == 0) {
        printf("No tienen elementos en común\n");
    } else {
        printf("\n");
    }
    return 0;
}
```

<!-- explicacion -->
`contiene` se usa para dos preguntas distintas. Con la segunda lista responde si el valor es común; con la primera, pero pasando `i` como largo, responde si el valor ya había salido antes de la posición actual. Ese segundo uso funciona porque la función solo mira las primeras `n` posiciones que recibe. El texto `En común:` se muestra recién al encontrar el primer valor, para no dejarlo colgando cuando no hay ninguno.

<!-- pasos -->
1. Escribe una función que diga si un valor está entre los primeros elementos de un arreglo.
2. Recorre la primera lista y pregunta si cada valor está en la segunda.
3. Muéstralo solo si no había aparecido antes en la primera.
4. Cuenta cuántos mostraste para avisar si no hubo ninguno.

<!-- ojo -->
Un valor que se repite se muestra una sola vez, en el orden de la primera lista.
