---
title: Posiciones con tamaños
difficulty: dificil
minutes: 35
tags:
  - AVL
  - árboles
  - estadísticas de orden
summary: Guarda en cada nodo el tamaño de su subárbol para encontrar la k-ésima clave y contar las menores en O(log n).
hints:
  - El tamaño de un nodo es 1 + tamano(n->izq) + tamano(n->der). Calcúlalo en actualizar, y las rotaciones lo mantendrán al día solas.
  - text: En kesimo, sea izq el tamaño del subárbol izquierdo. Si k es a lo más izq, la clave está a la izquierda. Si k es izq + 1, es la del nodo. Si no, está a la derecha, en la posición k - izq - 1 de ese subárbol.
    after: 2
  - text: En menores, cuando x es mayor que la clave del nodo, el nodo y todo su subárbol izquierdo son menores que x. Suma tamano(n->izq) + 1 y sigue a la derecha. Si x es igual, suma solo el subárbol izquierdo y termina.
    after: 3
tests:
  - in: |-
      INSERTAR 50
      INSERTAR 20
      INSERTAR 80
      INSERTAR 10
      INSERTAR 30
      INSERTAR 60
      INSERTAR 90
      INSERTAR 25
      INSERTAR 35
      INSERTAR 40
      POSICION 1
      POSICION 5
      POSICION 10
      POSICION 11
      MENORES 35
      MENORES 55
      MENORES 5
      MENORES 100
    out: |
      Posicion 1: 10 (visitados: 4)
      Posicion 5: 35 (visitados: 3)
      Posicion 10: 90 (visitados: 3)
      Posicion 11: no existe
      Menores que 35: 4 (visitados: 3)
      Menores que 55: 7 (visitados: 3)
      Menores que 5: 0 (visitados: 4)
      Menores que 100: 10 (visitados: 3)
  - in: |-
      INSERTAR 5
      INSERTAR 10
      INSERTAR 15
      INSERTAR 20
      INSERTAR 25
      INSERTAR 30
      INSERTAR 35
      INSERTAR 40
      INSERTAR 45
      INSERTAR 50
      INSERTAR 55
      INSERTAR 60
      INSERTAR 65
      INSERTAR 70
      INSERTAR 75
      INSERTAR 80
      INSERTAR 85
      INSERTAR 90
      INSERTAR 95
      INSERTAR 100
      POSICION 20
      POSICION 1
      POSICION 10
      MENORES 52
      MENORES 100
      MENORES 101
    out: |
      Posicion 20: 100 (visitados: 5)
      Posicion 1: 5 (visitados: 4)
      Posicion 10: 50 (visitados: 4)
      Menores que 52: 10 (visitados: 5)
      Menores que 100: 19 (visitados: 5)
      Menores que 101: 20 (visitados: 5)
  - in: |-
      MENORES 5
      POSICION 1
      INSERTAR 7
      POSICION 1
      MENORES 7
      MENORES 8
    hidden: true
    out: |
      Menores que 5: 0 (visitados: 0)
      Posicion 1: no existe
      Posicion 1: 7 (visitados: 1)
      Menores que 7: 0 (visitados: 1)
      Menores que 8: 1 (visitados: 1)
  - in: |-
      INSERTAR 116
      INSERTAR 144
      INSERTAR 200
      INSERTAR 120
      INSERTAR 116
      INSERTAR 131
      INSERTAR 151
      INSERTAR 49
      INSERTAR 48
      INSERTAR 132
      INSERTAR 122
      INSERTAR 162
      INSERTAR 158
      INSERTAR 48
      INSERTAR 25
      INSERTAR 115
      INSERTAR 78
      INSERTAR 37
      INSERTAR 24
      INSERTAR 138
      INSERTAR 178
      INSERTAR 163
      INSERTAR 11
      INSERTAR 153
      INSERTAR 102
      INSERTAR 116
      INSERTAR 168
      INSERTAR 190
      INSERTAR 158
      INSERTAR 167
      POSICION 6
      POSICION 20
      POSICION 1
      POSICION 27
      POSICION 17
      POSICION 3
      POSICION 0
      POSICION 31
      MENORES 15
      MENORES 9
      MENORES 48
      MENORES 61
      MENORES 153
      MENORES 7
      INSERTAR 61
      INSERTAR 152
      INSERTAR 140
      INSERTAR 34
      INSERTAR 95
      INSERTAR 155
      INSERTAR 122
      INSERTAR 161
      INSERTAR 149
      INSERTAR 17
      POSICION 1
      MENORES 1
      POSICION 15
      MENORES 150
    hidden: true
    out: |
      Posicion 6: 49 (visitados: 2)
      Posicion 20: 162 (visitados: 3)
      Posicion 1: 11 (visitados: 5)
      Posicion 27: no existe
      Posicion 17: 151 (visitados: 5)
      Posicion 3: 25 (visitados: 5)
      Posicion 0: no existe
      Posicion 31: no existe
      Menores que 15: 1 (visitados: 5)
      Menores que 9: 0 (visitados: 5)
      Menores que 48: 4 (visitados: 4)
      Menores que 61: 6 (visitados: 4)
      Menores que 153: 17 (visitados: 4)
      Menores que 7: 0 (visitados: 5)
      Posicion 1: 11 (visitados: 5)
      Menores que 1: 0 (visitados: 5)
      Posicion 15: 120 (visitados: 1)
      Menores que 150: 22 (visitados: 6)
