---
title: ¿Quién faltó?
difficulty: media
minutes: 12
tags:
  - bsearch
  - qsort
summary: Compara la lista de inscritos con la de asistentes usando qsort y bsearch, y muestra quién faltó.
hints:
  - Ordena las dos listas con qsort. Las dos son de enteros, así que sirve la misma función de comparación.
  - text: Recorre los inscritos, ya ordenados, y busca cada uno con bsearch en la lista de asistentes. Si bsearch devuelve NULL, esa persona faltó.
    after: 2
  - text: Al recorrer los inscritos ya ordenados, los ausentes salen solos de menor a mayor.
    after: 3
tests:
  - in: |-
      6
      2034 1001 1500 1777 1200 1999
      4
      1500 2034 1001 1999
    out: |
      Ausentes: 1200 1777
  - in: |-
      2
      10 20
      2
      20 10
    out: |
      No faltó nadie
  - in: |-
      3
      5 3 1
      0
    hidden: true
    out: |
      Ausentes: 1 3 5
  - in: |-
      5
      9 8 7 6 5
      3
      6 8 100
    hidden: true
    out: |
      Ausentes: 5 7 9
---

Una clase tiene `n` estudiantes inscritos y a una charla llegaron `m` personas, todas identificadas por un número. Lee la cantidad de inscritos (entre 1 y 100) y sus números, y después la cantidad de asistentes (entre 0 y 100) y los suyos. Las listas vienen desordenadas.

Muestra los números de los inscritos que no asistieron, de menor a mayor, usando `qsort` para ordenar y `bsearch` para buscar. Si no faltó nadie, muestra `No faltó nadie`. Los asistentes que no están inscritos no importan.

Con la entrada:

```
6
2034 1001 1500 1777 1200 1999
4
1500 2034 1001 1999
```

La salida es:

```output
Ausentes: 1200 1777
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int comparar(const void *a, const void *b) {

}

int main(void) {
    int inscritos[100], asistentes[100];
    int n, m;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int comparar(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    if (x < y) {
        return -1;
    }
    if (x > y) {
        return 1;
    }
    return 0;
}

int main(void) {
    int inscritos[100], asistentes[100];
    int n, m;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &inscritos[i]);
    }
    scanf("%d", &m);
    for (int i = 0; i < m; i++) {
        scanf("%d", &asistentes[i]);
    }
    qsort(inscritos, n, sizeof(int), comparar);
    qsort(asistentes, m, sizeof(int), comparar);
    int ausentes = 0;
    for (int i = 0; i < n; i++) {
        int *encontrado = bsearch(&inscritos[i], asistentes, m, sizeof(int), comparar);
        if (encontrado == NULL) {
            if (ausentes == 0) {
                printf("Ausentes:");
            }
            printf(" %d", inscritos[i]);
            ausentes++;
        }
    }
    if (ausentes == 0) {
        printf("No faltó nadie\n");
    } else {
        printf("\n");
    }
    return 0;
}
```

<!-- explicacion -->
`bsearch` solo funciona sobre una lista ordenada, por eso los asistentes se ordenan primero. Ordenar también los inscritos tiene otro propósito: al recorrerlos en orden, los ausentes se muestran de menor a mayor sin trabajo extra. Como `bsearch` devuelve `NULL` cuando no encuentra la clave, esa comparación es todo lo que hace falta para detectar una ausencia.

<!-- pasos -->
1. Lee las dos listas y ordénalas.
2. Recorre los inscritos, que ya quedaron de menor a mayor.
3. Busca cada uno entre los asistentes.
4. Si no está, muéstralo y cuéntalo.
5. Si no mostraste a ninguno, avisa que no faltó nadie.

<!-- ojo -->
Las listas vienen desordenadas, y puede que a la charla no haya llegado nadie.
