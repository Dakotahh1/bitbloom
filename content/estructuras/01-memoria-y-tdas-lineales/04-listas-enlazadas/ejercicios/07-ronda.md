---
title: La ronda de eliminación
difficulty: media
minutes: 18
tags:
  - listas circulares
summary: Simula una ronda donde sale cada k-ésima persona, con una lista circular.
hints:
  - Arma una lista circular con los números del 1 al n, guardando un puntero al último. El último es el anterior al primero, que es donde empieza la cuenta.
  - text: Para sacar a alguien necesitas el nodo anterior a él. Desde ant, avanza k - 1 veces; el que sale es ant->sig.
    after: 2
  - text: El juego termina cuando queda un solo nodo, que se apunta a sí mismo (ant->sig == ant).
    after: 3
tests:
  - in: 7 3
    out: |
      Salen: 3 6 2 7 5 1
      Queda: 4
  - in: 5 1
    out: |
      Salen: 1 2 3 4
      Queda: 5
  - in: 6 2
    hidden: true
    out: |
      Salen: 2 4 6 3 1
      Queda: 5
  - in: 4 6
    hidden: true
    out: |
      Salen: 2 1 4
      Queda: 3
  - in: 2 2
    hidden: true
    out: |
      Salen: 2
      Queda: 1
---

`n` personas, numeradas del 1 al `n`, forman una ronda. Partiendo por la persona 1, se cuenta hasta `k` y la persona en que termina la cuenta sale de la ronda. La cuenta sigue desde la persona siguiente, y así hasta que queda una sola.

Lee `n` y `k`, con `n` al menos 2, y simula la ronda con una **lista circular**. Muestra en qué orden salen las personas y quién queda.

Con la entrada `7 3`:

```output
Salen: 3 6 2 7 5 1
Queda: 4
```

Con `k = 1` cada uno sale al llegarle el turno, así que salen en orden.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int num;
    struct Nodo *sig;
} Nodo;

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

typedef struct Nodo {
    int num;
    struct Nodo *sig;
} Nodo;

int main(void) {
    int n, k;
    scanf("%d %d", &n, &k);

    Nodo *ultimo = NULL;
    for (int i = 1; i <= n; i++) {
        Nodo *p = malloc(sizeof(Nodo));
        p->num = i;
        if (ultimo == NULL) {
            p->sig = p;
        } else {
            p->sig = ultimo->sig;
            ultimo->sig = p;
        }
        ultimo = p;
    }

    printf("Salen:");
    Nodo *ant = ultimo;
    while (ant->sig != ant) {
        for (int i = 1; i < k; i++) {
            ant = ant->sig;
        }
        Nodo *sale = ant->sig;
        printf(" %d", sale->num);
        ant->sig = sale->sig;
        free(sale);
    }
    printf("\nQueda: %d\n", ant->num);
    free(ant);
    return 0;
}
```

<!-- explicacion -->
En una lista simple, para sacar un nodo hay que tener al anterior. Por eso la simulación no apunta a la persona que cuenta, sino a la anterior: al comienzo, `ant` es el último, que en la ronda está justo antes de la persona 1.

Avanzar `k - 1` veces deja a `ant` justo antes de quien sale. Después de sacarlo, `ant` ya está antes de quien sigue contando, así que la siguiente vuelta empieza bien sin mover nada más.

La lista circular hace que dar la vuelta sea gratis: nunca hay que volver a la cabeza. Con un arreglo, sacar a alguien del medio obligaría a correr a todos los que están después.

<!-- pasos -->
1. Arma la ronda: cada persona apunta a la siguiente, y la última, a la primera.
2. Para poder sacar a alguien hay que estar parado en la persona de antes.
3. Avanza hasta quedar justo antes de la que sale.
4. Muéstrala, salta su enlace y libérala. La cuenta sigue desde la que venía después.
5. Repite hasta que quede una sola, que es la que se apunta a sí misma.

<!-- ojo -->
La persona donde empieza la cuenta ya es el 1.

<!-- pregunta -->
```quiz
question: Son 5 personas y se cuenta hasta 2. Ya salieron la 2 y la 4. ¿Quién sale ahora?
options:
  - La 1
  - La 3
  - La 5
answer: 0
explain: "La cuenta sigue desde la 5: uno en la 5 y dos en la 1."
```