---

Si cada nodo de un AVL guarda el **tamaño** de su subárbol, o sea cuántos nodos tiene contándose a sí mismo, se puede saber qué clave está en cualquier posición bajando por un solo camino. Cada línea de la entrada es un comando:

- `INSERTAR x`: inserta `x`. Si ya está, no hace nada.
- `POSICION k`: muestra la clave en la posición `k`, donde la posición 1 es la de la clave menor. Si no hay tantas claves, o `k` es menor que 1, muestra `no existe`.
- `MENORES x`: muestra cuántas claves son menores que `x`, que puede no estar en el árbol.

La plantilla ya tiene la inserción del AVL y el campo `tamano`. Completa `tamano`, que devuelve 0 para el árbol vacío, agrega a `actualizar` el cálculo del tamaño, y escribe `kesimo` y `menores`. Las dos bajan desde la raíz sin recorrer subárboles completos y cuentan en `*visitados` los nodos por los que pasan. `menores` termina al encontrar `x` o al llegar a un subárbol vacío.

Con la entrada:

```
INSERTAR 50
INSERTAR 20
INSERTAR 80
INSERTAR 10
INSERTAR 30
INSERTAR 60
INSERTAR 90
INSERTAR 25
INSERTAR 35
INSERTAR 40
POSICION 1
POSICION 5
POSICION 10
POSICION 11
MENORES 35
MENORES 55
MENORES 5
MENORES 100
```

El árbol queda así, con el tamaño de cada subárbol entre corchetes. La inserción de 40 provocó un caso RR en 20:

```text
                  50 [10]
               /           \
          30 [6]            80 [3]
         /      \          /      \
     20 [3]    35 [2]   60 [1]   90 [1]
     /    \        \
 10 [1]  25 [1]   40 [1]
```

La salida es:

```output
Posicion 1: 10 (visitados: 4)
Posicion 5: 35 (visitados: 3)
Posicion 10: 90 (visitados: 3)
Posicion 11: no existe
Menores que 35: 4 (visitados: 3)
Menores que 55: 7 (visitados: 3)
Menores que 5: 0 (visitados: 4)
Menores que 100: 10 (visitados: 3)
```

