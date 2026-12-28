---
title: Ranking con punteros
difficulty: media
minutes: 15
tags:
  - punteros dobles
  - qsort
  - structs
summary: Ordena un arreglo de punteros a jugadores con qsort, sin mover los structs.
hints:
  - Cada elemento del arreglo es un Jugador *, así que qsort le pasa a la comparación la dirección de uno de ellos, un Jugador **. Escribe Jugador *x = *(Jugador **) a;
  - text: Para ordenar de mayor a menor puntaje, devuelve un número negativo cuando x tiene más puntos que y. Si empatan, usa strcmp con los nombres.
    after: 2
tests:
  - in: |-
      4
      Joaquin 120
      Sofia 340
      Emilia 120
      Diego 90
    out: |
      1. Sofia 340
      2. Emilia 120
      3. Joaquin 120
      4. Diego 90
  - in: |-
      1
      Martina 0
    out: |
      1. Martina 0
  - in: |-
      5
      e 5
      d 5
      c 5
      b 5
      a 5
    hidden: true
    out: |
      1. a 5
      2. b 5
      3. c 5
      4. d 5
      5. e 5
  - in: |-
      3
      Ignacio 1000
      Pia 2000
      Renata 1500
    hidden: true
    out: |
      1. Pia 2000
      2. Renata 1500
      3. Ignacio 1000
---

Lee `n` jugadores con su nombre (una palabra) y su puntaje. `main` crea cada jugador en el heap y guarda su dirección en un arreglo de punteros.

Completa la función de comparación para que `qsort` ordene **el arreglo de punteros** de mayor a menor puntaje; con el mismo puntaje, por nombre en orden alfabético. Después se muestra el ranking.

Con la entrada:

```
4
Joaquin 120
Sofia 340
Emilia 120
Diego 90
```

La salida es:

```output
1. Sofia 340
2. Emilia 120
3. Joaquin 120
4. Diego 90
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char nombre[21];
    int puntaje;
} Jugador;

int comparar(const void *a, const void *b) {
    return 0;
}

int main(void) {
    int n;
    scanf("%d", &n);
    Jugador **ranking = malloc(n * sizeof(Jugador *));
    for (int i = 0; i < n; i++) {
        ranking[i] = malloc(sizeof(Jugador));
        scanf("%20s %d", ranking[i]->nombre, &ranking[i]->puntaje);
    }

    qsort(ranking, n, sizeof(Jugador *), comparar);

    for (int i = 0; i < n; i++) {
        printf("%d. %s %d\n", i + 1, ranking[i]->nombre, ranking[i]->puntaje);
        free(ranking[i]);
    }
    free(ranking);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char nombre[21];
    int puntaje;
} Jugador;

int comparar(const void *a, const void *b) {
    Jugador *x = *(Jugador **) a;
    Jugador *y = *(Jugador **) b;
    if (x->puntaje != y->puntaje) {
        return y->puntaje - x->puntaje;
    }
    return strcmp(x->nombre, y->nombre);
}

int main(void) {
    int n;
    scanf("%d", &n);
    Jugador **ranking = malloc(n * sizeof(Jugador *));
    for (int i = 0; i < n; i++) {
        ranking[i] = malloc(sizeof(Jugador));
        scanf("%20s %d", ranking[i]->nombre, &ranking[i]->puntaje);
    }

    qsort(ranking, n, sizeof(Jugador *), comparar);

    for (int i = 0; i < n; i++) {
        printf("%d. %s %d\n", i + 1, ranking[i]->nombre, ranking[i]->puntaje);
        free(ranking[i]);
    }
    free(ranking);
    return 0;
}
```

<!-- explicacion -->
`qsort` no sabe qué hay en el arreglo: a la comparación le pasa la dirección de dos elementos. Como cada elemento es un `Jugador *`, esa dirección es un `Jugador **`, y hay que desreferenciarla una vez para llegar al jugador.

Ordenar punteros en vez de structs es más barato: cada intercambio mueve 4 bytes en lugar del struct completo. Es la misma idea que usan los TDAs de este ramo, que guardan direcciones (`void *`) y no copias de los datos.

<!-- pasos -->
1. La comparación recibe direcciones de casillas, y en cada casilla hay un puntero a un jugador.
2. Saca de cada una su jugador.
3. Si los puntajes son distintos, va primero el más alto.
4. Si son iguales, decide el nombre.

<!-- ojo -->
Se ordenan punteros, y no jugadores: hay un nivel más que en un arreglo de structs.

<!-- pregunta -->
```quiz
question: Pedro y Ana tienen 200 puntos, y Luz, 250. ¿En qué orden salen?
options:
  - Luz, Pedro, Ana
  - Luz, Ana, Pedro
  - Ana, Pedro, Luz
answer: 1
explain: Primero va el puntaje más alto. Con el mismo puntaje decide el nombre.
```
