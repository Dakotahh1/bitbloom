---
title: Borrar sin marcas
difficulty: media
minutes: 20
tags:
  - tabla hash
  - sondeo lineal
summary: Quita claves de una tabla con sondeo lineal sin dejar marcas, reacomodando las claves que siguen.
tests:
  - in: |-
      7
      INSERTAR 3
      INSERTAR 10
      INSERTAR 5
      INSERTAR 17
      INSERTAR 12
      MOSTRAR
      QUITAR 10
      MOSTRAR
      BUSCAR 12
      BUSCAR 10
      QUITAR 8
      INSERTAR 5
    out: |
      3 en casilla 3
      10 en casilla 4
      5 en casilla 5
      17 en casilla 6
      12 en casilla 0
      Tabla: 12 . . 3 10 5 17
      10 quitado (movidas: 2)
      Tabla: . . . 3 17 5 12
      12 en casilla 6 (pasos: 2)
      10 no esta (pasos: 5)
      8 no esta
      5 ya esta
  - in: |-
      5
      INSERTAR 4
      INSERTAR 9
      INSERTAR 14
      INSERTAR 1
      QUITAR 4
      MOSTRAR
      BUSCAR 14
    out: |
      4 en casilla 4
      9 en casilla 0
      14 en casilla 1
      1 en casilla 2
      4 quitado (movidas: 3)
      Tabla: 14 1 . . 9
      14 en casilla 0 (pasos: 2)
  - in: |-
      11
      INSERTAR 97
      INSERTAR 64
      INSERTAR 11
      INSERTAR 85
      INSERTAR 98
      INSERTAR 42
      INSERTAR 88
      INSERTAR 66
      MOSTRAR
      BUSCAR 85
      BUSCAR 97
      BUSCAR 11
      BUSCAR 98
      BUSCAR 66
      INSERTAR 66
      INSERTAR 22
      BUSCAR 97
      QUITAR 85
      MOSTRAR
      QUITAR 66
      MOSTRAR
      BUSCAR 22
      INSERTAR 55
      INSERTAR 33
      QUITAR 107
      BUSCAR 88
      QUITAR 107
      BUSCAR 108
      QUITAR 64
      MOSTRAR
      QUITAR 33
      MOSTRAR
      QUITAR 55
      MOSTRAR
      QUITAR 11
      MOSTRAR
      QUITAR 88
      MOSTRAR
      BUSCAR 97
      BUSCAR 22
      BUSCAR 109
    hidden: true
    out: |
      97 en casilla 9
      64 en casilla 10
      11 en casilla 0
      85 en casilla 8
      98 en casilla 1
      42 en casilla 2
      88 en casilla 3
      66 en casilla 4
      Tabla: 11 98 42 88 66 . . . 85 97 64
      85 en casilla 8 (pasos: 1)
      97 en casilla 9 (pasos: 1)
      11 en casilla 0 (pasos: 1)
      98 en casilla 1 (pasos: 3)
      66 en casilla 4 (pasos: 5)
      66 ya esta
      22 en casilla 5
      97 en casilla 9 (pasos: 1)
      85 quitado (movidas: 0)
      Tabla: 11 98 42 88 66 22 . . . 97 64
      66 quitado (movidas: 1)
      Tabla: 11 98 42 88 22 . . . . 97 64
      22 en casilla 4 (pasos: 5)
      55 en casilla 5
      33 en casilla 6
      107 no esta
      88 en casilla 3 (pasos: 4)
      107 no esta
      108 no esta (pasos: 10)
      64 quitado (movidas: 6)
      Tabla: 11 42 88 22 55 33 . . . 97 98
      33 quitado (movidas: 0)
      Tabla: 11 42 88 22 55 . . . . 97 98
      55 quitado (movidas: 0)
      Tabla: 11 42 88 22 . . . . . 97 98
      11 quitado (movidas: 3)
      Tabla: 42 88 22 . . . . . . 97 98
      88 quitado (movidas: 1)
      Tabla: 42 22 . . . . . . . 97 98
      97 en casilla 9 (pasos: 1)
      22 en casilla 1 (pasos: 2)
      109 no esta (pasos: 4)
  - in: |-
      13
      INSERTAR 64
      INSERTAR 89
      INSERTAR 27
      INSERTAR 24
      INSERTAR 57
      INSERTAR 50
      INSERTAR 109
      INSERTAR 52
      INSERTAR 25
      INSERTAR 39
      MOSTRAR
      QUITAR 128
      BUSCAR 57
      QUITAR 57
      MOSTRAR
      QUITAR 109
      MOSTRAR
      QUITAR 52
      MOSTRAR
      BUSCAR 24
      QUITAR 24
      MOSTRAR
      QUITAR 25
      MOSTRAR
      BUSCAR 27
      INSERTAR 104
      QUITAR 50
      MOSTRAR
      INSERTAR 92
      QUITAR 27
      MOSTRAR
      QUITAR 64
      MOSTRAR
      QUITAR 92
      MOSTRAR
      BUSCAR 117
      BUSCAR 39
      QUITAR 89
      MOSTRAR
      BUSCAR 104
      QUITAR 104
      MOSTRAR
      BUSCAR 39
      QUITAR 128
      BUSCAR 129
      BUSCAR 39
      QUITAR 39
      MOSTRAR
      INSERTAR 11
      INSERTAR 63
      BUSCAR 11
      QUITAR 63
      MOSTRAR
      QUITAR 118
      BUSCAR 11
      QUITAR 11
      MOSTRAR
      BUSCAR 117
      INSERTAR 31
      QUITAR 31
      MOSTRAR
    hidden: true
    out: |
      64 en casilla 12
      89 en casilla 11
      27 en casilla 1
      24 en casilla 0
      57 en casilla 5
      50 en casilla 2
      109 en casilla 6
      52 en casilla 3
      25 en casilla 4
      39 en casilla 7
      Tabla: 24 27 50 52 25 57 109 39 . . . 89 64
      128 no esta
      57 en casilla 5 (pasos: 1)
      57 quitado (movidas: 2)
      Tabla: 24 27 50 52 25 109 39 . . . . 89 64
      109 quitado (movidas: 1)
      Tabla: 24 27 50 52 25 39 . . . . . 89 64
      52 quitado (movidas: 2)
      Tabla: 24 27 50 25 39 . . . . . . 89 64
      24 en casilla 0 (pasos: 3)
      24 quitado (movidas: 3)
      Tabla: 50 27 25 39 . . . . . . . 89 64
      25 quitado (movidas: 1)
      Tabla: 50 27 39 . . . . . . . . 89 64
      27 en casilla 1 (pasos: 1)
      104 en casilla 3
      50 quitado (movidas: 2)
      Tabla: 39 27 104 . . . . . . . . 89 64
      92 en casilla 3
      27 quitado (movidas: 2)
      Tabla: 39 104 92 . . . . . . . . 89 64
      64 quitado (movidas: 0)
      Tabla: 39 104 92 . . . . . . . . 89 .
      92 quitado (movidas: 0)
      Tabla: 39 104 . . . . . . . . . 89 .
      117 no esta (pasos: 3)
      39 en casilla 0 (pasos: 1)
      89 quitado (movidas: 0)
      Tabla: 39 104 . . . . . . . . . . .
      104 en casilla 1 (pasos: 2)
      104 quitado (movidas: 0)
      Tabla: 39 . . . . . . . . . . . .
      39 en casilla 0 (pasos: 1)
      128 no esta
      129 no esta (pasos: 1)
      39 en casilla 0 (pasos: 1)
      39 quitado (movidas: 0)
      Tabla: . . . . . . . . . . . . .
      11 en casilla 11
      63 en casilla 12
      11 en casilla 11 (pasos: 1)
      63 quitado (movidas: 0)
      Tabla: . . . . . . . . . . . 11 .
      118 no esta
      11 en casilla 11 (pasos: 1)
      11 quitado (movidas: 0)
      Tabla: . . . . . . . . . . . . .
      117 no esta (pasos: 1)
      31 en casilla 5
      31 quitado (movidas: 0)
      Tabla: . . . . . . . . . . . . .
