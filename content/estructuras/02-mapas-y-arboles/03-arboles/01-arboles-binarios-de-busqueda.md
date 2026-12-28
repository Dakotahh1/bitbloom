---
title: Árboles binarios de búsqueda
minutes: 15
---

Una tabla hash busca rápido, pero no sabe nada del orden: no puede dar las claves de menor a mayor ni las que están entre dos valores. Un **árbol binario de búsqueda** (ABB) sí, y busca casi tan rápido.

## Vocabulario

Un **árbol binario** está hecho de nodos, y cada nodo tiene a lo más dos hijos, uno izquierdo y uno derecho.

```text
          50          <- raíz
        /    \
      30      70
     /  \    /  \
   20   40  60   80   <- hojas: nodos sin hijos
```

| Palabra    | Qué es                                                                       |
| ---------- | ---------------------------------------------------------------------------- |
| Raíz       | El nodo de arriba, el único que no tiene padre.                              |
| Hoja       | Un nodo sin hijos.                                                           |
| Subárbol   | Un nodo con todos sus descendientes. El hijo izquierdo de 50 es la raíz de su subárbol izquierdo. |
| Altura     | La cantidad de pasos del camino más largo desde la raíz hasta una hoja. Este árbol tiene altura 2. |

## La regla del ABB

En un árbol binario de búsqueda, para cada nodo:

- todas las claves de su subárbol izquierdo son **menores** que la suya, y
- todas las de su subárbol derecho son **mayores**.

Por eso, para buscar una clave basta comparar y bajar por un solo lado: a la izquierda si es menor, a la derecha si es mayor. Para buscar 40 en el árbol de arriba: 40 es menor que 50, se baja a la izquierda; es mayor que 30, se baja a la derecha; y ahí está.

```pip
idea: En cada nodo descartas de una vez todo el otro lado. Por eso una búsqueda nunca tiene que volver hacia arriba.
question: En el árbol del dibujo, ¿qué nodos miras para encontrar el 60?
options:
  - "50, 30, 40 y 60"
  - "50, 70 y 60"
  - Los siete
answer: 1
explain: "60 es mayor que 50, así que bajas a la derecha. Y es menor que 70, así que bajas a la izquierda."
```

## En C

Cada nodo es un struct con su clave y dos punteros. Un árbol vacío es un puntero `NULL`:

```c run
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

/* Agrega la clave y devuelve la raíz del árbol. */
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

Nodo *buscar(Nodo *raiz, int clave) {
    while (raiz != NULL && raiz->clave != clave) {
        if (clave < raiz->clave) {
            raiz = raiz->izq;
        } else {
            raiz = raiz->der;
        }
    }
    return raiz;
}

void enOrden(Nodo *raiz) {
    if (raiz != NULL) {
        enOrden(raiz->izq);
        printf(" %d", raiz->clave);
        enOrden(raiz->der);
    }
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
    }
}

int main(void) {
    int claves[] = {50, 30, 70, 20, 40, 60, 80};
    Nodo *raiz = NULL;
    for (int i = 0; i < 7; i++) {
        raiz = insertar(raiz, claves[i]);
    }

    printf("En orden:");
    enOrden(raiz);
    printf("\n");

    int buscadas[] = {40, 45};
    for (int i = 0; i < 2; i++) {
        if (buscar(raiz, buscadas[i]) != NULL) {
            printf("%d esta\n", buscadas[i]);
        } else {
            printf("%d no esta\n", buscadas[i]);
        }
    }
    liberar(raiz);
    return 0;
}
```

```output
En orden: 20 30 40 50 60 70 80
40 esta
45 no esta
```

Tres ideas de este código:

- **`insertar` devuelve la raíz.** Cuando el árbol está vacío, la clave nueva pasa a ser la raíz, y quien llama tiene que enterarse. Por eso se usa así: `raiz = insertar(raiz, clave)`. Dentro de la función pasa lo mismo con cada subárbol.
- **Las claves repetidas no se insertan.** Si la clave es igual a la del nodo, no se baja por ningún lado.
- **El recorrido en orden muestra las claves ordenadas.** Primero todo lo de la izquierda, que es menor, después el nodo y después todo lo de la derecha, que es mayor.

`liberar` tiene que liberar los hijos antes que el nodo, porque después de `free(raiz)` ya no se puede leer `raiz->izq`.

```quiz
question: En un ABB, ¿dónde está la clave más chica?
options:
  - En la raíz.
  - En alguna hoja cualquiera.
  - Bajando siempre a la izquierda desde la raíz, en el último nodo del camino.
  - Bajando siempre a la derecha desde la raíz.
answer: 2
explain: Todo lo que está a la izquierda de un nodo es menor que él, así que mientras haya un hijo izquierdo existe algo más chico. El último nodo del camino hacia la izquierda no tiene nada menor.
```

## Cuánto cuesta

Buscar e insertar bajan un nivel por paso, así que cuestan O(h), donde h es la altura. Cuánto vale h depende de la forma del árbol:

- Si el árbol está **balanceado**, como el de arriba, cada nivel tiene el doble de nodos que el anterior y la altura es más o menos log₂ n. Con un millón de claves son unos 20 niveles.
- Si las claves llegan **ordenadas**, cada una queda a la derecha de la anterior y el árbol se vuelve una lista: la altura es n - 1.

```text
10
  \
   20
     \
      30
        \
         40
```

En el próximo tema verás árboles que se reacomodan solos para no degenerar así.

```pip
idea: "Las mismas claves pueden dar árboles muy distintos: la forma depende del orden en que llegan."
```

```quiz
question: Insertas las claves 1, 2, 3 y así hasta 1000, en ese orden, en un ABB vacío. ¿Qué altura tiene el árbol?
options:
  - Alrededor de 10, porque log₂ 1000 es casi 10.
  - 500
  - 999
  - 1000
answer: 2
explain: Cada clave es mayor que todas las anteriores, así que siempre queda como hijo derecho de la última. El árbol es un camino de 1000 nodos, con 999 pasos de la raíz a la hoja.
```
