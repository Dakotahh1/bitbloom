---
title: Turnos en ronda
difficulty: media
minutes: 18
tags:
  - queue.h
  - structs
summary: Reparte el procesador entre procesos por turnos de tamaño fijo, con una cola.
hints:
  - Saca el primer proceso de la cola y hazlo trabajar el mínimo entre el quantum y lo que le falta. Suma ese tiempo al reloj.
  - text: Si todavía le falta, vuelve al final de la cola. Si terminó, muestra el reloj y libéralo.
    after: 2
tests:
  - in: |-
      3 3
      A 5
      B 2
      C 4
    out: |
      t=5 termina B
      t=10 termina A
      t=11 termina C
  - in: |-
      2 10
      lento 7
      rapido 3
    out: |
      t=7 termina lento
      t=10 termina rapido
  - in: |-
      3 1
      x 2
      y 1
      z 3
    hidden: true
    out: |
      t=2 termina y
      t=4 termina x
      t=6 termina z
  - in: |-
      1 4
      solo 9
    hidden: true
    out: |
      t=9 termina solo
---

Un sistema operativo reparte el procesador entre varios procesos por turnos. Cada turno dura a lo más `q` unidades de tiempo, el **quantum**. Los procesos esperan en una cola:

1. El primero de la cola trabaja durante `q` unidades, o menos si le falta menos para terminar.
2. Si le falta trabajo, vuelve al final de la cola. Si terminó, sale del sistema.

Lee `n` y `q`, y después `n` procesos con su nombre (una palabra) y el tiempo que necesitan, en orden de llegada. El reloj parte en 0. Cada vez que un proceso termina, muestra el reloj y su nombre.

Con la entrada:

```
3 3
A 5
B 2
C 4
```

La salida es:

```output
t=5 termina B
t=10 termina A
t=11 termina C
```

A trabaja de 0 a 3, B de 3 a 5 y termina, C de 5 a 8, A de 8 a 10 y termina, y C de 10 a 11.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "queue.h"

typedef struct {
    char nombre[21];
    int restante;
} Proceso;

int main(void) {
    int n, q;
    scanf("%d %d", &n, &q);
    Queue *cola = queue_create();
    for (int i = 0; i < n; i++) {
        Proceso *p = malloc(sizeof(Proceso));
        scanf("%20s %d", p->nombre, &p->restante);
        queue_insert(cola, p);
    }

    queue_destroy(cola);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "queue.h"

typedef struct {
    char nombre[21];
    int restante;
} Proceso;

int main(void) {
    int n, q;
    scanf("%d %d", &n, &q);
    Queue *cola = queue_create();
    for (int i = 0; i < n; i++) {
        Proceso *p = malloc(sizeof(Proceso));
        scanf("%20s %d", p->nombre, &p->restante);
        queue_insert(cola, p);
    }

    int reloj = 0;
    while (queue_size(cola) > 0) {
        Proceso *p = queue_remove(cola);
        int turno = p->restante < q ? p->restante : q;
        reloj += turno;
        p->restante -= turno;
        if (p->restante > 0) {
            queue_insert(cola, p);
        } else {
            printf("t=%d termina %s\n", reloj, p->nombre);
            free(p);
        }
    }

    queue_destroy(cola);
    return 0;
}
```

<!-- explicacion -->
La cola garantiza que nadie espere para siempre: un proceso que no terminó vuelve al final y los demás alcanzan a avanzar antes de su siguiente turno. Con un quantum grande, como en el segundo ejemplo, cada proceso termina en su primer turno y el orden es el de llegada.

El struct no se copia en ningún momento: el mismo `Proceso *` sale y vuelve a entrar, con `restante` actualizado.

<!-- pasos -->
1. Mientras haya procesos en la cola, saca al primero.
2. Su turno dura el quantum, o lo que le falta si es menos.
3. Avanza el reloj y descuéntale ese tiempo.
4. Si todavía le falta, vuelve a ponerlo al final. Si no, muestra el reloj y su nombre, y libéralo.

<!-- ojo -->
Cuando un proceso termina antes, el turno pasa de inmediato al siguiente.
