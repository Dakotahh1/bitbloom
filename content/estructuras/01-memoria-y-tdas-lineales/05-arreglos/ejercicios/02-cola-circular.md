---
title: Cola circular
difficulty: media
minutes: 15
tags:
  - arreglos
  - colas
summary: Programa encolar y desencolar en un arreglo circular, sin mover los datos.
hints:
  - Encolar escribe en la casilla (frente + cantidad) % capacidad, siempre que cantidad sea menor que la capacidad.
  - text: Desencolar lee la casilla frente, la avanza con frente = (frente + 1) % capacidad y resta 1 a cantidad.
    after: 2
tests:
  - in: |-
      5
      ENCOLAR 1
      ENCOLAR 2
      ENCOLAR 3
      ENCOLAR 4
      ENCOLAR 5
      ENCOLAR 6
      DESENCOLAR
      DESENCOLAR
      DESENCOLAR
      ENCOLAR 6
      ENCOLAR 7
      MOSTRAR
      DESENCOLAR
      DESENCOLAR
      MOSTRAR
    out: |
      Llena
      Sale 1
      Sale 2
      Sale 3
      Cola: 4 5 6 7 | frente = 3
      Sale 4
      Sale 5
      Cola: 6 7 | frente = 0
  - in: |-
      1
      DESENCOLAR
      ENCOLAR 9
      ENCOLAR 8
      MOSTRAR
      DESENCOLAR
      MOSTRAR
    out: |
      Vacia
      Llena
      Cola: 9 | frente = 0
      Sale 9
      Cola: vacia | frente = 0
  - in: |-
      3
      ENCOLAR 1
      ENCOLAR 2
      DESENCOLAR
      ENCOLAR 3
      ENCOLAR 4
      DESENCOLAR
      ENCOLAR 5
      MOSTRAR
      DESENCOLAR
      DESENCOLAR
      ENCOLAR 6
      ENCOLAR 7
      MOSTRAR
      DESENCOLAR
      DESENCOLAR
      DESENCOLAR
      DESENCOLAR
      MOSTRAR
    hidden: true
    out: |
      Sale 1
      Sale 2
      Cola: 3 4 5 | frente = 2
      Sale 3
      Sale 4
      Cola: 5 6 7 | frente = 1
      Sale 5
      Sale 6
      Sale 7
      Vacia
      Cola: vacia | frente = 1
---

Completa `encolar` y `desencolar` para una cola guardada en un arreglo circular, como en la lección: `frente` es la casilla del primer dato y `cantidad` cuántos hay. `encolar` devuelve 0 si la cola está llena; `desencolar` devuelve 0 si está vacía y, si no, deja el dato en `*x`.

`main` lee la capacidad y después comandos `ENCOLAR x`, `DESENCOLAR` y `MOSTRAR`. `MOSTRAR` escribe la cola en orden y la casilla donde está el frente, así que los datos no se pueden correr: el frente tiene que avanzar por el arreglo.

Con la entrada:

```
5
ENCOLAR 1
ENCOLAR 2
ENCOLAR 3
ENCOLAR 4
ENCOLAR 5
ENCOLAR 6
DESENCOLAR
DESENCOLAR
DESENCOLAR
ENCOLAR 6
ENCOLAR 7
MOSTRAR
DESENCOLAR
DESENCOLAR
MOSTRAR
```

La salida es:

```output
Llena
Sale 1
Sale 2
Sale 3
Cola: 4 5 6 7 | frente = 3
Sale 4
Sale 5
Cola: 6 7 | frente = 0
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int *datos;
    int capacidad;
    int frente;
    int cantidad;
} Cola;

Cola *crearCola(int capacidad) {
    Cola *C = malloc(sizeof(Cola));
    C->datos = malloc(capacidad * sizeof(int));
    C->capacidad = capacidad;
    C->frente = 0;
    C->cantidad = 0;
    return C;
}

int encolar(Cola *C, int x) {
    return 0;
}

int desencolar(Cola *C, int *x) {
    return 0;
}

void mostrar(Cola *C) {
    printf("Cola:");
    if (C->cantidad == 0) {
        printf(" vacia");
    }
    for (int i = 0; i < C->cantidad; i++) {
        printf(" %d", C->datos[(C->frente + i) % C->capacidad]);
    }
    printf(" | frente = %d\n", C->frente);
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    Cola *C = crearCola(capacidad);
    char comando[20];
    int x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "ENCOLAR") == 0) {
            scanf("%d", &x);
            if (!encolar(C, x)) {
                printf("Llena\n");
            }
        } else if (strcmp(comando, "DESENCOLAR") == 0) {
            if (desencolar(C, &x)) {
                printf("Sale %d\n", x);
            } else {
                printf("Vacia\n");
            }
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(C);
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
    int capacidad;
    int frente;
    int cantidad;
} Cola;

Cola *crearCola(int capacidad) {
    Cola *C = malloc(sizeof(Cola));
    C->datos = malloc(capacidad * sizeof(int));
    C->capacidad = capacidad;
    C->frente = 0;
    C->cantidad = 0;
    return C;
}

int encolar(Cola *C, int x) {
    if (C->cantidad == C->capacidad) {
        return 0;
    }
    C->datos[(C->frente + C->cantidad) % C->capacidad] = x;
    C->cantidad++;
    return 1;
}

int desencolar(Cola *C, int *x) {
    if (C->cantidad == 0) {
        return 0;
    }
    *x = C->datos[C->frente];
    C->frente = (C->frente + 1) % C->capacidad;
    C->cantidad--;
    return 1;
}

void mostrar(Cola *C) {
    printf("Cola:");
    if (C->cantidad == 0) {
        printf(" vacia");
    }
    for (int i = 0; i < C->cantidad; i++) {
        printf(" %d", C->datos[(C->frente + i) % C->capacidad]);
    }
    printf(" | frente = %d\n", C->frente);
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    Cola *C = crearCola(capacidad);
    char comando[20];
    int x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "ENCOLAR") == 0) {
            scanf("%d", &x);
            if (!encolar(C, x)) {
                printf("Llena\n");
            }
        } else if (strcmp(comando, "DESENCOLAR") == 0) {
            if (desencolar(C, &x)) {
                printf("Sale %d\n", x);
            } else {
                printf("Vacia\n");
            }
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(C);
        }
    }
    free(C->datos);
    free(C);
    return 0;
}
```

<!-- explicacion -->
Guardar `cantidad` en vez de un índice para el final evita una ambigüedad clásica. Con solo `frente` y `final`, una cola llena y una vacía pueden tener los dos índices en la misma casilla, y no se sabe cuál de las dos es. Con `cantidad`, llena es `cantidad == capacidad` y vacía es `cantidad == 0`.

El `%` es lo que hace circular al arreglo: cuando un índice llega a `capacidad`, vuelve a 0. Ninguna operación mueve los datos, así que encolar y desencolar cuestan lo mismo con 3 datos que con un millón.

<!-- pasos -->
1. Para encolar, revisa si está llena: la cantidad llegó a la capacidad.
2. La casilla del dato nuevo está tantos lugares después del frente como datos hay. Si se pasa del final, da la vuelta.
3. Escribe el dato y suma uno a la cantidad.
4. Para desencolar, revisa si está vacía. Si no, toma el dato del frente, avanza el frente y resta uno.

<!-- ojo -->
Al avanzar, el frente también puede pasarse del final.

<!-- pregunta -->
```quiz
question: La capacidad es 5, el frente está en la casilla 4 y hay 2 datos. ¿En qué casillas están?
options:
  - "4 y 5"
  - "4 y 0"
  - "3 y 4"
answer: 1
explain: Después de la casilla 4 viene la 0.
```
