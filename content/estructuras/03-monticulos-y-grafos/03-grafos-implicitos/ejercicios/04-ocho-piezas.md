---
title: Ocho piezas
difficulty: dificil
minutes: 35
tags:
  - grafos implícitos
  - BFS
  - map.h
summary: Resuelve el rompecabezas de 8 piezas con la menor cantidad de movidas, con BFS y un mapa de tableros visitados.
hints:
  - Escribe cada tablero como un string de 9 caracteres, como "123456780". Para cada vecino, copia el string e intercambia el 0 con la pieza de al lado.
  - text: Guarda los tableros visitados en un map.h con hash_string y equal_string. La clave debe ser un string que no cambie después, como el tablero guardado dentro de cada Estado.
    after: 2
  - text: Si la cola se vacía sin llegar a la meta, no hay solución. Hay a lo más 181 440 tableros alcanzables, así que el recorrido termina rápido.
    after: 3
tests:
  - in: |-
      123
      405
      786
    out: |
      Movidas: 2
  - in: |-
      123
      456
      780
    out: |
      Movidas: 0
  - in: |-
      052
      183
      476
    out: |
      Movidas: 8
  - in: |-
      867
      254
      301
    hidden: true
    out: |
      Movidas: 31
  - in: |-
      213
      456
      780
    hidden: true
    out: |
      Sin solucion
  - in: |-
      435
      781
      062
    hidden: true
    out: |
      Movidas: 20
---

El rompecabezas de 8 piezas es un tablero de 3 por 3 con las piezas del 1 al 8 y un hueco, que se escribe `0`. Cada movida desliza hacia el hueco una pieza vecina, de arriba, abajo, la izquierda o la derecha. La meta es dejar el tablero así:

```text
123
456
780
```

La entrada trae un tablero en 3 líneas. Muestra la menor cantidad de movidas para llegar a la meta, o `Sin solucion` si es imposible. No es un caso raro: desde la mitad de los tableros no se puede llegar.

Con la entrada:

```
123
405
786
```

La salida es:

```output
Movidas: 2
```

Primero el 5 se desliza a la izquierda y después el 6 sube:

```text
123    123    123
405 -> 450 -> 456
786    786    780
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "queue.h"
#include "map.h"

typedef struct {
    char tablero[10];
    int movidas;
} Estado;

Estado *nuevoEstado(const char *tablero, int movidas) {
    Estado *e = malloc(sizeof(Estado));
    strcpy(e->tablero, tablero);
    e->movidas = movidas;
    return e;
}

int main(void) {
    char inicio[10];
    for (int f = 0; f < 3; f++) {
        scanf("%3s", inicio + f * 3);
    }
    int df[4] = {-1, 1, 0, 0};
    int dc[4] = {0, 0, -1, 1};

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "queue.h"
#include "map.h"

typedef struct {
    char tablero[10];
    int movidas;
} Estado;

Estado *nuevoEstado(const char *tablero, int movidas) {
    Estado *e = malloc(sizeof(Estado));
    strcpy(e->tablero, tablero);
    e->movidas = movidas;
    return e;
}

int main(void) {
    char inicio[10];
    for (int f = 0; f < 3; f++) {
        scanf("%3s", inicio + f * 3);
    }
    int df[4] = {-1, 1, 0, 0};
    int dc[4] = {0, 0, -1, 1};

    Map *visitados = map_create(hash_string, equal_string);
    Queue *cola = queue_create();
    Estado *primero = nuevoEstado(inicio, 0);
    map_insert(visitados, primero->tablero, primero);
    queue_insert(cola, primero);
    int respuesta = -1;
    while (queue_size(cola) > 0) {
        Estado *e = queue_remove(cola);
        if (strcmp(e->tablero, "123456780") == 0) {
            respuesta = e->movidas;
            break;
        }
        int hueco = strchr(e->tablero, '0') - e->tablero;
        int f = hueco / 3;
        int c = hueco % 3;
        for (int k = 0; k < 4; k++) {
            int nf = f + df[k];
            int nc = c + dc[k];
            if (nf < 0 || nf >= 3 || nc < 0 || nc >= 3) {
                continue;
            }
            char siguiente[10];
            strcpy(siguiente, e->tablero);
            siguiente[hueco] = siguiente[nf * 3 + nc];
            siguiente[nf * 3 + nc] = '0';
            if (map_search(visitados, siguiente) == NULL) {
                Estado *otro = nuevoEstado(siguiente, e->movidas + 1);
                map_insert(visitados, otro->tablero, otro);
                queue_insert(cola, otro);
            }
        }
    }

    if (respuesta == -1) {
        printf("Sin solucion\n");
    } else {
        printf("Movidas: %d\n", respuesta);
    }
    for (MapPair *par = map_first(visitados); par != NULL; par = map_next(visitados)) {
        free(par->value);
    }
    map_destroy(visitados);
    queue_destroy(cola);
    return 0;
}
```

<!-- explicacion -->
Cada tablero es un estado y cada movida es una arista. Los tableros no caben cómodamente en un arreglo, pero como strings sirven de claves en un mapa con tabla hash, y revisar si uno ya se vio cuesta O(1) en promedio.

Hay 9! = 362 880 tableros, y desde cualquiera de ellos se alcanza exactamente la mitad. Si la meta está en la otra mitad, el BFS visita los 181 440 tableros alcanzables y termina sin encontrarla. Cada Estado se guarda una sola vez en el mapa, así que recorrer el mapa al final libera todos, incluso los que quedaron en la cola.

<!-- pasos -->
1. Un estado es el tablero completo, escrito como un string de 9 caracteres.
2. Haz un recorrido en anchura desde el tablero de la entrada, y guarda en un mapa los que ya viste.
3. Al sacar un tablero, compáralo con la meta. Si es igual, sus movidas son la respuesta.
4. Si no, busca dónde está el hueco y calcula su fila y su columna.
5. Por cada vecino del hueco, copia el tablero e intercambia las dos casillas. Si es nuevo, guárdalo y ponlo en la cola.

<!-- ojo -->
En el string, el final de una fila queda al lado del comienzo de la siguiente, pero en el tablero no son vecinos.

<!-- pregunta -->
```quiz
question: El tablero es 123, 456 y 708. ¿Cuántas movidas faltan para la meta?
options:
  - Ninguna
  - "1"
  - "2"
answer: 1
explain: El 8 se desliza hacia el hueco, que está a su izquierda.
```
