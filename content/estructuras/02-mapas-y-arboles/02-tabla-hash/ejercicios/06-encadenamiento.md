---
title: Tabla con encadenamiento
difficulty: media
minutes: 25
tags:
  - hash
  - encadenamiento
  - listas enlazadas
summary: Implementa una tabla hash donde cada casilla es una lista enlazada de nodos.
hints:
  - Cada casilla es el primer nodo de una lista, o NULL. Para buscar una clave, recorre solo la lista de su casilla.
  - text: Una clave nueva va al inicio de su lista, igual que pushFront en una lista enlazada.
    after: 2
  - text: Para quitar, recorre la lista con un puntero al nodo anterior. Si el nodo es el primero, la casilla pasa a apuntar a su siguiente.
    after: 3
tests:
  - in: |-
      7
      PONER perro 5
      PONER gato 3
      PONER loro 8
      PONER raton 2
      PONER loro 9
      QUITAR perro
      BUSCAR perro
      MOSTRAR
    out: |
      perro en casilla 1
      gato en casilla 2
      loro en casilla 1
      raton en casilla 1
      loro actualizada
      perro quitada
      perro no esta
      1: raton=2 loro=9
      2: gato=3
  - in: |-
      7
      QUITAR nada
      PONER mono 1
      PONER leon 2
      QUITAR mono
      BUSCAR leon
      MOSTRAR
    out: |
      nada no esta
      mono en casilla 1
      leon en casilla 1
      mono quitada
      leon = 2
      1: leon=2
  - in: |-
      7
      PONER perro 1
      PONER raton 2
      PONER loro 3
      PONER mono 4
      PONER leon 5
      PONER oveja 6
      QUITAR loro
      QUITAR leon
      QUITAR perro
      PONER perro 7
      BUSCAR raton
      BUSCAR loro
      MOSTRAR
    hidden: true
    out: |
      perro en casilla 1
      raton en casilla 1
      loro en casilla 1
      mono en casilla 1
      leon en casilla 1
      oveja en casilla 2
      loro quitada
      leon quitada
      perro quitada
      perro en casilla 1
      raton = 2
      loro no esta
      1: perro=7 mono=4 raton=2
      2: oveja=6
---

En esta tabla, cada casilla es una lista enlazada con los pares que caen en ella, así que las colisiones no necesitan sondeo. La capacidad viene en la primera línea. Los comandos son:

| Comando             | Qué hace                                                                                            |
| ------------------- | --------------------------------------------------------------------------------------------------- |
| `PONER clave valor` | Si la clave está, cambia su valor y muestra `clave actualizada`. Si no, la agrega **al inicio** de la lista de su casilla y muestra `clave en casilla i`. |
| `BUSCAR clave`      | Muestra `clave = valor`, o `clave no esta`.                                                         |
| `QUITAR clave`      | Saca el nodo de su lista y muestra `clave quitada`, o `clave no esta`.                              |
| `MOSTRAR`           | Muestra cada casilla que no está vacía con su lista, en orden.                                      |

Con la entrada:

```
7
PONER perro 5
PONER gato 3
PONER loro 8
PONER raton 2
PONER loro 9
QUITAR perro
BUSCAR perro
MOSTRAR
```

La salida es:

```output
perro en casilla 1
gato en casilla 2
loro en casilla 1
raton en casilla 1
loro actualizada
perro quitada
perro no esta
1: raton=2 loro=9
2: gato=3
```

Con capacidad 7, `perro`, `loro` y `raton` caen en la casilla 1, y cada una nueva queda al inicio de esa lista.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Nodo {
    char *clave;
    int valor;
    struct Nodo *siguiente;
} Nodo;

typedef struct {
    Nodo **listas;      /* cada casilla apunta al primer nodo de su lista */
    int capacidad;
} Tabla;

unsigned int hash(const char *clave) {
    unsigned int h = 5381;
    for (int i = 0; clave[i] != '\0'; i++) {
        h = h * 33 + (unsigned char) clave[i];
    }
    return h;
}

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    Tabla T;
    T.capacidad = capacidad;
    T.listas = calloc(capacidad, sizeof(Nodo *));

    char comando[20], clave[31];
    int valor;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "PONER") == 0) {
            scanf("%30s %d", clave, &valor);
        } else if (strcmp(comando, "BUSCAR") == 0) {
            scanf("%30s", clave);
        } else if (strcmp(comando, "QUITAR") == 0) {
            scanf("%30s", clave);
        }
    }
    free(T.listas);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct Nodo {
    char *clave;
    int valor;
    struct Nodo *siguiente;
} Nodo;