---

Una tabla guarda enteros no negativos con sondeo lineal, y la casilla de `x` es `x % capacidad`. En vez de dejar una marca al quitar una clave, esta tabla rellena el hueco: deja vacía la casilla y después recorre las que siguen, hasta la primera vacía, sacando cada clave y volviendo a insertarla. Así las búsquedas nunca se cortan antes de tiempo, y la tabla no acumula marcas.

La capacidad viene en la primera línea, y la tabla siempre tiene al menos una casilla vacía. Completa las tres funciones:

- `buscar(tabla, capacidad, x, &pasos)`: la casilla de `x`, o -1 si no está. `pasos` cuenta las casillas revisadas, incluida la vacía que termina la búsqueda.
- `insertar(tabla, capacidad, x)`: si `x` no está, lo guarda en la primera casilla vacía de su camino y devuelve esa casilla. Si ya estaba, devuelve -1.
- `quitar(tabla, capacidad, x)`: quita `x` como se explicó y devuelve cuántas claves terminaron en una casilla distinta de la que tenían, o -1 si `x` no estaba.

Con la entrada:

```
7
INSERTAR 3
INSERTAR 10
INSERTAR 5
INSERTAR 17
INSERTAR 12
MOSTRAR
QUITAR 10
MOSTRAR
BUSCAR 12
BUSCAR 10
QUITAR 8
INSERTAR 5
```

