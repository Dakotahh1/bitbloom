---
title: Una cola con dos pilas
difficulty: media
minutes: 20
tags:
  - stack.h
  - colas
summary: Implementa el TDA Cola usando solo dos pilas por dentro.
tests:
  - in: |-
      ENCOLAR 1
      ENCOLAR 2
      ENCOLAR 3
      DESENCOLAR
      ENCOLAR 4
      FRENTE
      DESENCOLAR
      DESENCOLAR
      TAMANO
      DESENCOLAR
      DESENCOLAR
      FRENTE
    out: |
      Sale 1
      Frente: 2
      Sale 2
      Sale 3
      Tamano: 1
      Sale 4
      Vacia
      Vacia
  - in: |-
      FRENTE
      TAMANO
      ENCOLAR 5
      FRENTE
      TAMANO
    out: |
      Vacia
      Tamano: 0
      Frente: 5
      Tamano: 1
  - in: |-
      ENCOLAR 1
      ENCOLAR 2
      DESENCOLAR
      ENCOLAR 3
      ENCOLAR 4
      DESENCOLAR
      ENCOLAR 5
      DESENCOLAR
      DESENCOLAR
      ENCOLAR 6
      FRENTE
      TAMANO
      DESENCOLAR
      DESENCOLAR
      DESENCOLAR
    hidden: true
    out: |
      Sale 1
      Sale 2
      Sale 3
      Sale 4
      Frente: 5
      Tamano: 2
      Sale 5
      Sale 6
      Vacia
---

Una cola se puede construir con dos pilas, `entrada` y `salida`, sin ninguna otra estructura. Completa sus cuatro operaciones usando solo las funciones de `stack.h`:

- `encolar(C, x)` agrega `x` al final.
- `desencolar(C)` saca el primero y lo devuelve, o devuelve `NULL` si la cola está vacía.
- `frente(C)` devuelve el primero sin sacarlo, o `NULL`.
- `tamano(C)` devuelve cuántos datos hay.

`main` lee comandos `ENCOLAR x`, `DESENCOLAR`, `FRENTE` y `TAMANO`. Con la entrada:

```
ENCOLAR 1
ENCOLAR 2
ENCOLAR 3
DESENCOLAR
ENCOLAR 4
FRENTE
DESENCOLAR
DESENCOLAR
TAMANO
DESENCOLAR
DESENCOLAR
FRENTE
```

La salida es:

```output
Sale 1
Frente: 2
Sale 2
Sale 3
Tamano: 1
Sale 4
Vacia
Vacia
```

Cada dato debería pasar de una pila a la otra a lo más una vez.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "stack.h"

typedef struct {
    Stack *entrada;
    Stack *salida;
} Cola;

Cola *crearCola(void) {
    Cola *C = malloc(sizeof(Cola));
    C->entrada = stack_create();
    C->salida = stack_create();
    return C;
}

void encolar(Cola *C, int *x) {
}

int *desencolar(Cola *C) {
    return NULL;
}

int *frente(Cola *C) {
    return NULL;
}

int tamano(Cola *C) {
    return 0;
}

int main(void) {
    Cola *C = crearCola();
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "ENCOLAR") == 0) {
            int *x = malloc(sizeof(int));
            scanf("%d", x);
            encolar(C, x);
        } else if (strcmp(comando, "DESENCOLAR") == 0) {
            int *x = desencolar(C);
            if (x == NULL) {
                printf("Vacia\n");
            } else {
                printf("Sale %d\n", *x);
                free(x);
            }
        } else if (strcmp(comando, "FRENTE") == 0) {
            int *x = frente(C);
            if (x == NULL) {
                printf("Vacia\n");
            } else {
                printf("Frente: %d\n", *x);
            }
        } else if (strcmp(comando, "TAMANO") == 0) {
            printf("Tamano: %d\n", tamano(C));
        }
    }
    int *x;
    while ((x = desencolar(C)) != NULL) {
        free(x);
    }
    stack_destroy(C->entrada);
    stack_destroy(C->salida);
    free(C);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "stack.h"

typedef struct {
    Stack *entrada;
    Stack *salida;
} Cola;

Cola *crearCola(void) {
    Cola *C = malloc(sizeof(Cola));
    C->entrada = stack_create();
    C->salida = stack_create();
    return C;
}

/* Si salida está vacía, le pasa todo lo de entrada, que queda al revés. */
void prepararSalida(Cola *C) {
    if (stack_size(C->salida) == 0) {
        while (stack_size(C->entrada) > 0) {
            stack_push(C->salida, stack_pop(C->entrada));
        }
    }
}

void encolar(Cola *C, int *x) {
    stack_push(C->entrada, x);
}

int *desencolar(Cola *C) {
    prepararSalida(C);
    return stack_pop(C->salida);
}

int *frente(Cola *C) {
    prepararSalida(C);
    return stack_top(C->salida);
}

int tamano(Cola *C) {
    return stack_size(C->entrada) + stack_size(C->salida);
}

int main(void) {
    Cola *C = crearCola();
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "ENCOLAR") == 0) {
            int *x = malloc(sizeof(int));
            scanf("%d", x);
            encolar(C, x);
        } else if (strcmp(comando, "DESENCOLAR") == 0) {
            int *x = desencolar(C);
            if (x == NULL) {
                printf("Vacia\n");
            } else {
                printf("Sale %d\n", *x);
                free(x);
            }
        } else if (strcmp(comando, "FRENTE") == 0) {
            int *x = frente(C);
            if (x == NULL) {
                printf("Vacia\n");
            } else {
                printf("Frente: %d\n", *x);
            }
        } else if (strcmp(comando, "TAMANO") == 0) {
            printf("Tamano: %d\n", tamano(C));
        }
    }
    int *x;
    while ((x = desencolar(C)) != NULL) {
        free(x);
    }
    stack_destroy(C->entrada);
    stack_destroy(C->salida);
    free(C);
    return 0;
}
```

<!-- explicacion -->
`entrada` recibe lo que llega y `salida` entrega en orden de llegada. Cuando `salida` se vacía, se le pasa todo lo de `entrada`: al pasar de una pila a otra, el orden se invierte, y lo que llegó primero queda en el tope.

El detalle clave es pasar solo cuando `salida` está vacía. Si se pasara en cada operación, los datos irían y volverían, y cada operación costaría O(n). Así, cada dato entra a `entrada`, pasa una vez a `salida` y sale: aunque un `desencolar` a veces mueva muchos datos, el costo amortizado de cada operación es O(1).
