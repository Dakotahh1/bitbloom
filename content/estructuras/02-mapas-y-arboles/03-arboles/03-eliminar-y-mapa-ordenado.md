---
title: Eliminar y el mapa ordenado
minutes: 16
---

## Eliminar un nodo

Eliminar es la operación más delicada de un ABB, porque el árbol tiene que seguir cumpliendo su regla. Hay tres casos, según cuántos hijos tiene el nodo:

| Caso           | Qué se hace                                                                                     |
| -------------- | ----------------------------------------------------------------------------------------------- |
| **Hoja**       | Se saca y su padre queda apuntando a `NULL`.                                                    |
| **Un hijo**    | El hijo ocupa su lugar: todo su subárbol sube un nivel.                                         |
| **Dos hijos**  | Se copia en el nodo la clave de su **sucesor**, la menor de su subárbol derecho, y se elimina el sucesor de ese subárbol. |

El tercer caso funciona porque el sucesor es mayor que todo lo de la izquierda y menor que todo lo demás de la derecha, así que puede ocupar el lugar del nodo sin romper la regla. Y como es el menor de su subárbol, no tiene hijo izquierdo: eliminarlo cae en uno de los dos primeros casos.

```text
eliminar 50 (dos hijos):

          50                       60
        /    \                   /    \
      40      70       ->      40      70
             /  \                        \
           60    80                       80

el sucesor de 50 es 60: su clave sube y el nodo 60 se elimina abajo
```

Igual que `insertar`, la función devuelve la nueva raíz del subárbol, porque la raíz puede cambiar:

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

