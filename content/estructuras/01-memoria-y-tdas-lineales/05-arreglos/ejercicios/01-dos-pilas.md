---
title: Dos pilas en un arreglo
difficulty: media
minutes: 15
tags:
  - arreglos
  - pilas
summary: Guarda dos pilas en un solo arreglo, una creciendo desde cada extremo.
hints:
  - Las casillas libres son las que van de tope1 a tope2, ambas incluidas. Si tope1 > tope2, no queda ninguna y el arreglo está lleno.
  - text: La pila 1 escribe en tope1 y lo aumenta. La pila 2 escribe en tope2 y lo disminuye.
    after: 2
  - text: 'Para sacar se hace lo contrario: la pila 1 está vacía si tope1 es 0, y la pila 2 si tope2 es capacidad - 1.'
    after: 3
tests:
  - in: |-
      5
      PUSH 1 4
      PUSH 1 7
      PUSH 2 9
      PUSH 2 3
      PUSH 1 1
      PUSH 2 8
      POP 2
      PUSH 2 8
      POP 1
    out: |
      Lleno
      Sale 3
      Sale 1
      Pila 1: 4 7
      Pila 2: 9 8
  - in: |-
      1
      POP 1
      PUSH 2 5
      PUSH 1 6
      POP 2
      PUSH 1 6
    out: |
      Pila 1 vacia
      Lleno
      Sale 5
      Pila 1: 6
      Pila 2: vacia
  - in: |-
      3
      PUSH 2 1
      PUSH 2 2
      PUSH 2 3
      PUSH 1 4
      POP 2
      POP 2
      POP 2
      POP 2
      PUSH 1 5
      PUSH 1 6
      PUSH 1 7
      PUSH 2 8
      POP 1
    hidden: true
    out: |
      Lleno
      Sale 3
      Sale 2
      Sale 1
      Pila 2 vacia
      Lleno
      Sale 7
      Pila 1: 5 6
      Pila 2: vacia
---

Dos pilas pueden compartir un solo arreglo: la pila 1 crece desde la casilla 0 hacia la derecha y la pila 2 desde la última casilla hacia la izquierda. Así ninguna desperdicia espacio: el arreglo solo está lleno cuando las dos se juntan.

```text
capacidad 7:

casilla:  0    1    2    3    4    5    6
datos:   [4]  [7]  [ ]  [ ]  [ ]  [3]  [9]
               pila 1 ->          <- pila 2
tope1 = 2 (próxima libre de la pila 1)
tope2 = 4 (próxima libre de la pila 2)
```

Completa `push` y `pop`. `push` devuelve 0 si el arreglo está lleno; `pop` devuelve 0 si esa pila está vacía y, si no, deja el dato en `*x`.

`main` lee la capacidad y después comandos `PUSH p x` y `POP p`, con `p` igual a 1 o 2. Al final muestra cada pila del fondo al tope. Con la entrada:

```
5
PUSH 1 4
PUSH 1 7
PUSH 2 9
PUSH 2 3
PUSH 1 1
PUSH 2 8
POP 2
PUSH 2 8
POP 1
```

La salida es:

