---
title: Insertar y eliminar corriendo datos
difficulty: media
minutes: 18
tags:
  - arreglos
  - realloc
summary: Inserta y elimina en cualquier posición de un arreglo dinámico, corriendo los datos que siguen.
hints:
  - Para insertar en pos, si el arreglo está lleno duplica la capacidad. Después corre los datos de las casillas pos a tamano - 1 un lugar a la derecha, empezando por el último.
  - text: Para eliminar en pos, guarda datos[pos] y corre los datos de pos + 1 en adelante un lugar a la izquierda, empezando por el primero.
    after: 2
  - text: Para insertar, las posiciones válidas van de 0 a tamano. Para eliminar, de 0 a tamano - 1.
    after: 3
tests:
  - in: |-
      INSERTAR 0 5
      INSERTAR 1 9
      INSERTAR 1 7
      MOSTRAR
      ELIMINAR 0
      INSERTAR 3 1
      ELIMINAR 2
      INSERTAR 2 4
      MOSTRAR
    out: |
      [5, 7, 9] (3/4)
      Sale 5
      Posicion invalida
      Posicion invalida
      [7, 9, 4] (3/4)
  - in: |-
      ELIMINAR 0
      INSERTAR 0 1
      INSERTAR 0 2
      INSERTAR 0 3
      INSERTAR 0 4
      INSERTAR 0 5
      MOSTRAR
      ELIMINAR 4
      ELIMINAR 0
      MOSTRAR
    out: |
      Posicion invalida
      [5, 4, 3, 2, 1] (5/8)
      Sale 1
      Sale 5
      [4, 3, 2] (3/8)
  - in: |-
      INSERTAR 0 10
      INSERTAR -1 3
      INSERTAR 1 30
      INSERTAR 1 20
      ELIMINAR 1
      ELIMINAR 1
      ELIMINAR 1
      ELIMINAR 0
      MOSTRAR
      INSERTAR 0 8
      MOSTRAR
    hidden: true
    out: |
      Posicion invalida
      Sale 20
      Sale 30
      Posicion invalida
      Sale 10
      [] (0/4)
      [8] (1/4)
---

Completa `insertar` y `eliminar` para un arreglo dinámico que parte con capacidad 2:

- `insertar(A, pos, x)` deja `x` en la posición `pos` y corre los datos que estaban desde ahí un lugar a la derecha. Si el arreglo está lleno, primero duplica la capacidad. Devuelve 0 si `pos` no es válida.
- `eliminar(A, pos, &x)` saca el dato de la posición `pos`, lo deja en `x` y corre los que siguen un lugar a la izquierda. Devuelve 0 si `pos` no es válida.

`main` lee comandos `INSERTAR pos x`, `ELIMINAR pos` y `MOSTRAR`, que escribe los datos y, entre paréntesis, el tamaño y la capacidad. Con la entrada:

```
INSERTAR 0 5
INSERTAR 1 9
INSERTAR 1 7
MOSTRAR
ELIMINAR 0
INSERTAR 3 1
ELIMINAR 2
INSERTAR 2 4
MOSTRAR
```

La salida es:

```output
[5, 7, 9] (3/4)
Sale 5
Posicion invalida
Posicion invalida
[7, 9, 4] (3/4)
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
} Arreglo;

Arreglo *crearArreglo(void) {
    Arreglo *A = malloc(sizeof(Arreglo));
    A->capacidad = 2;
    A->tamano = 0;
    A->datos = malloc(A->capacidad * sizeof(int));
    return A;
}

int insertar(Arreglo *A, int pos, int x) {
    return 0;
}

int eliminar(Arreglo *A, int pos, int *x) {
    return 0;
}

void mostrar(Arreglo *A) {
    printf("[");
    for (int i = 0; i < A->tamano; i++) {
        printf(i == 0 ? "%d" : ", %d", A->datos[i]);
    }
    printf("] (%d/%d)\n", A->tamano, A->capacidad);
}

int main(void) {
    Arreglo *A = crearArreglo();
    char comando[20];
    int pos, x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "INSERTAR") == 0) {
            scanf("%d %d", &pos, &x);
            if (!insertar(A, pos, x)) {
                printf("Posicion invalida\n");
            }
        } else if (strcmp(comando, "ELIMINAR") == 0) {
            scanf("%d", &pos);
            if (eliminar(A, pos, &x)) {
                printf("Sale %d\n", x);
            } else {
                printf("Posicion invalida\n");
            }
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(A);
        }
    }
    free(A->datos);
    free(A);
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
} Arreglo;

Arreglo *crearArreglo(void) {
    Arreglo *A = malloc(sizeof(Arreglo));
    A->capacidad = 2;
    A->tamano = 0;
    A->datos = malloc(A->capacidad * sizeof(int));
    return A;
}

int insertar(Arreglo *A, int pos, int x) {
    if (pos < 0 || pos > A->tamano) {
        return 0;
    }
    if (A->tamano == A->capacidad) {
        int *nuevo = realloc(A->datos, 2 * A->capacidad * sizeof(int));
        if (nuevo == NULL) {
            return 0;
        }
        A->datos = nuevo;
        A->capacidad *= 2;
    }
    for (int i = A->tamano; i > pos; i--) {
        A->datos[i] = A->datos[i - 1];
    }
    A->datos[pos] = x;
    A->tamano++;
    return 1;
}

int eliminar(Arreglo *A, int pos, int *x) {
    if (pos < 0 || pos >= A->tamano) {
        return 0;
    }
    *x = A->datos[pos];
    for (int i = pos; i < A->tamano - 1; i++) {
        A->datos[i] = A->datos[i + 1];
    }
    A->tamano--;
    return 1;
}

void mostrar(Arreglo *A) {
    printf("[");
    for (int i = 0; i < A->tamano; i++) {
        printf(i == 0 ? "%d" : ", %d", A->datos[i]);
    }
    printf("] (%d/%d)\n", A->tamano, A->capacidad);
}

int main(void) {
    Arreglo *A = crearArreglo();
    char comando[20];
    int pos, x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "INSERTAR") == 0) {
            scanf("%d %d", &pos, &x);
            if (!insertar(A, pos, x)) {
                printf("Posicion invalida\n");
            }
        } else if (strcmp(comando, "ELIMINAR") == 0) {
            scanf("%d", &pos);
            if (eliminar(A, pos, &x)) {
                printf("Sale %d\n", x);
            } else {
                printf("Posicion invalida\n");
            }
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(A);
        }
    }
    free(A->datos);
    free(A);
    return 0;
}
```

<!-- explicacion -->
El sentido de los ciclos es lo importante. Al insertar, se corre desde el final hacia `pos`: cada dato se copia a una casilla que ya se desocupó. Si se corriera desde `pos` hacia el final, el primer dato copiado pisaría al siguiente antes de moverlo, y todo el resto quedaría repetido. Al eliminar es al revés, y se corre desde `pos` hacia el final.

Insertar o eliminar en la posición 0 corre todos los datos; en la última, ninguno. Por eso un arreglo es bueno para trabajar al final y malo para trabajar al comienzo.

<!-- pasos -->
1. Al insertar, revisa que la posición sea válida. Justo después del último también vale.
2. Si está lleno, duplica la capacidad antes de mover nada.
3. Corre un lugar a la derecha los datos desde esa posición.
4. Escribe el dato y suma uno al tamaño.
5. Al eliminar, guarda el dato, corre los que siguen un lugar a la izquierda y resta uno.

<!-- ojo -->
Para insertar, la posición puede ser igual al tamaño. Para eliminar, no.

<!-- pregunta -->
```quiz
question: El arreglo es [5, 9, 4] y se inserta un 7 en la posición 1. ¿Cuál es el primer dato que se mueve?
options:
  - El 5
  - El 9
  - El 4
answer: 2
explain: Se parte por el último, para no pisar ninguno.
```