/* Saca la clave y devuelve la nueva raíz del subárbol. */
Nodo *eliminar(Nodo *raiz, int clave) {
    if (raiz == NULL) {
        return NULL;
    }
    if (clave < raiz->clave) {
        raiz->izq = eliminar(raiz->izq, clave);
    } else if (clave > raiz->clave) {
        raiz->der = eliminar(raiz->der, clave);
    } else if (raiz->izq == NULL || raiz->der == NULL) {
        /* Hoja o un solo hijo: el hijo (o NULL) toma su lugar. */
        Nodo *hijo = raiz->izq != NULL ? raiz->izq : raiz->der;
        free(raiz);
        return hijo;
    } else {
        /* Dos hijos: se copia la clave del sucesor y se elimina el sucesor. */
        Nodo *s = raiz->der;
        while (s->izq != NULL) {
            s = s->izq;
        }
        raiz->clave = s->clave;
        raiz->der = eliminar(raiz->der, s->clave);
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
    printf("Inicio:");
    preorden(raiz);
    printf("\n");

    int borrar[] = {20, 30, 50};
    for (int i = 0; i < 3; i++) {
        raiz = eliminar(raiz, borrar[i]);
        printf("Sin %d:", borrar[i]);
        preorden(raiz);
        printf("\n");
    }
    liberar(raiz);
    return 0;
}
```

```output
Inicio: 50 30 20 40 70 60 80
Sin 20: 50 30 40 70 60 80
Sin 30: 50 40 70 60 80
Sin 50: 60 40 70 80
```

Se muestra el preorden porque, a diferencia del recorrido en orden, deja ver la forma del árbol. 20 es una hoja; 30 tiene un solo hijo después de eso, el 40, que sube; y 50 tiene dos hijos, así que su sucesor, 60, toma su lugar.

```pip
idea: Antes de eliminar, cuenta los hijos del nodo. Si tiene a lo más uno, ese hijo sube. Si tiene dos, su lugar lo toma el sucesor.
question: En el árbol del comienzo, si eliminas primero el 70, ¿qué clave toma su lugar?
options:
  - "60"
  - "80"
  - "50"
answer: 1
explain: Tiene dos hijos, y la menor clave de su lado derecho es 80.
```

```quiz
question: Al eliminar un nodo con dos hijos, ¿por qué su sucesor nunca tiene hijo izquierdo?
options:
  - Porque los sucesores siempre son hojas.
  - Porque es la menor clave de su subárbol: si tuviera hijo izquierdo, ese hijo sería menor.
  - Porque el sucesor siempre es la raíz del subárbol derecho.
  - Sí puede tenerlo, y por eso este caso es el más difícil.
answer: 1
explain: El sucesor se encuentra bajando a la izquierda hasta que no se puede más. Por eso no tiene hijo izquierdo, y eliminarlo cae en el caso de la hoja o en el de un solo hijo.
```

## El mapa ordenado de la biblioteca

`map.h` trae, además de la tabla hash, un mapa hecho con un árbol de búsqueda que se mantiene balanceado, como los del próximo tema. Se crea con una función que dice si una clave es menor que otra:

| Claves              | Se crea con                        |
| ------------------- | ---------------------------------- |
| Cadenas (`char *`)  | `sorted_map_create(lower_string)`  |
| Enteros (`int *`)   | `sorted_map_create(lower_int)`     |

Se usa con las mismas funciones de siempre, con dos diferencias:

- `map_first` y `map_next` recorren las claves **de menor a mayor**.
- `map_upper_bound(M, clave)` devuelve el primer par con clave mayor o igual a `clave`, y después `map_next` sigue desde ahí. Con eso se piden rangos.

```c run
#include <stdio.h>
#include <string.h>
#include "map.h"

int main(void) {
    char *frutas[] = {"mango", "cereza", "kiwi", "durazno", "almendra", "frambuesa", "banana", "coco"};
    Map *M = sorted_map_create(lower_string);
    for (int i = 0; i < 8; i++) {
        map_insert(M, frutas[i], NULL);
    }

    printf("Todas:");
    for (MapPair *par = map_first(M); par != NULL; par = map_next(M)) {
        printf(" %s", (char *) par->key);
    }
    printf("\n");

    printf("De c a f:");
    for (MapPair *par = map_upper_bound(M, "c"); par != NULL && strcmp(par->key, "f") < 0; par = map_next(M)) {
        printf(" %s", (char *) par->key);
    }
    printf("\n");

    map_destroy(M);
    return 0;
}
```

```output
Todas: almendra banana cereza coco durazno frambuesa kiwi mango
De c a f: cereza coco durazno
```

El rango parte en la primera palabra mayor o igual a `"c"` y avanza mientras la palabra sea menor que `"f"`. Cuesta O(log n) llegar al inicio y un paso más por cada clave del rango.

```pip
idea: "La clave que le das a map_upper_bound no tiene que estar en el mapa: te deja en la primera que no es menor que ella."
question: En el mapa de las frutas, ¿qué clave encuentra si le das «d»?
options:
  - coco
  - durazno
  - Ninguna
answer: 1
explain: Es la primera palabra que no va antes de la «d».
```

## ¿Hash u ordenado?

|                                    | `map_create` (tabla hash) | `sorted_map_create` (árbol) |
| ---------------------------------- | ------------------------- | --------------------------- |
| Insertar, buscar, eliminar         | O(1) en promedio          | O(log n)                    |
| Recorrido                          | Sin orden útil            | De menor a mayor            |
| Rangos con `map_upper_bound`       | No                        | Sí                          |
| Necesita                           | Hash e igualdad           | Comparación "menor que"     |

Si solo necesitas encontrar claves, la tabla hash es más rápida. Si necesitas orden, rangos o el siguiente de una clave, usa el mapa ordenado.

```quiz
question: Necesitas mostrar todas las reservas entre las 14:00 y las 16:00 de un día con miles de reservas. ¿Qué mapa conviene?
options:
  - El de map_create, porque busca en O(1).
  - El de sorted_map_create, porque map_upper_bound llega al inicio del rango y map_next sigue en orden.
  - Cualquiera, porque los dos recorren en orden.
  - Ninguno; hay que usar una lista.
answer: 1
explain: La tabla hash no guarda ningún orden, así que tendría que revisar todas las reservas. El mapa ordenado llega a la primera reserva del rango en O(log n) y avanza solo por las que sirven.
```
