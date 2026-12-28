---
title: Nodos al revés
difficulty: facil
minutes: 10
tags:
  - nodos
  - malloc
summary: Arma una cadena de nodos insertando cada número al comienzo y muéstrala.
hints:
  - insertarAlInicio crea un nodo, lo hace apuntar a la cabeza actual y devuelve el nodo nuevo, que es la nueva cabeza.
  - text: Para liberar, guarda p->sig en una variable antes de hacer free(p).
    after: 2
tests:
  - in: 9 2 7 0
    out: |
      7 -> 2 -> 9 -> NULL
      Nodos: 3
  - in: '0'
    out: |
      NULL
      Nodos: 0
  - in: 4 4 1 8 5 3 0
    hidden: true
    out: |
      3 -> 5 -> 8 -> 1 -> 4 -> 4 -> NULL
      Nodos: 6
---

Lee enteros hasta que llegue un `0`, que no cuenta como dato. Inserta cada número **al comienzo** de una cadena de nodos, así que quedan en orden inverso al de llegada.

Completa `insertarAlInicio`, `mostrar`, `contar` y `liberar`. `mostrar` escribe cada dato seguido de ` -> ` y termina con `NULL`.

Con la entrada `9 2 7 0`:

```output
7 -> 2 -> 9 -> NULL
Nodos: 3
```

Si no hay datos, la cadena es solo `NULL` y tiene 0 nodos.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;

Nodo *insertarAlInicio(Nodo *cabeza, int dato) {
    return cabeza;
}

void mostrar(Nodo *cabeza) {
}

int contar(Nodo *cabeza) {
    return 0;
}

void liberar(Nodo *cabeza) {
}

int main(void) {
    Nodo *cabeza = NULL;
    int x;
    scanf("%d", &x);
    while (x != 0) {
        cabeza = insertarAlInicio(cabeza, x);
        scanf("%d", &x);
    }
    mostrar(cabeza);
    printf("Nodos: %d\n", contar(cabeza));
    liberar(cabeza);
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

Nodo *insertarAlInicio(Nodo *cabeza, int dato) {
    Nodo *n = malloc(sizeof(Nodo));
    if (n == NULL) {
        return cabeza;
    }
    n->dato = dato;
    n->sig = cabeza;
    return n;
}

void mostrar(Nodo *cabeza) {
    for (Nodo *p = cabeza; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\n");
}

int contar(Nodo *cabeza) {
    int total = 0;
    for (Nodo *p = cabeza; p != NULL; p = p->sig) {
        total++;
    }
    return total;
}

void liberar(Nodo *cabeza) {
    Nodo *p = cabeza;
    while (p != NULL) {
        Nodo *siguiente = p->sig;
        free(p);
        p = siguiente;
    }
}

int main(void) {
    Nodo *cabeza = NULL;
    int x;
    scanf("%d", &x);
    while (x != 0) {
        cabeza = insertarAlInicio(cabeza, x);
        scanf("%d", &x);
    }
    mostrar(cabeza);
    printf("Nodos: %d\n", contar(cabeza));
    liberar(cabeza);
    return 0;
}
```

<!-- explicacion -->
Insertar al comienzo no necesita recorrer la cadena: el nodo nuevo apunta a la cabeza que había y se convierte en la cabeza. Con la cadena vacía, `cabeza` vale `NULL` y el primer nodo queda apuntando a `NULL`, que es justo lo que marca el final.

`contar` tiene que recorrer todos los nodos, porque una cadena no sabe su largo. Más adelante, las listas guardan ese número en un campo para no recorrerla cada vez.

<!-- pasos -->
1. Para insertar, crea el nodo, guarda el dato y haz que apunte a la cabeza que había. Él es la nueva cabeza.
2. Para mostrar, avanza de nodo en nodo hasta que no quede ninguno, y ahí escribe el final.
3. Contar es el mismo recorrido, sumando uno por nodo.
4. Para liberar, anota cuál es el siguiente antes de devolver cada nodo.

<!-- ojo -->
La función que inserta tiene que devolver la nueva cabeza, y no la que recibió.

<!-- pregunta -->
```quiz
question: Llegan 4, 6, 1 y después un 0. ¿Qué se muestra en la primera línea?
options:
  - "4 -> 6 -> 1 -> NULL"
  - "1 -> 6 -> 4 -> NULL"
  - "0 -> 1 -> 6 -> 4 -> NULL"
answer: 1
explain: El último que llega queda primero, y el 0 no se guarda.
```