La salida es:

```output
3 en casilla 3
10 en casilla 4
5 en casilla 5
17 en casilla 6
12 en casilla 0
Tabla: 12 . . 3 10 5 17
10 quitado (movidas: 2)
Tabla: . . . 3 17 5 12
12 en casilla 6 (pasos: 2)
10 no esta (pasos: 5)
8 no esta
5 ya esta
```

Al quitar 10 quedan por revisar 5, 17 y 12. El 5 vuelve a su casilla, el 17 pasa a la 4, que dejó libre el 10, y el 12, que había dado la vuelta hasta la casilla 0, pasa a la 6.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define VACIA -1

/* Devuelve la casilla de x, o -1 si no está. pasos cuenta las casillas revisadas. */
int buscar(int *tabla, int capacidad, int x, int *pasos) {
    return -1;
}

/* Guarda x en la primera casilla vacía de su camino y devuelve esa casilla, o -1 si ya estaba. */
int insertar(int *tabla, int capacidad, int x) {
    return -1;
}

/* Quita x y vuelve a insertar las claves que lo siguen hasta la primera casilla vacía.
   Devuelve cuántas cambiaron de casilla, o -1 si x no estaba. */
int quitar(int *tabla, int capacidad, int x) {
    return -1;
}

int main(void) {
    int capacidad, x;
    scanf("%d", &capacidad);
    int *tabla = malloc(capacidad * sizeof(int));
    for (int i = 0; i < capacidad; i++) {
        tabla[i] = VACIA;
    }

    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "MOSTRAR") == 0) {
            printf("Tabla:");
            for (int i = 0; i < capacidad; i++) {
                if (tabla[i] == VACIA) {
                    printf(" .");
                } else {
                    printf(" %d", tabla[i]);
                }
            }
            printf("\n");
        } else if (strcmp(comando, "INSERTAR") == 0) {
            scanf("%d", &x);
            int casilla = insertar(tabla, capacidad, x);
            if (casilla == -1) {
                printf("%d ya esta\n", x);
            } else {
                printf("%d en casilla %d\n", x, casilla);
            }
        } else if (strcmp(comando, "QUITAR") == 0) {
            scanf("%d", &x);
            int movidas = quitar(tabla, capacidad, x);
            if (movidas == -1) {
                printf("%d no esta\n", x);
            } else {
                printf("%d quitado (movidas: %d)\n", x, movidas);
            }
        } else {
            scanf("%d", &x);
            int pasos = 0;
            int casilla = buscar(tabla, capacidad, x, &pasos);
            if (casilla == -1) {
                printf("%d no esta (pasos: %d)\n", x, pasos);
            } else {
                printf("%d en casilla %d (pasos: %d)\n", x, casilla, pasos);
            }
        }
    }
    free(tabla);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define VACIA -1

