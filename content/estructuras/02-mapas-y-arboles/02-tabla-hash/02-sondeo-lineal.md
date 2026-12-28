---
title: Sondeo lineal
minutes: 15
---

Cuando la casilla de una clave está ocupada por otra, el **sondeo lineal** prueba la siguiente, y la siguiente, hasta encontrar una vacía. Al llegar al final del arreglo, sigue desde la casilla 0.

## Insertar y buscar

Las dos operaciones recorren el mismo camino desde la casilla de la clave:

- **Insertar** una clave nueva: avanzar hasta la primera casilla vacía y dejarla ahí.
- **Buscar**: avanzar hasta encontrar la clave o una casilla vacía. Si aparece una casilla vacía, la clave no está, porque al insertarla se habría quedado ahí.

Cada casilla guarda un puntero a un par, y `NULL` es una casilla vacía:

```c run
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define CAPACIDAD 13

typedef struct {
    char *clave;
    int valor;
} Par;

Par *tabla[CAPACIDAD];    /* NULL es una casilla vacía */

unsigned int hash(const char *clave) {
    unsigned int h = 5381;
    for (int i = 0; clave[i] != '\0'; i++) {
        h = h * 33 + (unsigned char) clave[i];
    }
    return h;
}

/* Devuelve la casilla de la clave, o -1 si no está. Cuenta las casillas revisadas. */
int buscar(const char *clave, int *pasos) {
    int i = hash(clave) % CAPACIDAD;
    *pasos = 1;
    while (tabla[i] != NULL) {
        if (strcmp(tabla[i]->clave, clave) == 0) {
            return i;
        }
        i = (i + 1) % CAPACIDAD;
        (*pasos)++;
    }
    return -1;
}

/* Guarda una clave que no está en la primera casilla vacía desde su posición. */
void insertar(char *clave, int valor) {
    int i = hash(clave) % CAPACIDAD;
    while (tabla[i] != NULL) {
        i = (i + 1) % CAPACIDAD;
    }
    tabla[i] = malloc(sizeof(Par));
    tabla[i]->clave = clave;
    tabla[i]->valor = valor;
}

int main(void) {
    char *animales[] = {"perro", "gato", "raton", "loro", "pez", "puma"};
    for (int i = 0; i < 6; i++) {
        insertar(animales[i], i + 1);
    }

    for (int i = 0; i < CAPACIDAD; i++) {
        if (tabla[i] != NULL) {
            printf("%2d: %s = %d\n", i, tabla[i]->clave, tabla[i]->valor);
        }
    }

    char *buscados[] = {"puma", "lobo"};
    for (int k = 0; k < 2; k++) {
        int pasos;
        int i = buscar(buscados[k], &pasos);
        if (i >= 0) {
            printf("%s: casilla %d (pasos: %d)\n", buscados[k], i, pasos);
        } else {
            printf("%s: no esta (pasos: %d)\n", buscados[k], pasos);
        }
    }

    for (int i = 0; i < CAPACIDAD; i++) {
        free(tabla[i]);
    }
    return 0;
}
```

```output
 0: puma = 6
 3: perro = 1
 6: loro = 4
 7: pez = 5
11: gato = 2
12: raton = 3
puma: casilla 0 (pasos: 3)
lobo: no esta (pasos: 4)
```

`puma` debía ir en la 11, que tenía a `gato`. La 12 tenía a `raton`, y al dar la vuelta quedó en la 0. Buscarla repite ese camino: 11, 12 y 0. `lobo` también empieza en la 11 y no está: la búsqueda pasa por 11, 12 y 0 y se detiene en la 1, que está vacía.

```pip
idea: Insertar y buscar tienen que seguir exactamente el mismo camino. Si uno se desvía, el otro deja de encontrar las claves.
```

```quiz
question: Al buscar una clave con sondeo lineal, ¿cuándo se puede concluir que no está?
options:
  - Cuando su casilla está ocupada por otra clave.
  - Cuando se llega al final del arreglo.
  - Cuando aparece una casilla vacía en el camino.
  - Después de revisar tres casillas.
answer: 2
explain: Si la clave estuviera, al insertarla habría avanzado por el mismo camino y se habría quedado en la primera casilla vacía. Llegar a una vacía sin encontrarla prueba que no está.
```

## El problema de borrar

Borrar no puede ser solo dejar la casilla en `NULL`, porque eso corta los caminos que pasaban por ella:

```text
casilla:        11       12       0        1
antes:        [gato]  [raton]  [puma]   [    ]

borrar raton dejando la casilla vacía:
              [gato]  [    ]   [puma]   [    ]
buscar puma: 11 tiene otra clave, 12 está vacía... "no está". Error.

borrar raton con una marca:
              [gato]  [  X ]   [puma]   [    ]
buscar puma: 11, 12 tiene una marca y se sigue, 0 la encuentra.
```

La solución es el **borrado con marca**: la casilla queda marcada como borrada. Una marca no detiene la búsqueda, que sigue de largo, pero sí puede reutilizarse al insertar.

En C, la marca puede ser la dirección de un par global que no se usa para nada más:

```c
Par BORRADO;    /* su dirección marca las casillas borradas */

void eliminar(const char *clave) {
    int pasos;
    int i = buscar(clave, &pasos);
    if (i >= 0) {
        free(tabla[i]);
        tabla[i] = &BORRADO;
    }
}
```

`buscar` cambia muy poco: antes de comparar la clave, revisa que la casilla no sea la marca.

```c
if (tabla[i] != &BORRADO && strcmp(tabla[i]->clave, clave) == 0) {
    return i;
}
```

## Insertar sobre una marca

Al insertar una clave nueva, puede usarse la primera casilla marcada del camino en vez de seguir hasta una vacía. Pero primero hay que asegurarse de que la clave no esté más adelante, pasada la marca. El orden correcto es:

1. Buscar la clave. Si está, actualizar su valor y terminar.
2. Si no está, recorrer de nuevo el camino y dejarla en la primera casilla vacía o marcada.

```pip
idea: Una casilla puede estar vacía, ocupada o marcada. En cada ciclo que escribas, pregúntate qué haces con cada una.
question: Estás buscando una clave y llegas a una casilla marcada. ¿Qué haces?
options:
  - Te detienes, porque no está
  - Sigues con la siguiente
  - Vuelves a empezar
answer: 1
explain: La marca dice que ahí hubo algo. Lo único que detiene la búsqueda es una casilla vacía.
```

```quiz
question: Al borrar una clave de una tabla con sondeo lineal, ¿por qué no basta con dejar su casilla en NULL?
options:
  - Porque NULL no se puede asignar a un puntero de un par.
  - Porque las búsquedas de claves que pasaron por esa casilla se detendrían antes de llegar a ellas.
  - Porque la memoria del par no se liberaría.
  - Porque la tabla perdería su capacidad.
answer: 1
explain: Una casilla vacía significa que la búsqueda terminó. Las claves que al insertarse pasaron por esa casilla quedarían inalcanzables. La marca dice "aquí hubo algo, sigue buscando".
```
