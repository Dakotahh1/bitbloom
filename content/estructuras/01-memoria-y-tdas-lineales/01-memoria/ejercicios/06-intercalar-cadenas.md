---
title: Intercalar dos cadenas
difficulty: media
minutes: 15
tags:
  - nodos
  - punteros
summary: Une dos cadenas alternando sus nodos, solo cambiando punteros.
hints:
  - Avanza con dos punteros, uno por cadena. En cada vuelta toma un nodo de a y uno de b, y guarda antes sus siguientes para no perderlos.
  - text: Cuando una de las dos cadenas se acaba, el resto de la otra se engancha tal cual al final.
    after: 2
tests:
  - in: |-
      3
      1 3 5
      4
      2 4 6 8
    out: |
      1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 8 -> NULL
  - in: |-
      0
      2
      7 9
    out: |
      7 -> 9 -> NULL
  - in: |-
      0
      0
    hidden: true
    out: |
      NULL
  - in: |-
      5
      10 30 50 70 90
      1
      20
    hidden: true
    out: |
      10 -> 20 -> 30 -> 50 -> 70 -> 90 -> NULL
  - in: |-
      1
      -1
      3
      -2 -3 -4
    hidden: true
    out: |
      -1 -> -2 -> -3 -> -4 -> NULL
---

`main` arma dos cadenas `a` y `b` con los números que lee: primero la cantidad y después los datos de cada una. Completa `intercalar`, que las une alternando sus nodos (primero de `a`, después de `b`, otra vez de `a`...) y devuelve la cabeza de la cadena unida. Si una se acaba antes, el resto de la otra va al final.

No crees nodos nuevos: reacomoda los punteros `sig` de los que ya existen.

Con la entrada:

```
3
1 3 5
4
2 4 6 8
```

La salida es:

```output
1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 8 -> NULL
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;

/* Lee n números y los deja en una cadena, en el mismo orden. */
Nodo *leerCadena(void) {
    int n;
    scanf("%d", &n);
    Nodo *cabeza = NULL, *cola = NULL;
    for (int i = 0; i < n; i++) {
        Nodo *nuevo = malloc(sizeof(Nodo));
        scanf("%d", &nuevo->dato);
        nuevo->sig = NULL;
        if (cabeza == NULL) {
            cabeza = nuevo;
        } else {
            cola->sig = nuevo;
        }
        cola = nuevo;
    }
    return cabeza;
}

Nodo *intercalar(Nodo *a, Nodo *b) {
    return a;
}

int main(void) {
    Nodo *a = leerCadena();
    Nodo *b = leerCadena();
    Nodo *unida = intercalar(a, b);
    for (Nodo *p = unida; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\n");
    while (unida != NULL) {
        Nodo *siguiente = unida->sig;
        free(unida);
        unida = siguiente;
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

/* Lee n números y los deja en una cadena, en el mismo orden. */
Nodo *leerCadena(void) {
    int n;
    scanf("%d", &n);
    Nodo *cabeza = NULL, *cola = NULL;
    for (int i = 0; i < n; i++) {
        Nodo *nuevo = malloc(sizeof(Nodo));
        scanf("%d", &nuevo->dato);
        nuevo->sig = NULL;
        if (cabeza == NULL) {
            cabeza = nuevo;
        } else {
            cola->sig = nuevo;
        }
        cola = nuevo;
    }
    return cabeza;
}

Nodo *intercalar(Nodo *a, Nodo *b) {
    if (a == NULL) {
        return b;
    }
    Nodo *cabeza = a;
    while (a != NULL && b != NULL) {
        Nodo *sigA = a->sig;
        Nodo *sigB = b->sig;
        a->sig = b;
        if (sigA == NULL) {
            break;          /* a se acabó: el resto de b ya cuelga de b */
        }
        b->sig = sigA;
        a = sigA;
        b = sigB;
    }
    return cabeza;
}

int main(void) {
    Nodo *a = leerCadena();
    Nodo *b = leerCadena();
    Nodo *unida = intercalar(a, b);
    for (Nodo *p = unida; p != NULL; p = p->sig) {
        printf("%d -> ", p->dato);
    }
    printf("NULL\n");
    while (unida != NULL) {
        Nodo *siguiente = unida->sig;
        free(unida);
        unida = siguiente;
    }
    return 0;
}
```

<!-- explicacion -->
En cada vuelta se guardan `sigA` y `sigB` antes de tocar ningún puntero: en cuanto `a->sig` pasa a apuntar a `b`, el resto de la cadena `a` solo se alcanza a través de `sigA`.

Hay dos finales posibles. Si `a` se acaba primero, `b` ya quedó enganchado con todo lo que le sigue y basta con salir. Si `b` se acaba primero, el ciclo termina con `a->sig` apuntando al último nodo de `b`, cuyo `sig` se cambió a `sigA`, así que el resto de `a` sigue enganchado.

No se pide memoria nueva: la cadena unida está hecha con los mismos nodos, y por eso el programa libera una sola vez cada uno.

<!-- pasos -->
1. Si la primera cadena está vacía, la respuesta es la segunda.
2. Guarda la cabeza de la primera: es la que vas a devolver.
3. En cada vuelta, anota quién sigue en cada cadena antes de mover nada.
4. Enlaza el nodo de la primera con el de la segunda, y ese, con el que seguía en la primera.
5. Avanza en las dos. Cuando una se acaba, el resto de la otra queda al final.

<!-- ojo -->
Si cambias un enlace sin haber anotado quién seguía, pierdes el resto de la cadena.
