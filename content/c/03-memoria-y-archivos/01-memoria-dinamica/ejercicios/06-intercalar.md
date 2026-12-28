---
title: Intercalar dos listas
difficulty: media
minutes: 12
tags:
  - malloc
  - arreglos
summary: Crea un arreglo nuevo que alterna los elementos de dos listas de largos distintos.
hints:
  - El resultado tiene exactamente n + m elementos, así que pide esa cantidad con malloc.
  - text: Avanza con un índice en cada lista. En cada vuelta, copia uno de la primera si le quedan y uno de la segunda si le quedan.
    after: 2
  - text: El ciclo sigue mientras quede algo en cualquiera de las dos listas, es decir, con la condición i < n || j < m.
    after: 3
tests:
  - in: |-
      3
      1 2 3
      5
      10 20 30 40 50
    out: |
      1 10 2 20 3 30 40 50
  - in: |-
      4
      1 1 1 1
      1
      9
    out: |
      1 9 1 1 1
  - in: |-
      1
      5
      1
      6
    hidden: true
    out: |
      5 6
  - in: |-
      2
      -1 -2
      3
      7 8 9
    hidden: true
    out: |
      -1 7 -2 8 9
---

Escribe la función `int *intercalar(int a[], int n, int b[], int m)`, que crea un arreglo nuevo con los elementos de las dos listas alternados: el primero de `a`, el primero de `b`, el segundo de `a`, el segundo de `b`, y así. Cuando una lista se acaba, se copia lo que queda de la otra.

Lee las dos listas, cada una con su largo (al menos 1) y guardada en memoria dinámica del tamaño justo, y muestra el resultado. Libera toda la memoria al terminar.

Con la entrada:

```
3
1 2 3
5
10 20 30 40 50
```

La salida es:

```output
1 10 2 20 3 30 40 50
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int *intercalar(int a[], int n, int b[], int m) {

}

int main(void) {
    int n, m;

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int *intercalar(int a[], int n, int b[], int m) {
    int *r = malloc((n + m) * sizeof(int));
    if (r == NULL) {
        return NULL;
    }
    int i = 0, j = 0, k = 0;
    while (i < n || j < m) {
        if (i < n) {
            r[k] = a[i];
            i++;
            k++;
        }
        if (j < m) {
            r[k] = b[j];
            j++;
            k++;
        }
    }
    return r;
}

int *leer_lista(int *largo) {
    scanf("%d", largo);
    int *v = malloc(*largo * sizeof(int));
    if (v != NULL) {
        for (int i = 0; i < *largo; i++) {
            scanf("%d", &v[i]);
        }
    }
    return v;
}

int main(void) {
    int n, m;
    int *a = leer_lista(&n);
    int *b = leer_lista(&m);
    int *r = NULL;
    if (a != NULL && b != NULL) {
        r = intercalar(a, n, b, m);
    }
    if (r == NULL) {
        printf("Sin memoria\n");
    } else {
        for (int k = 0; k < n + m; k++) {
            if (k > 0) {
                printf(" ");
            }
            printf("%d", r[k]);
        }
        printf("\n");
    }
    free(a);
    free(b);
    free(r);
    return 0;
}
```

<!-- explicacion -->
Los dos `if` dentro del ciclo son independientes: mientras queden elementos en las dos listas se copia uno de cada una, y cuando una se termina el otro `if` sigue solo. `leer_lista` evita escribir dos veces el mismo código de lectura y devuelve el largo por un puntero. `free(NULL)` no hace nada, así que se puede llamar con los tres punteros aunque alguno no haya alcanzado a crearse.

<!-- pasos -->
1. Pide un arreglo donde quepan las dos listas juntas.
2. Lleva una posición para cada lista y otra para el resultado.
3. En cada vuelta copia uno de la primera y uno de la segunda, si todavía les quedan.
4. Repite mientras quede algo en alguna de las dos.
5. Muestra el resultado y libera los tres arreglos.

<!-- ojo -->
Las listas pueden tener largos distintos: cuando una se acaba, sigue solo la otra.
