---
title: Lecturas en orden
difficulty: media
minutes: 25
tags:
  - AVL
  - complejidad
summary: Convierte en AVL un ABB que se degenera porque las claves llegan ordenadas.
hints:
  - Agrega las rotaciones y balancear de la lección, y haz que insertar termine con return balancear(raiz).
  - text: No cambies cómo se generan las lecturas ni las consultas. La altura que se muestra depende de insertar las claves en ese mismo orden.
    after: 2
tests:
  - in: 10 6 1
    out: |
      Lecturas: 3 4 5 9 13 14 17 20 21 23
      Consultas: 18 21 9 14 7 13
      Altura: 3
      Encontradas: 4 de 6
  - in: 1 3 2
    out: |
      Lecturas: 2
      Consultas: 2 2 1
      Altura: 0
      Encontradas: 2 de 3
  - in: 1000 1000 5
    out: |
      Altura: 9
      Encontradas: 399 de 1000
  - in: 200000 200000 11
    hidden: true
    out: |
      Altura: 17
      Encontradas: 79722 de 200000
  - in: 131071 5 4
    hidden: true
    out: |
      Consultas: 230925 75672 89244 47437 288037
      Altura: 16
      Encontradas: 1 de 5
---

Un sensor registra lecturas, cada una con una marca de tiempo, y las marcas siempre crecen. La entrada trae `n`, `q` y una semilla: la plantilla genera las `n` marcas en orden creciente y las inserta en un árbol, y después genera `q` instantes y cuenta en cuántos hubo una lectura.

La plantilla usa un ABB común. Como las claves llegan ordenadas, el árbol queda como una lista: cada inserción recorre todo el árbol y, con 200 000 lecturas, la recursión es tan profunda que el programa se cae. Conviértelo en un AVL. Al final se muestran la altura del árbol y cuántas consultas encontraron una lectura.

Con la entrada `10 6 1`:

```output
Lecturas: 3 4 5 9 13 14 17 20 21 23
Consultas: 18 21 9 14 7 13
Altura: 3
Encontradas: 4 de 6
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

typedef struct Nodo {
    int clave;
    int altura;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

Nodo *nuevoNodo(int clave) {
    Nodo *n = malloc(sizeof(Nodo));
    n->clave = clave;
    n->altura = 0;
    n->izq = NULL;
    n->der = NULL;
    return n;
}

int altura(Nodo *n) {
    if (n == NULL) {
        return -1;
    }
    return n->altura;
}

void actualizar(Nodo *n) {
    int izq = altura(n->izq);
    int der = altura(n->der);
    n->altura = 1 + (izq > der ? izq : der);
}

Nodo *insertar(Nodo *raiz, int clave) {
    if (raiz == NULL) {
        return nuevoNodo(clave);
    }
    if (clave < raiz->clave) {
        raiz->izq = insertar(raiz->izq, clave);
    } else if (clave > raiz->clave) {
        raiz->der = insertar(raiz->der, clave);
    } else {
        return raiz;
    }
    actualizar(raiz);
    return raiz;
}

int buscar(Nodo *raiz, int clave) {
    while (raiz != NULL) {
        if (clave == raiz->clave) {
            return 1;
        }
        if (clave < raiz->clave) {
            raiz = raiz->izq;
        } else {
            raiz = raiz->der;
        }
    }
    return 0;
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
    }
}

int main(void) {
    int n, q;
    scanf("%d %d %u", &n, &q, &semilla);
    Nodo *raiz = NULL;
    int instante = 0;
    if (n <= 10) {
        printf("Lecturas:");
    }
    for (int i = 0; i < n; i++) {
        instante += 1 + siguiente() % 4;
        if (n <= 10) {
            printf(" %d", instante);
        }
        raiz = insertar(raiz, instante);
    }
    if (n <= 10) {
        printf("\n");
    }

    int encontradas = 0;
    if (q <= 10) {
        printf("Consultas:");
    }
    for (int i = 0; i < q; i++) {
        int x = 1 + siguiente() % instante;
        if (q <= 10) {
            printf(" %d", x);
        }
        if (buscar(raiz, x)) {
            encontradas++;
        }
    }
    if (q <= 10) {
        printf("\n");
    }
    printf("Altura: %d\n", altura(raiz));
    printf("Encontradas: %d de %d\n", encontradas, q);
    liberar(raiz);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

typedef struct Nodo {
    int clave;
    int altura;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

Nodo *nuevoNodo(int clave) {
    Nodo *n = malloc(sizeof(Nodo));
    n->clave = clave;
    n->altura = 0;
    n->izq = NULL;
    n->der = NULL;
    return n;
}

int altura(Nodo *n) {
    if (n == NULL) {
        return -1;
    }
    return n->altura;
}

void actualizar(Nodo *n) {
    int izq = altura(n->izq);
    int der = altura(n->der);
    n->altura = 1 + (izq > der ? izq : der);
}

int balance(Nodo *n) {
    return altura(n->izq) - altura(n->der);
}

Nodo *rotarDerecha(Nodo *y) {
    Nodo *x = y->izq;
    y->izq = x->der;
    x->der = y;
    actualizar(y);
    actualizar(x);
    return x;
}

Nodo *rotarIzquierda(Nodo *x) {
    Nodo *y = x->der;
    x->der = y->izq;
    y->izq = x;
    actualizar(x);
    actualizar(y);
    return y;
}

Nodo *balancear(Nodo *n) {
    actualizar(n);
    if (balance(n) > 1) {
        if (balance(n->izq) < 0) {
            n->izq = rotarIzquierda(n->izq);
        }
        return rotarDerecha(n);
    }
    if (balance(n) < -1) {
        if (balance(n->der) > 0) {
            n->der = rotarDerecha(n->der);
        }
        return rotarIzquierda(n);
    }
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
    } else {
        return raiz;
    }
    return balancear(raiz);
}

int buscar(Nodo *raiz, int clave) {
    while (raiz != NULL) {
        if (clave == raiz->clave) {
            return 1;
        }
        if (clave < raiz->clave) {
            raiz = raiz->izq;
        } else {
            raiz = raiz->der;
        }
    }
    return 0;
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
    }
}

int main(void) {
    int n, q;
    scanf("%d %d %u", &n, &q, &semilla);
    Nodo *raiz = NULL;
    int instante = 0;
    if (n <= 10) {
        printf("Lecturas:");
    }
    for (int i = 0; i < n; i++) {
        instante += 1 + siguiente() % 4;
        if (n <= 10) {
            printf(" %d", instante);
        }
        raiz = insertar(raiz, instante);
    }
    if (n <= 10) {
        printf("\n");
    }

    int encontradas = 0;
    if (q <= 10) {
        printf("Consultas:");
    }
    for (int i = 0; i < q; i++) {
        int x = 1 + siguiente() % instante;
        if (q <= 10) {
            printf(" %d", x);
        }
        if (buscar(raiz, x)) {
            encontradas++;
        }
    }
    if (q <= 10) {
        printf("\n");
    }
    printf("Altura: %d\n", altura(raiz));
    printf("Encontradas: %d de %d\n", encontradas, q);
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
Con claves crecientes, cada inserción en un ABB común baja por todo el árbol: insertar `n` claves cuesta O(n²), y la recursión llega a `n` niveles, más de los que aguanta la pila. El AVL, en cambio, rota a la izquierda cada vez que el lado derecho crece demasiado (casos RR) y mantiene el árbol casi lleno. Con 200 000 lecturas la altura es 17, así que cada inserción y cada consulta cuestan O(log n).

`buscar` ya era iterativa y no cambió. Lo único que cambió es la forma del árbol, y con eso el costo de todas las operaciones.

<!-- pasos -->
1. El problema es la forma del árbol: como las marcas llegan ordenadas, todas quedan a la derecha.
2. Agrega las dos rotaciones y la función que decide cuándo usarlas.
3. Al insertar, balancea cada nodo del camino a la vuelta.
4. Las consultas no cambian: se busca igual que antes.

<!-- ojo -->
Aquí no se muestran los casos. La salida trae solo la altura y cuántas consultas tuvieron éxito.

<!-- pregunta -->
```quiz
question: Llegan las claves 1 a 7, en orden, a un AVL vacío. ¿Qué altura tiene al final?
options:
  - "2"
  - "3"
  - "6"
answer: 0
explain: "Las rotaciones lo dejan lleno: tres niveles para siete claves. En un árbol común sería 6."
```
