---
title: 'Parte 1: registrar y atender'
difficulty: facil
minutes: 25
tags:
  - queue.h
  - structs
summary: Registra tickets de soporte y atiéndelos en orden de llegada con una cola.
hints:
  - Guarda cada ticket en el heap con crearTicket y pon su dirección en una cola.
  - text: Para listar los pendientes sin perderlos, saca cada ticket y vuelve a encolarlo, tantas veces como tickets haya.
    after: 2
  - text: Al atender un ticket, libéralo después de mostrarlo. Al final, libera los que quedaron en la cola.
    after: 3
tests:
  - in: |-
      NUEVO 101 ana
      NUEVO 102 benja
      PENDIENTES
      ATENDER
      NUEVO 103 cata
      PENDIENTES
      ATENDER
      ATENDER
      ATENDER
      PENDIENTES
    out: |
      Pendientes: #101 ana, #102 benja
      Atendido #101 de ana
      Pendientes: #102 benja, #103 cata
      Atendido #102 de benja
      Atendido #103 de cata
      Sin tickets pendientes
      Pendientes: ninguno
      Atendidos: 3
      Pendientes al cierre: 0
  - in: |-
      ATENDER
      NUEVO 7 dani
      NUEVO 8 eli
    out: |
      Sin tickets pendientes
      Atendidos: 0
      Pendientes al cierre: 2
  - in: |-
      NUEVO 1 a
      ATENDER
      NUEVO 2 b
      NUEVO 3 c
      NUEVO 4 d
      ATENDER
      PENDIENTES
      NUEVO 5 e
      PENDIENTES
    hidden: true
    out: |
      Atendido #1 de a
      Atendido #2 de b
      Pendientes: #3 c, #4 d
      Pendientes: #3 c, #4 d, #5 e
      Atendidos: 2
      Pendientes al cierre: 3
---

Una empresa recibe pedidos de ayuda, los **tickets**. Esta tarea arma su sistema en tres partes, y cada parte empieza desde la solución de la anterior.

En esta primera parte los tickets se atienden en orden de llegada. Lee comandos hasta que se acabe la entrada:

| Comando             | Qué hace                                                                       |
| ------------------- | ------------------------------------------------------------------------------ |
| `NUEVO id cliente`  | Registra un ticket con ese número y ese cliente (una palabra).                 |
| `ATENDER`           | Atiende el ticket más antiguo y muestra `Atendido #id de cliente`. Si no hay, muestra `Sin tickets pendientes`. |
| `PENDIENTES`        | Muestra los tickets que esperan, en orden, como `Pendientes: #id cliente, #id cliente`, o `Pendientes: ninguno`. |

Al final muestra cuántos tickets se atendieron y cuántos quedaron pendientes. Con la entrada:

```
NUEVO 101 ana
NUEVO 102 benja
PENDIENTES
ATENDER
NUEVO 103 cata
PENDIENTES
ATENDER
ATENDER
ATENDER
PENDIENTES
```

La salida es:

```output
Pendientes: #101 ana, #102 benja
Atendido #101 de ana
Pendientes: #102 benja, #103 cata
Atendido #102 de benja
Atendido #103 de cata
Sin tickets pendientes
Pendientes: ninguno
Atendidos: 3
Pendientes al cierre: 0
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "queue.h"

typedef struct {
    int id;
    char cliente[21];
} Ticket;

Ticket *crearTicket(int id, const char *cliente) {
    Ticket *t = malloc(sizeof(Ticket));
    t->id = id;
    strcpy(t->cliente, cliente);
    return t;
}

int main(void) {
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "NUEVO") == 0) {
            int id;
            char cliente[21];
            scanf("%d %20s", &id, cliente);
        }
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "queue.h"

typedef struct {
    int id;
    char cliente[21];
} Ticket;

Ticket *crearTicket(int id, const char *cliente) {
    Ticket *t = malloc(sizeof(Ticket));
    t->id = id;
    strcpy(t->cliente, cliente);
    return t;
}

void mostrarPendientes(Queue *pendientes) {
    int n = queue_size(pendientes);
    printf("Pendientes:");
    if (n == 0) {
        printf(" ninguno");
    }
    for (int i = 0; i < n; i++) {
        Ticket *t = queue_remove(pendientes);
        printf(i == 0 ? " #%d %s" : ", #%d %s", t->id, t->cliente);
        queue_insert(pendientes, t);
    }
    printf("\n");
}

int main(void) {
    Queue *pendientes = queue_create();
    int atendidos = 0;
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "NUEVO") == 0) {
            int id;
            char cliente[21];
            scanf("%d %20s", &id, cliente);
            queue_insert(pendientes, crearTicket(id, cliente));
        } else if (strcmp(comando, "ATENDER") == 0) {
            Ticket *t = queue_remove(pendientes);
            if (t == NULL) {
                printf("Sin tickets pendientes\n");
            } else {
                printf("Atendido #%d de %s\n", t->id, t->cliente);
                free(t);
                atendidos++;
            }
        } else if (strcmp(comando, "PENDIENTES") == 0) {
            mostrarPendientes(pendientes);
        }
    }

    printf("Atendidos: %d\n", atendidos);
    printf("Pendientes al cierre: %d\n", queue_size(pendientes));

    Ticket *t;
    while ((t = queue_remove(pendientes)) != NULL) {
        free(t);
    }
    queue_destroy(pendientes);
    return 0;
}
```

<!-- explicacion -->
Una cola es justo lo que pide el enunciado: los tickets se atienden en el orden en que llegaron. Cada ticket vive en el heap y la cola guarda su dirección, así que mostrar los pendientes los saca y los vuelve a encolar sin copiarlos.

En la segunda parte llegan las prioridades, y una sola cola ya no alcanza.
