---
title: Pilas y colas juntas
minutes: 13
---

La pila invierte el orden y la cola lo conserva. Combinándolas, o usando dos pilas, puedes reordenar datos sin otra herramienta que las operaciones de cada TDA. Así se piden muchos ejercicios de prueba: "usando solo las operaciones de pila y cola".

## Dar vuelta una cola

Para invertir una cola, pasa todos sus datos a una pila y devuélvelos: la pila los entrega al revés.

```c run
#include <stdio.h>
#include "queue.h"
#include "stack.h"

void mostrar(Queue *Q) {
    int n = queue_size(Q);
    for (int i = 0; i < n; i++) {
        int *x = queue_remove(Q);
        printf("%d ", *x);
        queue_insert(Q, x);
    }
    printf("\n");
}

int main(void) {
    int datos[] = {1, 2, 3, 4, 5};
    Queue *Q = queue_create();
    for (int i = 0; i < 5; i++) {
        queue_insert(Q, &datos[i]);
    }
    mostrar(Q);

    Stack *S = stack_create();
    while (queue_size(Q) > 0) {
        stack_push(S, queue_remove(Q));
    }
    while (stack_size(S) > 0) {
        queue_insert(Q, stack_pop(S));
    }
    mostrar(Q);

    queue_destroy(Q);
    stack_destroy(S);
    return 0;
}
```

```output
1 2 3 4 5
5 4 3 2 1
```

Los datos son las casillas del arreglo `datos`, que vive hasta el final de `main`. La cola y la pila solo mueven sus direcciones.

## Ver una pila sin perderla

Una pila no se recorre, pero se puede vaciar en una pila auxiliar y volver a llenar. Al pasar a la auxiliar, el fondo queda arriba, y al devolver cada dato puedes mirarlo en orden, del más antiguo al más nuevo:

```c
Stack *aux = stack_create();
while (stack_size(S) > 0) {
    stack_push(aux, stack_pop(S));
}
while (stack_size(aux) > 0) {
    int *x = stack_pop(aux);
    printf("%d ", *x);          /* del fondo al tope */
    stack_push(S, x);
}
stack_destroy(aux);
```

Al terminar, `S` está igual que antes.

```pip
idea: Cada vez que pasas todo a otra pila, el orden se da vuelta. Con dos pasadas queda como al principio.
question: Una pila tiene 1, 2 y 3, con el 3 arriba. La vacías entera en otra. ¿Cuál queda arriba en la otra?
options:
  - "1"
  - "2"
  - "3"
answer: 0
explain: El 3 sale primero y queda al fondo.
```

## Deshacer y rehacer

Un editor de texto usa dos pilas: `hechos`, con los cambios que se pueden deshacer, y `deshechos`, con los que se pueden rehacer.

- **Un cambio nuevo** se apila en `hechos` y vacía `deshechos`: lo que habías deshecho ya no se puede rehacer.
- **Deshacer** saca el tope de `hechos` y lo apila en `deshechos`.
- **Rehacer** hace el camino inverso.

```text
acción              hechos        deshechos
escribir a          a             -
escribir b          a b           -
escribir c          a b c         -
deshacer            a b           c
deshacer            a             c b
rehacer             a b           c
escribir d          a b d         -
```

Los botones Atrás y Adelante de un navegador funcionan con la misma idea.

## ¿Pila o cola?

| Situación                                          | TDA  |
| -------------------------------------------------- | ---- |
| Atender en orden de llegada                        | Cola |
| Volver al último punto donde estabas               | Pila |
| Invertir una secuencia                             | Pila |
| Repartir turnos en ronda                           | Cola |
| Revisar que cada símbolo que abre tenga su cierre  | Pila |

```pip
idea: "Para elegir, pregúntate a quién le toca: si es al último que llegó, una pila. Si es al primero, una cola."
```

```quiz
question: "Pasas todos los datos de una cola a una pila y después de la pila a la cola. ¿Cómo queda la cola?"
options:
  - "Igual que antes"
  - "Invertida"
  - "Vacía"
answer: 1
explain: "La pila entrega los datos al revés de como entraron, así que el que estaba al final de la cola vuelve primero."
```

```quiz
question: "En el editor escribes a, b y c, deshaces dos veces y escribes d. ¿Qué queda en deshechos?"
options:
  - "c y b"
  - "Solo b"
  - "Nada"
answer: 2
explain: "Un cambio nuevo vacía deshechos. Después de escribir d ya no se puede rehacer lo anterior."
```
