---
title: Buscar con bsearch
minutes: 10
---

`bsearch` es la búsqueda binaria de la biblioteca estándar. Como toda búsqueda binaria, necesita que el arreglo esté ordenado, y con el **mismo criterio** que usa para comparar.

```c run
#include <stdio.h>
#include <stdlib.h>

int comparar(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    if (x < y) return -1;
    if (x > y) return 1;
    return 0;
}

int main(void) {
    int v[7] = {50, 10, 40, 70, 20, 60, 30};
    qsort(v, 7, sizeof(int), comparar);

    int buscado = 40;
    int *encontrado = bsearch(&buscado, v, 7, sizeof(int), comparar);
    if (encontrado != NULL) {
        printf("Está en el índice %ld\n", (long)(encontrado - v));
    } else {
        printf("No está\n");
    }
    return 0;
}
```

## Qué recibe y qué devuelve

```c
bsearch(&clave, arreglo, cantidad, tamaño, funcionComparar);
```

- El primer argumento es la **dirección** de lo que buscas, no el valor.
- El resto es igual que en `qsort`.
- Devuelve un puntero al elemento encontrado o `NULL` si no está.

Para saber en qué posición quedó, resta el inicio del arreglo: `encontrado - v`. Restar dos punteros al mismo arreglo da la distancia entre ellos, contada en elementos.

```pip
idea: "`bsearch` devuelve un puntero al elemento, no su posición, y `NULL` si no lo encuentra."
question: Buscas un valor que no está y usas *p sin preguntar nada, donde p es lo que devolvió bsearch. ¿Qué pasa?
options:
  - "*p vale 0"
  - "*p vale -1"
  - El programa se cae
answer: 2
explain: p vale NULL, así que no hay nada que leer. Por eso primero se pregunta si p es distinto de NULL.
```

## Buscar structs por un campo

Para buscar un struct por su código, armas un struct "de mentira" con solo ese campo lleno y lo usas como clave. La función de comparación solo mira el código:

```c
typedef struct {
    int codigo;
    int stock;
} Item;

int porCodigo(const void *a, const void *b) {
    const Item *p = a;
    const Item *q = b;
    if (p->codigo < q->codigo) return -1;
    if (p->codigo > q->codigo) return 1;
    return 0;
}

// ...después de ordenar con qsort(items, n, sizeof(Item), porCodigo):
Item clave = {codigoBuscado, 0};
Item *it = bsearch(&clave, items, n, sizeof(Item), porCodigo);
if (it != NULL) {
    printf("Stock: %d\n", it->stock);
}
```

> [!IMPORTANT]
> Si ordenas por precio y buscas por código, `bsearch` falla en silencio. Ordena y busca siempre con la misma función de comparación.

```quiz
question: ¿Qué devuelve bsearch si no encuentra el valor?
options:
  - "-1"
  - "NULL"
  - "El índice donde debería estar"
answer: 1
explain: "bsearch devuelve un puntero: al elemento encontrado o NULL si no existe."
```
