---
title: Antes y después
difficulty: media
minutes: 20
tags:
  - árboles
  - sucesor
summary: Encuentra el antecesor y el sucesor de una clave bajando una sola vez por el árbol.
hints:
  - El sucesor es la menor clave mayor que x. Al bajar, cada nodo con clave mayor que x es un candidato, y después se sigue a su izquierda.
  - text: El antecesor es lo mismo con los lados cambiados. Cada nodo con clave menor que x es un candidato, y después se sigue a su derecha.
    after: 2
  - text: x puede estar o no en el árbol. Si está, ni él mismo es su antecesor ni su sucesor, así que compara con > y < estrictos.
    after: 3
tests:
  - in: |-
      8
      41 20 65 11 29 50 91 32
      5
      29 45 5 91 41
    out: |
      29: antes 20, despues 32
      45: antes 41, despues 50
      5: antes -, despues 11
      91: antes 65, despues -
      41: antes 32, despues 50
  - in: |-
      1
      10
      3
      10 3 12
    out: |
      10: antes -, despues -
      3: antes -, despues 10
      12: antes 10, despues -
  - in: |-
      10
      50 25 75 12 37 62 87 6 18 31
      4
      30 76 6 100
    hidden: true
    out: |
      30: antes 25, despues 31
      76: antes 75, despues 87
      6: antes -, despues 12
      100: antes 87, despues -
---

`main` lee `n` claves distintas y las inserta en un árbol binario de búsqueda. Después lee `q` consultas. Para cada `x`, muestra su **antecesor**, la mayor clave menor que `x`, y su **sucesor**, la menor clave mayor que `x`, o un guion si no existe. `x` no tiene que estar en el árbol.

Con la entrada:

```
8
41 20 65 11 29 50 91 32
5
29 45 5 91 41
```

La salida es:

```output
29: antes 20, despues 32
45: antes 41, despues 50
5: antes -, despues 11
91: antes 65, despues -
41: antes 32, despues 50
```

Cada consulta debe costar O(h): baja desde la raíz sin recorrer el árbol completo.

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

Nodo *antecesor(Nodo *raiz, int x) {
    return NULL;
}

Nodo *sucesor(Nodo *raiz, int x) {
    return NULL;
}

void mostrar(Nodo *n) {
    if (n == NULL) {
        printf("-");
    } else {
        printf("%d", n->clave);
    }
}

int main(void) {
    int n, q;
    scanf("%d", &n);
    Nodo *raiz = NULL;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        raiz = insertar(raiz, x);
    }
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int x;
        scanf("%d", &x);
        printf("%d: antes ", x);
        mostrar(antecesor(raiz, x));
        printf(", despues ");
        mostrar(sucesor(raiz, x));
        printf("\n");
    }
    liberar(raiz);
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

Nodo *antecesor(Nodo *raiz, int x) {
    Nodo *mejor = NULL;
    while (raiz != NULL) {
        if (raiz->clave < x) {
            mejor = raiz;
            raiz = raiz->der;
        } else {
            raiz = raiz->izq;
        }
    }
    return mejor;
}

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

void mostrar(Nodo *n) {
    if (n == NULL) {
        printf("-");
    } else {
        printf("%d", n->clave);
    }
}

int main(void) {
    int n, q;
    scanf("%d", &n);
    Nodo *raiz = NULL;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        raiz = insertar(raiz, x);
    }
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        int x;
        scanf("%d", &x);
        printf("%d: antes ", x);
        mostrar(antecesor(raiz, x));
        printf(", despues ");
        mostrar(sucesor(raiz, x));
        printf("\n");
    }
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
Las dos funciones bajan una sola vez desde la raíz y anotan el último candidato que sirvió. Para el sucesor, un nodo mayor que `x` es candidato, pero a su izquierda puede haber uno más ajustado; para el antecesor es al revés.

Cuando `x` está en el árbol, el nodo con su clave no es candidato de ninguna de las dos, por las comparaciones estrictas. Desde él, la búsqueda sigue hacia el lado que corresponde, y ahí está la respuesta si existe.

<!-- pasos -->
1. Para el sucesor, baja desde la raíz llevando un candidato, que parte sin valor.
2. Si el nodo es mayor que x, pasa a ser el candidato, y sigues a su izquierda por si hay uno más cercano.
3. Si no es mayor, sigues por la derecha.
4. Cuando te quedas sin nodo, el último candidato es la respuesta.
5. El antecesor es lo mismo, con los dos lados cambiados.

<!-- ojo -->
Si x está en el árbol, no es su propio vecino: tiene que ser estrictamente mayor o menor.
