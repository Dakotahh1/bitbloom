---
title: Un conjunto ordenado
difficulty: media
minutes: 20
tags:
  - arreglos
  - búsqueda binaria
summary: Guarda un conjunto de números en un arreglo ordenado y búscalos con búsqueda binaria.
hints:
  - posicion es la de la lección. Con ella, x está en el conjunto si la posición es menor que tamano y en esa casilla está x.
  - text: Para agregar, si x no está, corre a la derecha los datos desde su posición y escríbelo ahí. Si el arreglo está lleno, duplica antes la capacidad.
    after: 2
  - text: Para quitar, si x está, corre a la izquierda los datos que vienen después de su posición.
    after: 3
tests:
  - in: |-
      AGREGAR 8
      AGREGAR 3
      AGREGAR 12
      AGREGAR 3
      MOSTRAR
      ESTA 12
      ESTA 5
      QUITAR 8
      QUITAR 8
      AGREGAR 1
      MOSTRAR
    out: |
      Ya estaba
      {3, 8, 12}
      SI
      NO
      No estaba
      {1, 3, 12}
  - in: |-
      MOSTRAR
      ESTA 0
      QUITAR 4
      AGREGAR -2
      AGREGAR -7
      AGREGAR 0
      MOSTRAR
    out: |
      {}
      NO
      No estaba
      {-7, -2, 0}
  - in: |-
      AGREGAR 50
      AGREGAR 40
      AGREGAR 30
      AGREGAR 20
      AGREGAR 10
      AGREGAR 60
      MOSTRAR
      QUITAR 10
      QUITAR 60
      QUITAR 30
      ESTA 30
      ESTA 40
      MOSTRAR
    hidden: true
    out: |
      {10, 20, 30, 40, 50, 60}
      NO
      SI
      {20, 40, 50}
---

Un **conjunto** guarda datos sin repetir. Este lo hace en un arreglo dinámico ordenado, para que buscar cueste unas pocas comparaciones. Completa:

- `posicion(C, x)`: la primera posición con un valor mayor o igual a `x`, con búsqueda binaria.
- `esta(C, x)`: devuelve 1 si `x` está en el conjunto y 0 si no.
- `agregar(C, x)`: inserta `x` en su lugar y devuelve 1, o devuelve 0 si ya estaba.
- `quitar(C, x)`: saca `x` y devuelve 1, o devuelve 0 si no estaba.

`main` lee comandos `AGREGAR x`, `QUITAR x`, `ESTA x` y `MOSTRAR`. Con la entrada:

```
AGREGAR 8
AGREGAR 3
AGREGAR 12
AGREGAR 3
MOSTRAR
ESTA 12
ESTA 5
QUITAR 8
QUITAR 8
AGREGAR 1
MOSTRAR
```

La salida es:

```output
Ya estaba
{3, 8, 12}
SI
NO
No estaba
{1, 3, 12}
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int *datos;
    int tamano;
    int capacidad;
} Conjunto;

Conjunto *crearConjunto(void) {
    Conjunto *C = malloc(sizeof(Conjunto));
    C->capacidad = 2;
    C->tamano = 0;
    C->datos = malloc(C->capacidad * sizeof(int));
    return C;
}

int posicion(Conjunto *C, int x) {
    return 0;
}

int esta(Conjunto *C, int x) {
    return 0;
}

int agregar(Conjunto *C, int x) {
    return 0;
}

int quitar(Conjunto *C, int x) {
    return 0;
}

void mostrar(Conjunto *C) {
    printf("{");
    for (int i = 0; i < C->tamano; i++) {
        printf(i == 0 ? "%d" : ", %d", C->datos[i]);
    }
    printf("}\n");
}

int main(void) {
    Conjunto *C = crearConjunto();
    char comando[20];
    int x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(C);
            continue;
        }
        scanf("%d", &x);
        if (strcmp(comando, "AGREGAR") == 0 && !agregar(C, x)) {
            printf("Ya estaba\n");
        } else if (strcmp(comando, "QUITAR") == 0 && !quitar(C, x)) {
            printf("No estaba\n");
        } else if (strcmp(comando, "ESTA") == 0) {
            printf("%s\n", esta(C, x) ? "SI" : "NO");
        }
    }
    free(C->datos);
    free(C);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int *datos;
    int tamano;
    int capacidad;
} Conjunto;

Conjunto *crearConjunto(void) {
    Conjunto *C = malloc(sizeof(Conjunto));
    C->capacidad = 2;
    C->tamano = 0;
    C->datos = malloc(C->capacidad * sizeof(int));
    return C;
}

int posicion(Conjunto *C, int x) {
    int izq = 0, der = C->tamano;
    while (izq < der) {
        int medio = izq + (der - izq) / 2;
        if (C->datos[medio] < x) {
            izq = medio + 1;
        } else {
            der = medio;
        }
    }
    return izq;
}

int esta(Conjunto *C, int x) {
    int p = posicion(C, x);
    return p < C->tamano && C->datos[p] == x;
}

int agregar(Conjunto *C, int x) {
    int p = posicion(C, x);
    if (p < C->tamano && C->datos[p] == x) {
        return 0;
    }
    if (C->tamano == C->capacidad) {
        int *nuevo = realloc(C->datos, 2 * C->capacidad * sizeof(int));
        if (nuevo == NULL) {
            exit(1);
        }
        C->datos = nuevo;
        C->capacidad *= 2;
    }
    for (int i = C->tamano; i > p; i--) {
        C->datos[i] = C->datos[i - 1];
    }
    C->datos[p] = x;
    C->tamano++;
    return 1;
}

int quitar(Conjunto *C, int x) {
    int p = posicion(C, x);
    if (p == C->tamano || C->datos[p] != x) {
        return 0;
    }
    for (int i = p; i < C->tamano - 1; i++) {
        C->datos[i] = C->datos[i + 1];
    }
    C->tamano--;
    return 1;
}

void mostrar(Conjunto *C) {
    printf("{");
    for (int i = 0; i < C->tamano; i++) {
        printf(i == 0 ? "%d" : ", %d", C->datos[i]);
    }
    printf("}\n");
}

int main(void) {
    Conjunto *C = crearConjunto();
    char comando[20];
    int x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(C);
            continue;
        }
        scanf("%d", &x);
        if (strcmp(comando, "AGREGAR") == 0 && !agregar(C, x)) {
            printf("Ya estaba\n");
        } else if (strcmp(comando, "QUITAR") == 0 && !quitar(C, x)) {
            printf("No estaba\n");
        } else if (strcmp(comando, "ESTA") == 0) {
            printf("%s\n", esta(C, x) ? "SI" : "NO");
        }
    }
    free(C->datos);
    free(C);
    return 0;
}
```

<!-- explicacion -->
Las tres operaciones empiezan igual: `posicion` encuentra en pocas comparaciones dónde está `x` o dónde debería estar. Que la casilla tenga justo `x` responde si está; si no está, esa misma posición es donde se inserta para mantener el orden.

Buscar cuesta unas 20 comparaciones aunque haya un millón de datos, pero agregar y quitar todavía corren los datos mayores. En el segundo módulo vas a ver árboles que mantienen el orden y además insertan y eliminan sin correr nada.

<!-- pasos -->
1. Para la posición, parte el tramo por la mitad: si el del medio es menor, sigue a la derecha. Si no, sigue a la izquierda, sin descartarlo.
2. Un dato está en el conjunto si en esa posición hay algo, y es justo ese dato.
3. Para agregar, si ya está, termina. Si no, asegura el espacio, corre los mayores a la derecha y escríbelo.
4. Para quitar, si no está, termina. Si está, corre los que siguen a la izquierda.

<!-- ojo -->
Si el dato es mayor que todos, su posición es igual al tamaño, y ahí no hay nada que leer.
