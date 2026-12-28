---
title: Borrar con marca
difficulty: media
minutes: 25
tags:
  - hash
  - sondeo lineal
summary: Agrega el borrado con marca a una tabla de enteros, reutilizando las marcas al insertar.
hints:
  - buscar avanza mientras la casilla no esté VACIA. Las casillas BORRADA no detienen la búsqueda, y nunca son iguales a una clave porque las claves no son negativas.
  - text: Para insertar, primero busca la clave. Si no está, recorre de nuevo el camino desde su casilla y quédate en la primera que sea VACIA o BORRADA.
    after: 2
  - text: eliminar es buscar y, si la encuentras, dejar BORRADA en esa casilla.
    after: 3
tests:
  - in: |-
      7
      INSERTAR 3
      INSERTAR 10
      INSERTAR 17
      ELIMINAR 10
      BUSCAR 17
      INSERTAR 24
      INSERTAR 17
      MOSTRAR
      BUSCAR 10
    out: |
      3 en casilla 3
      10 en casilla 4
      17 en casilla 5
      10 eliminado
      17 en casilla 5 (pasos: 3)
      24 en casilla 4
      17 ya esta
      Tabla: . . . 3 24 17 .
      10 no esta (pasos: 4)
  - in: |-
      5
      ELIMINAR 1
      INSERTAR 4
      INSERTAR 9
      ELIMINAR 4
      ELIMINAR 4
      BUSCAR 9
      INSERTAR 9
      MOSTRAR
    out: |
      1 no esta
      4 en casilla 4
      9 en casilla 0
      4 eliminado
      4 no esta
      9 en casilla 0 (pasos: 2)
      9 ya esta
      Tabla: 9 . . . X
  - in: |-
      7
      INSERTAR 1
      INSERTAR 8
      INSERTAR 15
      ELIMINAR 1
      ELIMINAR 8
      INSERTAR 15
      INSERTAR 22
      BUSCAR 15
      MOSTRAR
      ELIMINAR 15
      BUSCAR 22
      MOSTRAR
    hidden: true
    out: |
      1 en casilla 1
      8 en casilla 2
      15 en casilla 3
      1 eliminado
      8 eliminado
      15 ya esta
      22 en casilla 1
      15 en casilla 3 (pasos: 3)
      Tabla: . 22 X 15 . . .
      15 eliminado
      22 en casilla 1 (pasos: 1)
      Tabla: . 22 X X . . .
---

Una tabla guarda un conjunto de enteros no negativos con sondeo lineal, y la casilla de `x` es `x % capacidad`. Cada casilla vale `VACIA`, `BORRADA` o una clave. Completa:

- `buscar(tabla, capacidad, x, &pasos)`: la casilla de `x` o -1, saltando las marcas. `pasos` cuenta las casillas revisadas.
- `insertar(tabla, capacidad, x)`: si `x` no está, lo guarda en la primera casilla vacía o marcada de su camino y devuelve esa casilla. Si ya estaba, devuelve -1.
- `eliminar(tabla, capacidad, x)`: marca la casilla de `x` y devuelve 1, o devuelve 0 si no estaba.

La capacidad viene en la primera línea, y la tabla siempre tiene al menos una casilla vacía. Con la entrada:

```
7
INSERTAR 3
INSERTAR 10
INSERTAR 17
ELIMINAR 10
BUSCAR 17
INSERTAR 24
INSERTAR 17
MOSTRAR
BUSCAR 10
```

La salida es:

```output
3 en casilla 3
10 en casilla 4
17 en casilla 5
10 eliminado
17 en casilla 5 (pasos: 3)
24 en casilla 4
17 ya esta
Tabla: . . . 3 24 17 .
10 no esta (pasos: 4)
```

`24` cae en la 3 y reutiliza la marca que dejó `10` en la 4. Antes, eso sí, revisa que no esté más adelante.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define VACIA -1
#define BORRADA -2

int buscar(int *tabla, int capacidad, int x, int *pasos) {
    *pasos = 0;
    return -1;
}

int insertar(int *tabla, int capacidad, int x) {
    return -1;
}