typedef struct {
    Nodo **listas;      /* cada casilla apunta al primer nodo de su lista */
    int capacidad;
} Tabla;

unsigned int hash(const char *clave) {
    unsigned int h = 5381;
    for (int i = 0; clave[i] != '\0'; i++) {
        h = h * 33 + (unsigned char) clave[i];
    }
    return h;
}

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

Nodo *buscar(Tabla *T, const char *clave) {
    int i = hash(clave) % T->capacidad;
    for (Nodo *n = T->listas[i]; n != NULL; n = n->siguiente) {
        if (strcmp(n->clave, clave) == 0) {
            return n;
        }
    }
    return NULL;
}

void poner(Tabla *T, const char *clave, int valor) {
    Nodo *n = buscar(T, clave);
    if (n != NULL) {
        n->valor = valor;
        printf("%s actualizada\n", clave);
        return;
    }
    int i = hash(clave) % T->capacidad;
    n = malloc(sizeof(Nodo));
    n->clave = copiar(clave);
    n->valor = valor;
    n->siguiente = T->listas[i];
    T->listas[i] = n;
    printf("%s en casilla %d\n", clave, i);
}

void quitar(Tabla *T, const char *clave) {
    int i = hash(clave) % T->capacidad;
    Nodo *anterior = NULL;
    Nodo *n = T->listas[i];
    while (n != NULL && strcmp(n->clave, clave) != 0) {
        anterior = n;
        n = n->siguiente;
    }
    if (n == NULL) {
        printf("%s no esta\n", clave);
        return;
    }
    if (anterior == NULL) {
        T->listas[i] = n->siguiente;
    } else {
        anterior->siguiente = n->siguiente;
    }
    free(n->clave);
    free(n);
    printf("%s quitada\n", clave);
}

void mostrar(Tabla *T) {
    for (int i = 0; i < T->capacidad; i++) {
        if (T->listas[i] != NULL) {
            printf("%d:", i);
            for (Nodo *n = T->listas[i]; n != NULL; n = n->siguiente) {
                printf(" %s=%d", n->clave, n->valor);
            }
            printf("\n");
        }
    }
}

int main(void) {
    int capacidad;
    scanf("%d", &capacidad);
    Tabla T;
    T.capacidad = capacidad;
    T.listas = calloc(capacidad, sizeof(Nodo *));

    char comando[20], clave[31];
    int valor;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "PONER") == 0) {
            scanf("%30s %d", clave, &valor);
            poner(&T, clave, valor);
        } else if (strcmp(comando, "BUSCAR") == 0) {
            scanf("%30s", clave);
            Nodo *n = buscar(&T, clave);
            if (n != NULL) {
                printf("%s = %d\n", clave, n->valor);
            } else {
                printf("%s no esta\n", clave);
            }
        } else if (strcmp(comando, "QUITAR") == 0) {
            scanf("%30s", clave);
            quitar(&T, clave);
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(&T);
        }
    }

    for (int i = 0; i < T.capacidad; i++) {
        Nodo *n = T.listas[i];
        while (n != NULL) {
            Nodo *siguiente = n->siguiente;
            free(n->clave);
            free(n);
            n = siguiente;
        }
    }
    free(T.listas);
    return 0;
}
```

<!-- explicacion -->
Cada casilla es la cabeza de una lista simple, y todo lo del tema de listas enlazadas sirve aquí: agregar al inicio cuesta O(1), y quitar necesita el nodo anterior para saltarse el que sale.

A diferencia del sondeo lineal, quitar no deja marcas: el nodo sale de su lista y la memoria se libera de inmediato. El costo de cada operación depende del largo de una sola lista, que en promedio es el factor de carga.

<!-- pasos -->
1. Cada comando trabaja con una sola lista: la de la casilla que da el hash.
2. Para poner, busca la clave en esa lista. Si está, cambia su valor. Si no, crea un nodo y ponlo al inicio.
3. Para quitar, recorre la lista recordando el nodo anterior.
4. El anterior pasa a apuntar al que seguía. Si no hay anterior, cambia el comienzo de la lista.
5. Al liberar un nodo, libera también su clave.

<!-- ojo -->
Cambiar el valor de una clave no la mueve de lugar en su lista.

<!-- pregunta -->
```quiz
question: En la casilla 3 entran ana, beto y cata, en ese orden. ¿Cómo queda su lista?
options:
  - ana, beto, cata
  - cata, beto, ana
  - Solo cata
answer: 1
explain: Cada una nueva queda delante de las que ya estaban.
```
