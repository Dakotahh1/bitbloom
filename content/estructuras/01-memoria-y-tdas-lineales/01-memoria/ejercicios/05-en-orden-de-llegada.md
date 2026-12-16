---
title: En orden de llegada
difficulty: media
minutes: 14
tags:
  - nodos
  - punteros dobles
summary: Agrega cada número al final de una cadena sin recorrerla, gracias a un puntero al último nodo.
hints:
  - insertarAlFinal recibe la dirección de cabeza y de cola para poder cambiarlas. Dentro, *cabeza es la cabeza actual.
  - text: Si la cadena está vacía (*cabeza == NULL), el nodo nuevo es cabeza y cola a la vez. Si no, (*cola)->sig apunta al nodo nuevo y la cola pasa a ser el nodo nuevo.
    after: 2
tests:
  - in: 4 8 15 16 23 42 0
    out: |
      4 -> 8 -> 15 -> 16 -> 23 -> 42 -> NULL
      Mayor: 42
  - in: -5 0
    out: |
      -5 -> NULL
      Mayor: -5
  - in: '0'
    hidden: true
    out: |
      NULL
  - in: 3 -1 3 -7 2 0
    hidden: true
    out: |
      3 -> -1 -> 3 -> -7 -> 2 -> NULL
      Mayor: 3
---

Lee enteros hasta que llegue un `0`, que no cuenta como dato, y agrégalos al **final** de una cadena de nodos para conservar el orden de llegada.

Para no recorrer la cadena en cada inserción, `main` guarda un puntero al último nodo, `cola`. Completa `insertarAlFinal`, que recibe las direcciones de `cabeza` y `cola` para actualizarlas, y `mayor`, que devuelve el dato más grande de una cadena no vacía.

Con la entrada `4 8 15 16 23 42 0`:

```output
4 -> 8 -> 15 -> 16 -> 23 -> 42 -> NULL
Mayor: 42
```

Si no hay datos, se muestra solo `NULL`.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;

void insertarAlFinal(Nodo **cabeza, Nodo **cola, int dato) {
}

int mayor(Nodo *cabeza) {
    return 0;
}

void mostrar(Nodo *cabeza) {
    for (Nodo *p = cabeza; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\n");
}

int main(void) {
    Nodo *cabeza = NULL, *cola = NULL;
    int x;
    scanf("%d", &x);
    while (x != 0) {
        insertarAlFinal(&cabeza, &cola, x);
        scanf("%d", &x);
    }
    mostrar(cabeza);
    if (cabeza != NULL) {
        printf("Mayor: %d\n", mayor(cabeza));
    }
    while (cabeza != NULL) {
        Nodo *siguiente = cabeza->sig;
        free(cabeza);
        cabeza = siguiente;
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;

void insertarAlFinal(Nodo **cabeza, Nodo **cola, int dato) {
    Nodo *n = malloc(sizeof(Nodo));
    if (n == NULL) {
        return;
    }
    n->dato = dato;
    n->sig = NULL;
    if (*cabeza == NULL) {
        *cabeza = n;
    } else {
        (*cola)->sig = n;
    }
    *cola = n;
}

int mayor(Nodo *cabeza) {
    int m = cabeza->dato;
    for (Nodo *p = cabeza->sig; p != NULL; p = p->sig) {
        if (p->dato > m) {
            m = p->dato;
        }
    }
    return m;
}

void mostrar(Nodo *cabeza) {
    for (Nodo *p = cabeza; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\n");
}

int main(void) {
    Nodo *cabeza = NULL, *cola = NULL;
    int x;
    scanf("%d", &x);
    while (x != 0) {
        insertarAlFinal(&cabeza, &cola, x);
        scanf("%d", &x);
    }
    mostrar(cabeza);
    if (cabeza != NULL) {
        printf("Mayor: %d\n", mayor(cabeza));
    }
    while (cabeza != NULL) {
        Nodo *siguiente = cabeza->sig;
        free(cabeza);
        cabeza = siguiente;
    }
    return 0;
}
```

<!-- explicacion -->
Una función que debe cambiar un puntero de `main` recibe su dirección: un `Nodo **`. Dentro, `*cabeza` es el puntero de `main` y asignarle algo lo cambia allá.

Sin `cola`, cada inserción tendría que caminar hasta el último nodo, y con miles de datos eso se nota. Con `cola` cada inserción hace el mismo trabajo, tenga la cadena 2 nodos o 100 000. `mayor` empieza con el primer dato en vez de con 0 para funcionar también cuando todos son negativos.