/* Devuelve la casilla de x, o -1 si no está. pasos cuenta las casillas revisadas. */
int buscar(int *tabla, int capacidad, int x, int *pasos) {
    int i = x % capacidad;
    while (tabla[i] != VACIA) {
        (*pasos)++;
        if (tabla[i] == x) {
            return i;
        }
        i = (i + 1) % capacidad;
    }
    (*pasos)++;
    return -1;
}

/* Guarda x en la primera casilla vacía de su camino y devuelve esa casilla, o -1 si ya estaba. */
int insertar(int *tabla, int capacidad, int x) {
    int i = x % capacidad;
    while (tabla[i] != VACIA) {
        if (tabla[i] == x) {
            return -1;
        }
        i = (i + 1) % capacidad;
    }
    tabla[i] = x;
    return i;
}

/* Quita x y vuelve a insertar las claves que lo siguen hasta la primera casilla vacía.
   Devuelve cuántas cambiaron de casilla, o -1 si x no estaba. */
int quitar(int *tabla, int capacidad, int x) {
    int pasos = 0;
    int i = buscar(tabla, capacidad, x, &pasos);
    if (i == -1) {
        return -1;
    }
    tabla[i] = VACIA;
    int movidas = 0;
    int j = (i + 1) % capacidad;
    while (tabla[j] != VACIA) {
        int y = tabla[j];
        tabla[j] = VACIA;
        if (insertar(tabla, capacidad, y) != j) {
            movidas++;
        }
        j = (j + 1) % capacidad;
    }
    return movidas;
}

int main(void) {
    int capacidad, x;
    scanf("%d", &capacidad);
    int *tabla = malloc(capacidad * sizeof(int));
    for (int i = 0; i < capacidad; i++) {
        tabla[i] = VACIA;
    }

    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "MOSTRAR") == 0) {
            printf("Tabla:");
            for (int i = 0; i < capacidad; i++) {
                if (tabla[i] == VACIA) {
                    printf(" .");
                } else {
                    printf(" %d", tabla[i]);
                }
            }
            printf("\n");
        } else if (strcmp(comando, "INSERTAR") == 0) {
            scanf("%d", &x);
            int casilla = insertar(tabla, capacidad, x);
            if (casilla == -1) {
                printf("%d ya esta\n", x);
            } else {
                printf("%d en casilla %d\n", x, casilla);
            }
        } else if (strcmp(comando, "QUITAR") == 0) {
            scanf("%d", &x);
            int movidas = quitar(tabla, capacidad, x);
            if (movidas == -1) {
                printf("%d no esta\n", x);
            } else {
                printf("%d quitado (movidas: %d)\n", x, movidas);
            }
        } else {
            scanf("%d", &x);
            int pasos = 0;
            int casilla = buscar(tabla, capacidad, x, &pasos);
            if (casilla == -1) {
                printf("%d no esta (pasos: %d)\n", x, pasos);
            } else {
                printf("%d en casilla %d (pasos: %d)\n", x, casilla, pasos);
            }
        }
    }
    free(tabla);
    return 0;
}
```

<!-- explicacion -->
Sacar y volver a insertar cada clave del resto del racimo funciona porque `insertar` deja cada clave en la primera casilla vacía de su camino: si el hueco quedó en ese camino, la clave lo ocupa, y si no, vuelve a su misma casilla. El hueco puede ir avanzando, y por eso la clave siguiente puede caer en el lugar que dejó la anterior.

Se puede parar en la primera casilla vacía porque esta tabla nunca deja huecos en medio de un camino: ninguna clave de más adelante tiene el hueco en el suyo. El recorrido da la vuelta con `% capacidad`, igual que el sondeo.