Para la posición 5: a la izquierda de 50 hay 6 claves, así que se baja a 30. A la izquierda de 30 hay 3, y 30 es la cuarta, así que se busca la posición 1 del subárbol derecho, que es 35.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Nodo {
    int clave;
    int altura;
    int tamano;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

Nodo *nuevoNodo(int clave) {
    Nodo *n = malloc(sizeof(Nodo));
    n->clave = clave;
    n->altura = 0;
    n->tamano = 1;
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

int tamano(Nodo *n) {
    return 0;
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

/* Devuelve la clave en la posición k (1 es la menor). Supone 1 <= k <= tamano(raiz). */
int kesimo(Nodo *raiz, int k, int *visitados) {
    return 0;
}

int menores(Nodo *raiz, int x, int *visitados) {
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
    Nodo *raiz = NULL;
    char comando[20];
    int x;
    while (scanf("%19s %d", comando, &x) == 2) {
        if (strcmp(comando, "INSERTAR") == 0) {
            raiz = insertar(raiz, x);
        } else if (strcmp(comando, "POSICION") == 0) {
            if (x < 1 || x > tamano(raiz)) {
                printf("Posicion %d: no existe\n", x);
            } else {
                int visitados = 0;
                int clave = kesimo(raiz, x, &visitados);
                printf("Posicion %d: %d (visitados: %d)\n", x, clave, visitados);
            }
        } else {
            int visitados = 0;
            int cuenta = menores(raiz, x, &visitados);
            printf("Menores que %d: %d (visitados: %d)\n", x, cuenta, visitados);
        }
    }
    liberar(raiz);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Nodo {
    int clave;
    int altura;
    int tamano;
    struct Nodo *izq;
    struct Nodo *der;
} Nodo;

Nodo *nuevoNodo(int clave) {
    Nodo *n = malloc(sizeof(Nodo));
    n->clave = clave;
    n->altura = 0;
    n->tamano = 1;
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

int tamano(Nodo *n) {
    if (n == NULL) {
        return 0;
    }
    return n->tamano;
}

void actualizar(Nodo *n) {
    int izq = altura(n->izq);
    int der = altura(n->der);
    n->altura = 1 + (izq > der ? izq : der);
    n->tamano = 1 + tamano(n->izq) + tamano(n->der);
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

/* Devuelve la clave en la posición k (1 es la menor). Supone 1 <= k <= tamano(raiz). */
int kesimo(Nodo *raiz, int k, int *visitados) {
    Nodo *actual = raiz;
    while (actual != NULL) {
        (*visitados)++;
        int izq = tamano(actual->izq);
        if (k <= izq) {
            actual = actual->izq;
        } else if (k == izq + 1) {
            return actual->clave;
        } else {
            k -= izq + 1;
            actual = actual->der;
        }
    }
    return -1;
}

int menores(Nodo *raiz, int x, int *visitados) {
    int cuenta = 0;
    Nodo *actual = raiz;
    while (actual != NULL) {
        (*visitados)++;
        if (x < actual->clave) {
            actual = actual->izq;
        } else if (x > actual->clave) {
            cuenta += tamano(actual->izq) + 1;
            actual = actual->der;
        } else {
            cuenta += tamano(actual->izq);
            break;
        }
    }
    return cuenta;
}

void liberar(Nodo *raiz) {
    if (raiz != NULL) {
        liberar(raiz->izq);
        liberar(raiz->der);
        free(raiz);
    }
}

int main(void) {
    Nodo *raiz = NULL;
    char comando[20];
    int x;
    while (scanf("%19s %d", comando, &x) == 2) {
        if (strcmp(comando, "INSERTAR") == 0) {
            raiz = insertar(raiz, x);
        } else if (strcmp(comando, "POSICION") == 0) {
            if (x < 1 || x > tamano(raiz)) {
                printf("Posicion %d: no existe\n", x);
            } else {
                int visitados = 0;
                int clave = kesimo(raiz, x, &visitados);
                printf("Posicion %d: %d (visitados: %d)\n", x, clave, visitados);
            }
        } else {
            int visitados = 0;
            int cuenta = menores(raiz, x, &visitados);
            printf("Menores que %d: %d (visitados: %d)\n", x, cuenta, visitados);
        }
    }
    liberar(raiz);
    return 0;
}
```

<!-- explicacion -->
El tamaño se mantiene igual que la altura: se calcula con los de los hijos en `actualizar`, y como la inserción y las rotaciones ya llaman a `actualizar` en cada nodo que cambia, nunca queda desactualizado. Agregar un campo a un árbol balanceado es una técnica muy usada: mientras el campo se pueda calcular a partir de los hijos, las rotaciones lo mantienen gratis.

Con el tamaño del subárbol izquierdo, cada nodo sabe cuántas claves son menores que él dentro de su subárbol, y eso basta para decidir hacia qué lado bajar. Las dos operaciones recorren un solo camino, así que cuestan O(log n) en un AVL. Recorrer el árbol en orden hasta la posición k costaría O(k).

<!-- pasos -->
1. El tamaño de un nodo es uno más que el de sus dos lados. Se actualiza junto con la altura.
2. Para la posición k, mira cuántas claves hay a la izquierda. Si k cabe ahí, baja a ese lado.
3. Si k es justo la siguiente, es este nodo. Si es mayor, baja a la derecha y descuenta las que ya pasaste.
4. Para contar las menores que x, baja buscándolo. Cada vez que vas a la derecha, suma las que dejas atrás.
5. Si lo encuentras, suma las de su lado izquierdo y termina.

<!-- ojo -->
Un lado vacío tiene tamaño 0. Pregúntalo con la función, para no leer un nodo que no existe.

<!-- pregunta -->
```quiz
question: La raíz tiene 4 claves a su izquierda y se pide la posición 8. ¿Qué se busca en el lado derecho?
options:
  - La posición 8
  - La posición 4
  - La posición 3
answer: 2
explain: "Ya quedaron atrás 5 claves: las cuatro de la izquierda y la raíz."
```
