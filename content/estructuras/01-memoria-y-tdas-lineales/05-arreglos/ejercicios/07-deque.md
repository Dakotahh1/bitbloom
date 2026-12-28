---
title: Una fila de dos puntas
difficulty: dificil
minutes: 22
tags:
  - arreglos
  - arreglo circular
summary: Programa una cola de dos puntas sobre un arreglo circular, con inserciones y salidas en ambos extremos.
hints:
  - Al final se trabaja como en la cola circular. Para agregar adelante, el frente retrocede una casilla, con frente = (frente - 1 + capacidad) % capacidad.
  - text: Se suma capacidad antes del % porque en C el resto de un número negativo es negativo, y (0 - 1) % capacidad daría -1.
    after: 2
  - text: El último dato está en la casilla (frente + cantidad - 1) % capacidad. Sacar atrás no mueve el frente.
    after: 3
tests:
  - in: |-
      4
      ATRAS 1
      ATRAS 2
      ADELANTE 0
      MOSTRAR
      ADELANTE 9
      ATRAS 5
      SACAR_ATRAS
      SACAR_ADELANTE
      MOSTRAR
      ATRAS 7
      MOSTRAR
    out: |
      Fila: 0 1 2 | frente = 3
      Llena
      Sale 2
      Sale 9
      Fila: 0 1 | frente = 3
      Fila: 0 1 7 | frente = 3
  - in: |-
      2
      SACAR_ADELANTE
      SACAR_ATRAS
      ADELANTE 1
      ADELANTE 2
      ADELANTE 3
      MOSTRAR
      SACAR_ATRAS
      SACAR_ATRAS
      MOSTRAR
    out: |
      Vacia
      Vacia
      Llena
      Fila: 2 1 | frente = 0
      Sale 1
      Sale 2
      Fila: vacia | frente = 0
  - in: |-
      3
      ADELANTE 1
      ADELANTE 2
      ADELANTE 3
      MOSTRAR
      SACAR_ADELANTE
      ATRAS 4
      MOSTRAR
      SACAR_ATRAS
      SACAR_ATRAS
      SACAR_ATRAS
      ATRAS 5
      ADELANTE 6
      MOSTRAR
    hidden: true
    out: |
      Fila: 3 2 1 | frente = 0
      Sale 3
      Fila: 2 1 4 | frente = 1
      Sale 4
      Sale 1
      Sale 2
      Fila: 6 5 | frente = 0
---

Una **cola de dos puntas** permite agregar y sacar por los dos extremos. Implementa una sobre un arreglo circular de capacidad fija, con `frente` y `cantidad` como en la cola circular:

- `agregarAdelante` y `agregarAtras` devuelven 0 si está llena.
- `sacarAdelante` y `sacarAtras` devuelven 0 si está vacía y, si no, dejan el dato en `*x`.

`main` lee la capacidad y los comandos `ADELANTE x`, `ATRAS x`, `SACAR_ADELANTE`, `SACAR_ATRAS` y `MOSTRAR`, que escribe los datos en orden y la casilla del frente. Con la entrada:

```
4
ATRAS 1
ATRAS 2
ADELANTE 0
MOSTRAR
ADELANTE 9
ATRAS 5
SACAR_ATRAS
SACAR_ADELANTE
MOSTRAR
ATRAS 7
MOSTRAR
```

La salida es:

```output
Fila: 0 1 2 | frente = 3
Llena
Sale 2
Sale 9
Fila: 0 1 | frente = 3
Fila: 0 1 7 | frente = 3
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
} Fila;

Fila *crearFila(int capacidad) {
    Fila *F = malloc(sizeof(Fila));
    F->datos = malloc(capacidad * sizeof(int));
    F->capacidad = capacidad;
    F->frente = 0;
    F->cantidad = 0;
    return F;
}

int agregarAdelante(Fila *F, int x) {
    return 0;
}

int agregarAtras(Fila *F, int x) {
    return 0;
}

int sacarAdelante(Fila *F, int *x) {
    return 0;
}

int sacarAtras(Fila *F, int *x) {
    return 0;
}

void mostrar(Fila *F) {
    printf("Fila:");
    if (F->cantidad == 0) {
        printf(" vacia");
    }
    for (int i = 0; i < F->cantidad; i++) {
        printf(" %d", F->datos[(F->frente + i) % F->capacidad]);
    }
    printf(" | frente = %d\n", F->frente);
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    Fila *F = crearFila(capacidad);
    char comando[20];
    int x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(F);
        } else if (strcmp(comando, "ADELANTE") == 0 || strcmp(comando, "ATRAS") == 0) {
            scanf("%d", &x);
            int ok;
            if (strcmp(comando, "ADELANTE") == 0) {
                ok = agregarAdelante(F, x);
            } else {
                ok = agregarAtras(F, x);
            }
            if (!ok) {
                printf("Llena\n");
            }
        } else {
            int ok;
            if (strcmp(comando, "SACAR_ADELANTE") == 0) {
                ok = sacarAdelante(F, &x);
            } else {
                ok = sacarAtras(F, &x);
            }
            if (ok) {
                printf("Sale %d\n", x);
            } else {
                printf("Vacia\n");
            }
        }
    }
    free(F->datos);
    free(F);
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
} Fila;

Fila *crearFila(int capacidad) {
    Fila *F = malloc(sizeof(Fila));
    F->datos = malloc(capacidad * sizeof(int));
    F->capacidad = capacidad;
    F->frente = 0;
    F->cantidad = 0;
    return F;
}

int agregarAdelante(Fila *F, int x) {
    if (F->cantidad == F->capacidad) {
        return 0;
    }
    F->frente = (F->frente - 1 + F->capacidad) % F->capacidad;
    F->datos[F->frente] = x;
    F->cantidad++;
    return 1;
}

int agregarAtras(Fila *F, int x) {
    if (F->cantidad == F->capacidad) {
        return 0;
    }
    F->datos[(F->frente + F->cantidad) % F->capacidad] = x;
    F->cantidad++;
    return 1;
}

int sacarAdelante(Fila *F, int *x) {
    if (F->cantidad == 0) {
        return 0;
    }
    *x = F->datos[F->frente];
    F->frente = (F->frente + 1) % F->capacidad;
    F->cantidad--;
    return 1;
}

int sacarAtras(Fila *F, int *x) {
    if (F->cantidad == 0) {
        return 0;
    }
    *x = F->datos[(F->frente + F->cantidad - 1) % F->capacidad];
    F->cantidad--;
    return 1;
}

void mostrar(Fila *F) {
    printf("Fila:");
    if (F->cantidad == 0) {
        printf(" vacia");
    }
    for (int i = 0; i < F->cantidad; i++) {
        printf(" %d", F->datos[(F->frente + i) % F->capacidad]);
    }
    printf(" | frente = %d\n", F->frente);
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    Fila *F = crearFila(capacidad);
    char comando[20];
    int x;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(F);
        } else if (strcmp(comando, "ADELANTE") == 0 || strcmp(comando, "ATRAS") == 0) {
            scanf("%d", &x);
            int ok;
            if (strcmp(comando, "ADELANTE") == 0) {
                ok = agregarAdelante(F, x);
            } else {
                ok = agregarAtras(F, x);
            }
            if (!ok) {
                printf("Llena\n");
            }
        } else {
            int ok;
            if (strcmp(comando, "SACAR_ADELANTE") == 0) {
                ok = sacarAdelante(F, &x);
            } else {
                ok = sacarAtras(F, &x);
            }
            if (ok) {
                printf("Sale %d\n", x);
            } else {
                printf("Vacia\n");
            }
        }
    }
    free(F->datos);
    free(F);
    return 0;
}
```

<!-- explicacion -->
Las cuatro operaciones son simétricas. Atrás se trabaja en la casilla que sigue al último dato; adelante, en la que está antes del frente. Agregar adelante es la única que mueve el frente hacia atrás, y por eso es la única que necesita sumar `capacidad` antes del `%`.

Ninguna operación corre datos, así que las cuatro cuestan lo mismo sin importar cuántos haya. Esta misma estructura sirve como pila, si se usa un solo extremo, y como cola, si se agrega por uno y se saca por el otro.

<!-- pasos -->
1. Atrás es igual que en la cola circular: el dato va tantos lugares después del frente como datos hay.
2. Adelante es distinto: primero retrocede el frente una casilla, y después escribe ahí.
3. Para sacar adelante, toma el dato del frente y avanza el frente.
4. Para sacar atrás, toma el último. El frente no se mueve.
5. En los cuatro casos, revisa primero si está llena o vacía, y corrige la cantidad.

<!-- ojo -->
En C, el resto de un número negativo también es negativo. Suma la capacidad antes de calcularlo.

<!-- pregunta -->
```quiz
question: La capacidad es 6, no hay datos y el frente está en la casilla 0. ¿En qué casilla queda un dato que se agrega adelante?
options:
  - En la 0
  - En la 1
  - En la 5
answer: 2
explain: Retroceder desde la primera casilla lleva a la última.
```
