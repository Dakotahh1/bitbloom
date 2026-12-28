---
title: Cazar un ciclo
difficulty: dificil
minutes: 25
tags:
  - listas enlazadas
  - dos punteros
summary: Detecta si una lista tiene un ciclo, mide su largo y encuentra dónde empieza, sin memoria extra.
hints:
  - Usa dos punteros desde la cabeza, lento de a uno y rapido de a dos. Si rapido llega a NULL, no hay ciclo. Si en algún momento lento == rapido, hay ciclo.
  - text: Para medir el ciclo, desde el nodo donde se encontraron avanza de a uno contando hasta volver a ese mismo nodo.
    after: 2
  - text: Para encontrar dónde empieza, vuelve a encontrarlos y pon uno de los dos en la cabeza. Avánzalos de a uno, a la vez, y cuenta los pasos hasta que se junten. Se juntan justo en la entrada del ciclo.
    after: 3
tests:
  - in: 6 2
    out: |
      Ciclo de largo 4
      Nodos antes del ciclo: 2
  - in: 5 -1
    out: |
      Sin ciclo
  - in: 1 0
    hidden: true
    out: |
      Ciclo de largo 1
      Nodos antes del ciclo: 0
  - in: 7 6
    hidden: true
    out: |
      Ciclo de largo 1
      Nodos antes del ciclo: 6
  - in: 200000 0
    hidden: true
    out: |
      Ciclo de largo 200000
      Nodos antes del ciclo: 0
  - in: 200000 150000
    hidden: true
    out: |
      Ciclo de largo 50000
      Nodos antes del ciclo: 150000
  - in: 200000 -1
    hidden: true
    out: |
      Sin ciclo
---

`main` arma una lista de `n` nodos. Si `p` es -1, el último apunta a `NULL`, como siempre. Si no, el último apunta al nodo de la posición `p`, contando desde 0, y la lista queda con un **ciclo**: un recorrido normal no terminaría nunca.

```text
n = 6, p = 2:   [0] -> [1] -> [2] -> [3] -> [4] -> [5]
                                ^                    |
                                +--------------------+
```

Completa dos funciones, sin modificar la lista y sin arreglos ni listas auxiliares:

- `largoCiclo`, que devuelve cuántos nodos forman el ciclo, o 0 si no hay.
- `nodosAntes`, que devuelve cuántos nodos hay antes de entrar al ciclo. Solo se llama si hay ciclo.

La lista puede tener hasta 200 000 nodos. Con la entrada `6 2`:

```output
Ciclo de largo 4
Nodos antes del ciclo: 2
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int dato;
    struct Nodo *sig;
} Nodo;

int largoCiclo(Nodo *cabeza) {
    return 0;
}

int nodosAntes(Nodo *cabeza) {
    return 0;
}

int main(void) {
    int n, p;
    scanf("%d %d", &n, &p);
    Nodo **nodos = malloc(n * sizeof(Nodo *));
    for (int i = 0; i < n; i++) {
        nodos[i] = malloc(sizeof(Nodo));
        nodos[i]->dato = i * 31 % 1000;
        nodos[i]->sig = NULL;
        if (i > 0) {
            nodos[i - 1]->sig = nodos[i];
        }
    }
    if (p >= 0) {
        nodos[n - 1]->sig = nodos[p];
    }

    int largo = largoCiclo(nodos[0]);
    if (largo == 0) {
        printf("Sin ciclo\n");
    } else {
        printf("Ciclo de largo %d\n", largo);
        printf("Nodos antes del ciclo: %d\n", nodosAntes(nodos[0]));
    }

    for (int i = 0; i < n; i++) {
        free(nodos[i]);
    }
    free(nodos);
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

int largoCiclo(Nodo *cabeza) {
    Nodo *lento = cabeza, *rapido = cabeza;
    while (rapido != NULL && rapido->sig != NULL) {
        lento = lento->sig;
        rapido = rapido->sig->sig;
        if (lento == rapido) {
            int largo = 1;
            for (Nodo *q = lento->sig; q != lento; q = q->sig) {
                largo++;
            }
            return largo;
        }
    }
    return 0;
}

int nodosAntes(Nodo *cabeza) {
    Nodo *lento = cabeza, *rapido = cabeza;
    do {
        lento = lento->sig;
        rapido = rapido->sig->sig;
    } while (lento != rapido);

    int pasos = 0;
    lento = cabeza;
    while (lento != rapido) {
        lento = lento->sig;
        rapido = rapido->sig;
        pasos++;
    }
    return pasos;
}

int main(void) {
    int n, p;
    scanf("%d %d", &n, &p);
    Nodo **nodos = malloc(n * sizeof(Nodo *));
    for (int i = 0; i < n; i++) {
        nodos[i] = malloc(sizeof(Nodo));
        nodos[i]->dato = i * 31 % 1000;
        nodos[i]->sig = NULL;
        if (i > 0) {
            nodos[i - 1]->sig = nodos[i];
        }
    }
    if (p >= 0) {
        nodos[n - 1]->sig = nodos[p];
    }

    int largo = largoCiclo(nodos[0]);
    if (largo == 0) {
        printf("Sin ciclo\n");
    } else {
        printf("Ciclo de largo %d\n", largo);
        printf("Nodos antes del ciclo: %d\n", nodosAntes(nodos[0]));
    }

    for (int i = 0; i < n; i++) {
        free(nodos[i]);
    }
    free(nodos);
    return 0;
}
```

<!-- explicacion -->
Dentro del ciclo, el rápido se acerca al lento un nodo por vuelta, así que no puede saltárselo: lo alcanza en a lo más tantas vueltas como nodos tiene el ciclo. Si no hay ciclo, el rápido llega a `NULL` primero. En los dos casos el trabajo crece en proporción a `n`, sin memoria extra.

La segunda parte se apoya en una cuenta. Si hay `m` nodos antes del ciclo y los punteros se encuentran `d` nodos después de la entrada, el lento caminó `m + d` y el rápido el doble. La diferencia, `m + d`, es un número entero de vueltas al ciclo. Entonces, desde el punto de encuentro, avanzar `m` nodos más completa vueltas enteras y deja justo en la entrada, que es también adonde llega en `m` pasos un puntero que parte de la cabeza.

Este método se conoce como el algoritmo de Floyd, o de la tortuga y la liebre.

<!-- pasos -->
1. Avanza con dos punteros: uno de a un nodo y el otro de a dos.
2. Si el rápido llega al final, no hay ciclo. Si se encuentran, los dos están adentro.
3. Para el largo, deja uno quieto y cuenta cuántos pasos demora el otro en volver a él.
4. Para los nodos de antes, parte igual, hasta que se encuentren.
5. Después devuelve uno al comienzo y avanza los dos de a uno. Donde se juntan empieza el ciclo.

<!-- ojo -->
El rápido cruza dos nodos en cada paso: antes de avanzar, revisa que existan los dos.

<!-- pregunta -->
```quiz
question: La entrada es «5 4». ¿Qué largo tiene el ciclo?
options:
  - "5"
  - "1"
  - "4"
answer: 1
explain: "Las posiciones van de 0 a 4: el último nodo se apunta a sí mismo."
```
