---
title: ¿Es un AVL?
difficulty: media
minutes: 20
tags:
  - árboles
  - AVL
  - recursión
summary: Revisa en una sola pasada si un árbol binario de búsqueda cumple la regla del AVL.
hints:
  - Una función recursiva puede devolver la altura del subárbol y, a la vez, contar los nodos desbalanceados en una variable que recibe por referencia.
  - text: Calcula primero la altura de cada lado con las llamadas recursivas, y con esas dos alturas revisa el balance del nodo y calcula su propia altura.
    after: 2
tests:
  - in: |-
      3
      3
      20 10 30
      4
      10 20 30 40
      7
      41 20 65 11 29 32 30
    out: |
      Es AVL
      No es AVL (desbalanceados: 2)
      No es AVL (desbalanceados: 3)
  - in: |-
      2
      0
      1
      5
    out: |
      Es AVL
      Es AVL
  - in: |-
      2
      8
      41 20 65 11 29 50 91 32
      6
      50 30 70 20 40 10
    hidden: true
    out: |
      Es AVL
      No es AVL (desbalanceados: 1)
---

La entrada trae varios casos: primero la cantidad de casos, y en cada uno `n` y `n` claves distintas que se insertan en un árbol binario de búsqueda común. Para cada árbol, muestra si cumple la regla del AVL o cuántos nodos la rompen.

Recorre cada árbol **una sola vez**: la función que revisa puede calcular la altura de cada subárbol mientras cuenta.

Con la entrada:

```
3
3
20 10 30
4
10 20 30 40
7
41 20 65 11 29 32 30
```

La salida es:

```output
Es AVL
No es AVL (desbalanceados: 2)
No es AVL (desbalanceados: 3)
```

En el segundo árbol, que es una cadena hacia la derecha, 10 tiene balance -3 y 20 tiene balance -2. 30 tiene balance -1, que sí está permitido.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int clave;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

Nodo *nuevoNodo(int clave) {
    Nodo *n = malloc(sizeof(Nodo));
    n->clave = clave;
    n->izq = NULL;
    n->der = NULL;
    return n;
}

Nodo *insertar(Nodo *raiz, int clave) {
    if (raiz == NULL) {
        return nuevoNodo(clave);
    }
    if (clave < raiz->clave) {
        raiz->izq = insertar(raiz->izq, clave);
    } else if (clave > raiz->clave) {
        raiz->der = insertar(raiz->der, clave);
    }
    return raiz;
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
    }
}

int main(void) {
    int casos;
    scanf("%d", &casos);
    for (int c = 0; c < casos; c++) {
        int n;
        scanf("%d", &n);
        Nodo *raiz = NULL;
        for (int i = 0; i < n; i++) {
            int x;
            scanf("%d", &x);
            raiz = insertar(raiz, x);
        }

        liberar(raiz);
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int clave;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

Nodo *nuevoNodo(int clave) {
    Nodo *n = malloc(sizeof(Nodo));
    n->clave = clave;
    n->izq = NULL;
    n->der = NULL;
    return n;
}

Nodo *insertar(Nodo *raiz, int clave) {
    if (raiz == NULL) {
        return nuevoNodo(clave);
    }
    if (clave < raiz->clave) {
        raiz->izq = insertar(raiz->izq, clave);
    } else if (clave > raiz->clave) {
        raiz->der = insertar(raiz->der, clave);
    }
    return raiz;
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
    }
}

/* Devuelve la altura del subárbol y suma a *malos sus nodos desbalanceados. */
int revisar(Nodo *raiz, int *malos) {
    if (raiz == NULL) {
        return -1;
    }
    int izq = revisar(raiz->izq, malos);
    int der = revisar(raiz->der, malos);
    if (izq - der > 1 || der - izq > 1) {
        (*malos)++;
    }
    if (izq > der) {
        return 1 + izq;
    }
    return 1 + der;
}

int main(void) {
    int casos;
    scanf("%d", &casos);
    for (int c = 0; c < casos; c++) {
        int n;
        scanf("%d", &n);
        Nodo *raiz = NULL;
        for (int i = 0; i < n; i++) {
            int x;
            scanf("%d", &x);
            raiz = insertar(raiz, x);
        }

        int malos = 0;
        revisar(raiz, &malos);
        if (malos == 0) {
            printf("Es AVL\n");
        } else {
            printf("No es AVL (desbalanceados: %d)\n", malos);
        }
        liberar(raiz);
    }
    return 0;
}
```

<!-- explicacion -->
La función hace dos trabajos en el mismo recorrido en postorden: devuelve la altura, que el padre necesita, y cuenta los desbalanceados en una variable compartida. Como cada nodo calcula su altura con las de sus hijos, que ya vienen calculadas, cada nodo se visita una sola vez y el total es O(n).

Calcular la altura por separado en cada nodo, como en el ejercicio anterior, daría el mismo resultado en O(n²) en el peor caso. Un árbol vacío y uno de un solo nodo cumplen la regla.

<!-- pasos -->
1. Escribe una función que devuelva la altura de un subárbol y, de paso, cuente sus nodos desbalanceados.
2. Si está vacío, su altura es -1 y no hay nada que contar.
3. Pide la altura de los dos lados. Si difieren en más de uno, cuenta este nodo.
4. Devuelve uno más que la altura del lado más alto.
5. Si al final la cuenta es cero, el árbol es un AVL.

<!-- ojo -->
La cuenta tiene que partir en cero para cada árbol.

<!-- pregunta -->
```quiz
question: Se insertan 50, 30, 70, 20 y 10, en ese orden. ¿Cuántos nodos rompen la regla?
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: El 30 y el 50 tienen balance 2. El 20 tiene balance 1, y eso sí se permite.
```