int eliminar(int *tabla, int capacidad, int x) {
    return 0;
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    int *tabla = malloc(capacidad * sizeof(int));
    for (int i = 0; i < capacidad; i++) {
        tabla[i] = VACIA;
    }

    char comando[20];
    int x, pasos;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "INSERTAR") == 0) {
            scanf("%d", &x);
            int i = insertar(tabla, capacidad, x);
            if (i >= 0) {
                printf("%d en casilla %d\n", x, i);
            } else {
                printf("%d ya esta\n", x);
            }
        } else if (strcmp(comando, "ELIMINAR") == 0) {
            scanf("%d", &x);
            if (eliminar(tabla, capacidad, x)) {
                printf("%d eliminado\n", x);
            } else {
                printf("%d no esta\n", x);
            }
        } else if (strcmp(comando, "BUSCAR") == 0) {
            scanf("%d", &x);
            int i = buscar(tabla, capacidad, x, &pasos);
            if (i >= 0) {
                printf("%d en casilla %d (pasos: %d)\n", x, i, pasos);
            } else {
                printf("%d no esta (pasos: %d)\n", x, pasos);
            }
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            printf("Tabla:");
            for (int i = 0; i < capacidad; i++) {
                if (tabla[i] == VACIA) {
                    printf(" .");
                } else if (tabla[i] == BORRADA) {
                    printf(" X");
                } else {
                    printf(" %d", tabla[i]);
                }
            }
            printf("\n");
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
#define BORRADA -2

int buscar(int *tabla, int capacidad, int x, int *pasos) {
    int i = x % capacidad;
    *pasos = 1;
    while (tabla[i] != VACIA) {
        if (tabla[i] == x) {
            return i;
        }
        i = (i + 1) % capacidad;
        (*pasos)++;
    }
    return -1;
}

int insertar(int *tabla, int capacidad, int x) {
    int pasos;
    if (buscar(tabla, capacidad, x, &pasos) >= 0) {
        return -1;
    }
    int i = x % capacidad;
    while (tabla[i] != VACIA && tabla[i] != BORRADA) {
        i = (i + 1) % capacidad;
    }
    tabla[i] = x;
    return i;
}

int eliminar(int *tabla, int capacidad, int x) {
    int pasos;
    int i = buscar(tabla, capacidad, x, &pasos);
    if (i < 0) {
        return 0;
    }
    tabla[i] = BORRADA;
    return 1;
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    int *tabla = malloc(capacidad * sizeof(int));
    for (int i = 0; i < capacidad; i++) {
        tabla[i] = VACIA;
    }

    char comando[20];
    int x, pasos;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "INSERTAR") == 0) {
            scanf("%d", &x);
            int i = insertar(tabla, capacidad, x);
            if (i >= 0) {
                printf("%d en casilla %d\n", x, i);
            } else {
                printf("%d ya esta\n", x);
            }
        } else if (strcmp(comando, "ELIMINAR") == 0) {
            scanf("%d", &x);
            if (eliminar(tabla, capacidad, x)) {
                printf("%d eliminado\n", x);
            } else {
                printf("%d no esta\n", x);
            }
        } else if (strcmp(comando, "BUSCAR") == 0) {
            scanf("%d", &x);
            int i = buscar(tabla, capacidad, x, &pasos);
            if (i >= 0) {
                printf("%d en casilla %d (pasos: %d)\n", x, i, pasos);
            } else {
                printf("%d no esta (pasos: %d)\n", x, pasos);
            }
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            printf("Tabla:");
            for (int i = 0; i < capacidad; i++) {
                if (tabla[i] == VACIA) {
                    printf(" .");
                } else if (tabla[i] == BORRADA) {
                    printf(" X");
                } else {
                    printf(" %d", tabla[i]);
                }
            }
            printf("\n");
        }
    }
    free(tabla);
    return 0;
}
```

<!-- explicacion -->
Las marcas cambian el significado de una casilla para cada operación. Para buscar, una marca es como una casilla ocupada: el camino sigue. Para insertar, es como una vacía: se puede usar. Por eso insertar primero confirma que la clave no esté, ya que podría estar después de la marca, y solo entonces vuelve a recorrer el camino para usar el primer lugar disponible.

Si `insertar` se quedara en la primera marca sin buscar antes, una clave podría terminar dos veces en la tabla, y un `ELIMINAR` posterior sacaría solo una de las copias.

<!-- pasos -->
1. Para buscar, avanza desde su casilla hasta encontrar la clave o llegar a una vacía. Las marcas se saltan.
2. Para insertar, busca primero. Si ya está, termina.
3. Si no está, parte de nuevo desde su casilla y usa la primera que esté vacía o marcada.
4. Para eliminar, busca la clave y deja una marca en su casilla.

<!-- ojo -->
Al insertar, no uses la primera marca que veas sin antes revisar el resto del camino.

<!-- pregunta -->
```quiz
question: La capacidad es 5. Se inserta el 4, después el 9, y se elimina el 4. ¿Qué pasa al buscar el 9?
options:
  - No lo encuentra
  - Lo encuentra en la casilla 4
  - Lo encuentra en la casilla 0
answer: 2
explain: Cuando entró, la 4 estaba ocupada, así que pasó a la 0. La marca de la 4 no detiene la búsqueda.
```
