---
title: Recorridos y sucesor
minutes: 15
---

## Tres recorridos en profundidad

Un recorrido visita todos los nodos. Los tres recorridos clásicos hacen lo mismo con cada subárbol y se diferencian solo en cuándo muestran el nodo:

| Recorrido     | Orden                          | Para qué sirve                                                  |
| ------------- | ------------------------------ | --------------------------------------------------------------- |
| **Preorden**  | nodo, izquierda, derecha       | Copiar un árbol: insertar las claves en este orden da el mismo árbol. |
| **En orden**  | izquierda, nodo, derecha       | Obtener las claves ordenadas.                                   |
| **Postorden** | izquierda, derecha, nodo       | Liberar un árbol: los hijos se procesan antes que el padre.     |

## Por niveles

El recorrido **por niveles** muestra la raíz, después sus hijos, después los nietos y así. Usa una cola: se saca un nodo, se muestra y se encolan sus hijos, que esperarán su turno detrás de los nodos de su nivel.

```text
          50
        /    \
      30      70
     /  \    /  \
   20   40  60   80
        /
      35
```

```c run
#include <stdio.h>
#include <stdlib.h>
#include "queue.h"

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

void preorden(Nodo *raiz) {
    if (raiz != NULL) {
        printf(" %d", raiz->clave);
        preorden(raiz->izq);
        preorden(raiz->der);
    }
}

void postorden(Nodo *raiz) {
    if (raiz != NULL) {
        postorden(raiz->izq);
        postorden(raiz->der);
        printf(" %d", raiz->clave);
    }
}

void porNiveles(Nodo *raiz) {
    Queue *Q = queue_create();
    if (raiz != NULL) {
        queue_insert(Q, raiz);
    }
    while (queue_size(Q) > 0) {
        Nodo *n = queue_remove(Q);
        printf(" %d", n->clave);
        if (n->izq != NULL) {
            queue_insert(Q, n->izq);
        }
        if (n->der != NULL) {
            queue_insert(Q, n->der);
        }
    }
    queue_destroy(Q);
}

int altura(Nodo *raiz) {
    if (raiz == NULL) {
        return -1;
    }
    int izq = altura(raiz->izq);
    int der = altura(raiz->der);
    return 1 + (izq > der ? izq : der);
}

int hojas(Nodo *raiz) {
    if (raiz == NULL) {
        return 0;
    }
    if (raiz->izq == NULL && raiz->der == NULL) {
        return 1;
    }
    return hojas(raiz->izq) + hojas(raiz->der);
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
    }
}

int main(void) {
    int claves[] = {50, 30, 70, 20, 40, 60, 80, 35};
    Nodo *raiz = NULL;
    for (int i = 0; i < 8; i++) {
        raiz = insertar(raiz, claves[i]);
    }

    printf("Preorden:");
    preorden(raiz);
    printf("\nPostorden:");
    postorden(raiz);
    printf("\nPor niveles:");
    porNiveles(raiz);
    printf("\nAltura: %d, hojas: %d\n", altura(raiz), hojas(raiz));
    liberar(raiz);
    return 0;
}
```

```output
Preorden: 50 30 20 40 35 70 60 80
Postorden: 20 35 40 30 60 80 70 50
Por niveles: 50 30 70 20 40 60 80 35
Altura: 3, hojas: 4
```

## Medir con recursión

`altura` y `hojas` siguen el mismo molde: el árbol vacío es el caso base, y la respuesta de un nodo se arma con las respuestas de sus dos subárboles.

- La altura de un árbol vacío es -1, así que la de un nodo solo es `1 + (-1) = 0`, y cada nivel suma uno.
- Una hoja cuenta 1. Cualquier otro nodo cuenta lo que cuenten sus subárboles.

Con el mismo molde se cuentan los nodos, se suman las claves o se busca la mayor. Cada uno visita cada nodo una vez: O(n).

```pip
idea: "Para escribir una función sobre un árbol, responde dos preguntas: qué devuelve si está vacío y cómo se junta lo que dicen los dos lados."
question: Quieres sumar todas las claves. ¿Qué devuelve la función si el árbol está vacío?
options:
  - "-1"
  - "0"
  - "1"
answer: 1
explain: Un árbol sin claves no aporta nada a la suma.
```

```quiz
question: ¿Qué recorrido sirve para liberar un árbol sin leer memoria ya liberada?
options:
  - Preorden
  - En orden
  - Postorden
  - Cualquiera de los tres.
answer: 2
explain: En postorden, un nodo se procesa después de sus dos subárboles. Si se liberara antes, como en preorden, ya no se podría leer raiz->izq ni raiz->der.
```

## El sucesor

El **sucesor** de `x` es la menor clave del árbol que es mayor que `x`. Sirve, por ejemplo, para saber cuál es el próximo horario disponible después de una hora dada. No hace falta recorrer todo el árbol: basta bajar desde la raíz, como en una búsqueda.

- Si la clave del nodo es mayor que `x`, el nodo es un candidato. Puede haber uno mejor, más chico pero todavía mayor que `x`, a su izquierda.
- Si no, el sucesor está a la derecha.

El último candidato que se anotó es la respuesta:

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

/* La menor clave mayor que x, o NULL si no hay. */
Nodo *sucesor(Nodo *raiz, int x) {
    Nodo *mejor = NULL;
    while (raiz != NULL) {
        if (raiz->clave > x) {
            mejor = raiz;
            raiz = raiz->izq;
        } else {
            raiz = raiz->der;
        }
    }
    return mejor;
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
    }
}

int main(void) {
    int claves[] = {50, 30, 70, 20, 40, 60, 80, 35};
    Nodo *raiz = NULL;
    for (int i = 0; i < 8; i++) {
        raiz = insertar(raiz, claves[i]);
    }
    int consultas[] = {35, 45, 80};
    for (int i = 0; i < 3; i++) {
        Nodo *s = sucesor(raiz, consultas[i]);
        if (s != NULL) {
            printf("Despues de %d viene %d\n", consultas[i], s->clave);
        } else {
            printf("Despues de %d no viene nada\n", consultas[i]);
        }
    }
    liberar(raiz);
    return 0;
}
```

```output
Despues de 35 viene 40
Despues de 45 viene 50
Despues de 80 no viene nada
```

Para 45: 50 es mayor, se anota y se baja a la izquierda; 30 y 40 son menores, se baja a la derecha hasta llegar a `NULL`. El último anotado es 50. `x` no necesita estar en el árbol, y el costo es O(h), igual que una búsqueda. El **antecesor**, la mayor clave menor que `x`, es el mismo algoritmo con los lados cambiados.

```pip
idea: Anotar un candidato y seguir buscando uno mejor sirve en muchos problemas. La respuesta es el último que anotaste.
```

```quiz
question: Al buscar el sucesor de x, el nodo actual tiene una clave mayor que x. ¿Qué se hace?
options:
  - Se devuelve ese nodo, porque es mayor que x.
  - Se anota como candidato y se baja a la izquierda.
  - Se baja a la derecha.
  - Se recorre todo su subárbol en orden.
answer: 1
explain: El nodo sirve como respuesta, pero a su izquierda puede haber claves más chicas que también son mayores que x. Por eso se anota y se sigue buscando a la izquierda.
```