```output
Lleno
Sale 3
Sale 1
Pila 1: 4 7
Pila 2: 9 8
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int *datos;
    int capacidad;
    int tope1;    /* próxima casilla libre de la pila 1 */
    int tope2;    /* próxima casilla libre de la pila 2 */
} DosPilas;

DosPilas *crear(int capacidad) {
    DosPilas *D = malloc(sizeof(DosPilas));
    D->datos = malloc(capacidad * sizeof(int));
    D->capacidad = capacidad;
    D->tope1 = 0;
    D->tope2 = capacidad - 1;
    return D;
}

int push(DosPilas *D, int pila, int x) {
    return 0;
}

int pop(DosPilas *D, int pila, int *x) {
    return 0;
}

void mostrar(DosPilas *D) {
    printf("Pila 1:");
    if (D->tope1 == 0) {
        printf(" vacia");
    }
    for (int i = 0; i < D->tope1; i++) {
        printf(" %d", D->datos[i]);
    }
    printf("\nPila 2:");
    if (D->tope2 == D->capacidad - 1) {
        printf(" vacia");
    }
    for (int i = D->capacidad - 1; i > D->tope2; i--) {
        printf(" %d", D->datos[i]);
    }
    printf("\n");
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    DosPilas *D = crear(capacidad);
    char comando[10];
    int pila, x;
    while (scanf("%9s %d", comando, &pila) == 2) {
        if (strcmp(comando, "PUSH") == 0) {
            scanf("%d", &x);
            if (!push(D, pila, x)) {
                printf("Lleno\n");
            }
        } else if (pop(D, pila, &x)) {
            printf("Sale %d\n", x);
        } else {
            printf("Pila %d vacia\n", pila);
        }
    }
    mostrar(D);
    free(D->datos);
    free(D);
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
    int tope1;    /* próxima casilla libre de la pila 1 */
    int tope2;    /* próxima casilla libre de la pila 2 */
} DosPilas;

DosPilas *crear(int capacidad) {
    DosPilas *D = malloc(sizeof(DosPilas));
    D->datos = malloc(capacidad * sizeof(int));
    D->capacidad = capacidad;
    D->tope1 = 0;
    D->tope2 = capacidad - 1;
    return D;
}

int push(DosPilas *D, int pila, int x) {
    if (D->tope1 > D->tope2) {
        return 0;
    }
    if (pila == 1) {
        D->datos[D->tope1] = x;
        D->tope1++;
    } else {
        D->datos[D->tope2] = x;
        D->tope2--;
    }
    return 1;
}

int pop(DosPilas *D, int pila, int *x) {
    if (pila == 1) {
        if (D->tope1 == 0) {
            return 0;
        }
        D->tope1--;
        *x = D->datos[D->tope1];
    } else {
        if (D->tope2 == D->capacidad - 1) {
            return 0;
        }
        D->tope2++;
        *x = D->datos[D->tope2];
    }
    return 1;
}

void mostrar(DosPilas *D) {
    printf("Pila 1:");
    if (D->tope1 == 0) {
        printf(" vacia");
    }
    for (int i = 0; i < D->tope1; i++) {
        printf(" %d", D->datos[i]);
    }
    printf("\nPila 2:");
    if (D->tope2 == D->capacidad - 1) {
        printf(" vacia");
    }
    for (int i = D->capacidad - 1; i > D->tope2; i--) {
        printf(" %d", D->datos[i]);
    }
    printf("\n");
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    DosPilas *D = crear(capacidad);
    char comando[10];
    int pila, x;
    while (scanf("%9s %d", comando, &pila) == 2) {
        if (strcmp(comando, "PUSH") == 0) {
            scanf("%d", &x);
            if (!push(D, pila, x)) {
                printf("Lleno\n");
            }
        } else if (pop(D, pila, &x)) {
            printf("Sale %d\n", x);
        } else {
            printf("Pila %d vacia\n", pila);
        }
    }
    mostrar(D);
    free(D->datos);
    free(D);
    return 0;
}
```

<!-- explicacion -->
Las dos pilas avanzan una hacia la otra, y el espacio libre siempre es el tramo entre `tope1` y `tope2`. Cuando `tope1` pasa a `tope2`, ese tramo tiene cero casillas: da lo mismo cuál de las dos pilas quiera crecer, ya no hay dónde.

Con dos arreglos separados, cada pila tendría su propio límite y una podría llenarse mientras la otra tiene espacio de sobra. Compartiendo el arreglo, cualquiera de las dos puede usar todo el espacio que la otra no ocupa.

<!-- pasos -->
1. Antes de agregar, mira si queda alguna casilla libre entre las dos pilas.
2. Escribe en la casilla que marca el tope de esa pila, y mueve el tope: el de la 1 avanza, y el de la 2 retrocede.
3. Para sacar, revisa si esa pila está vacía: su tope está donde partió.
4. Si tiene datos, devuelve el tope una casilla y toma el dato que hay ahí.

<!-- ojo -->
Los topes marcan la próxima casilla libre, y no el último dato.

<!-- pregunta -->
```quiz
question: Si desde el dibujo todos los datos que llegan van a la pila 1, ¿cuántos más caben?
options:
  - "1"
  - "3"
  - "5"
answer: 1
explain: Las casillas libres son de la pila que las necesite.
```
