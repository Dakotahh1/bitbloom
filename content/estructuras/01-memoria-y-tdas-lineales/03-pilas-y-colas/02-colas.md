---
title: Colas
minutes: 12
---

Una **cola** es lo contrario de una pila: el primer dato que entra es el primero que sale (FIFO, *first in, first out*). Es la fila del banco, de la micro o de la impresora: se llega por atrás y se atiende por adelante.

## El TDA Cola

| Operación               | Qué hace                                                         |
| ----------------------- | ---------------------------------------------------------------- |
| `queue_create()`        | Crea una cola vacía.                                             |
| `queue_insert(Q, dato)` | Agrega `dato` al final.                                          |
| `queue_front(Q)`        | Devuelve el primero sin sacarlo. `NULL` si está vacía.           |
| `queue_remove(Q)`       | Saca el primero y lo devuelve. `NULL` si está vacía.             |
| `queue_size(Q)`         | Cantidad de datos.                                               |
| `queue_clean(Q)`        | Saca todos los datos.                                            |
| `queue_destroy(Q)`      | Libera la cola.                                                  |

Se usa con `#include "queue.h"`.

```text
frente                     final
  |                          |
  v                          v
[ Ana ] [ Beto ] [ Cata ] [ Dani ]
   ^                          ^
 sale por aquí          entra por aquí
```

## Una fila de atención

Los nombres de este ejemplo son textos fijos del programa, que existen mientras el programa corre, así que la cola puede guardar sus direcciones sin copiarlos:

```c run
#include <stdio.h>
#include "queue.h"

int main(void) {
    Queue *fila = queue_create();
    queue_insert(fila, "Ana");
    queue_insert(fila, "Beto");
    queue_insert(fila, "Cata");

    for (int i = 0; i < 2; i++) {
        char *nombre = queue_remove(fila);
        printf("Atiendo a %s\n", nombre);
    }
    queue_insert(fila, "Dani");

    printf("Quedan %d. Sigue %s\n", queue_size(fila), (char *) queue_front(fila));
    queue_destroy(fila);
    return 0;
}
```

```output
Atiendo a Ana
Atiendo a Beto
Quedan 2. Sigue Cata
```

`queue_front` devuelve un `void *`, y `printf` no sabe qué tipo tiene: por eso se convierte a `char *` dentro de la llamada.

```pip
idea: "Una cola es justa: a nadie lo atienden antes que a otro que llegó primero."
question: Hay 4 personas en la fila y llega Dani. ¿Cuántas se atienden antes que Dani?
options:
  - "1"
  - "3"
  - "4"
answer: 2
explain: Todas las que ya estaban.
```

## Recorrer sin recorrer

La cola, igual que la pila, no tiene `first` ni `next`. Si necesitas ver todos sus datos, puedes sacar cada uno y volver a insertarlo al final. Después de `queue_size(Q)` vueltas, la cola queda como estaba:

```c
int n = queue_size(Q);
for (int i = 0; i < n; i++) {
    int *x = queue_remove(Q);
    printf("%d ", *x);
    queue_insert(Q, x);
}
```

Usar solo las operaciones del TDA obliga a pensar así, y es justamente lo que se pide en una prueba cuando dice "usando solo las operaciones de la cola".

```pip
idea: Decide cuántas vueltas dar antes de empezar. Si repites mientras la cola tenga datos, y en cada vuelta vuelves a agregar uno, no termina nunca.
```

```quiz
question: "Una cola vacía recibe insert(1), insert(2), remove(), insert(3). ¿Qué devuelve queue_front?"
options:
  - "1"
  - "2"
  - "3"
answer: 1
explain: "El remove saca el 1, el primero que entró. Quedan 2 y 3, y el frente es el 2."
```

```quiz
question: ¿Qué estructura conviene para los trabajos que esperan en una impresora?
options:
  - "Una pila, para imprimir primero el último que llegó"
  - "Una cola, para imprimir en orden de llegada"
answer: 1
explain: "Los trabajos se imprimen en el orden en que llegaron. Con una pila, el primero podría esperar para siempre si siguen llegando trabajos."
```
