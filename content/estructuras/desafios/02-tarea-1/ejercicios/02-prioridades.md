---
title: 'Parte 2: prioridades'
difficulty: media
minutes: 30
tags:
  - queue.h
  - structs
summary: Atiende los tickets por prioridad y, dentro de cada prioridad, por orden de llegada.
hints:
  - Agrega la prioridad al struct, como un número del 0 (ALTA) al 2 (BAJA). Un arreglo con los nombres, como {"ALTA", "MEDIA", "BAJA"}, sirve para leerla y para mostrarla.
  - text: Usa una cola por prioridad, en un arreglo de tres colas. ATENDER saca de la primera cola que no esté vacía.
    after: 2
  - text: La función que muestra los pendientes puede recibir el nombre de la prioridad y su cola, y llamarse tres veces.
    after: 3
tests:
  - in: |-
      NUEVO 1 ana BAJA
      NUEVO 2 benja ALTA
      NUEVO 3 cata MEDIA
      NUEVO 4 dani ALTA
      PENDIENTES
      ATENDER
      ATENDER
      NUEVO 5 eli ALTA
      ATENDER
      ATENDER
      PENDIENTES
    out: |
      ALTA: #2 benja, #4 dani
      MEDIA: #3 cata
      BAJA: #1 ana
      Atendido #2 de benja (ALTA)
      Atendido #4 de dani (ALTA)
      Atendido #5 de eli (ALTA)
      Atendido #3 de cata (MEDIA)
      ALTA: ninguno
      MEDIA: ninguno
      BAJA: #1 ana
      Atendidos: 4
      Pendientes al cierre: 1
  - in: |-
      ATENDER
      NUEVO 9 fer BAJA
      NUEVO 10 gabi BAJA
      ATENDER
      PENDIENTES
    out: |
      Sin tickets pendientes
      Atendido #9 de fer (BAJA)
      ALTA: ninguno
      MEDIA: ninguno
      BAJA: #10 gabi
      Atendidos: 1
      Pendientes al cierre: 1
  - in: |-
      NUEVO 1 a MEDIA
      NUEVO 2 b MEDIA
      NUEVO 3 c BAJA
      ATENDER
      NUEVO 4 d ALTA
      NUEVO 5 e MEDIA
      ATENDER
      ATENDER
      PENDIENTES
      ATENDER
      ATENDER
      ATENDER
    hidden: true
    out: |
      Atendido #1 de a (MEDIA)
      Atendido #4 de d (ALTA)
      Atendido #2 de b (MEDIA)
      ALTA: ninguno
      MEDIA: #5 e
      BAJA: #3 c
      Atendido #5 de e (MEDIA)
      Atendido #3 de c (BAJA)
      Sin tickets pendientes
      Atendidos: 5
      Pendientes al cierre: 0
---

Ahora cada ticket trae una prioridad: `ALTA`, `MEDIA` o `BAJA`. La plantilla es la solución de la parte 1; cámbiala para que:

- `NUEVO id cliente prioridad` registre el ticket con su prioridad.
- `ATENDER` atienda primero los de prioridad alta, después los de media y al final los de baja. Entre tickets de la misma prioridad, el más antiguo. Ahora muestra también la prioridad: `Atendido #id de cliente (ALTA)`.
- `PENDIENTES` muestre una línea por prioridad, de alta a baja, con sus tickets en orden de llegada o `ninguno`.

Las líneas del final no cambian. Con la entrada:

```
NUEVO 1 ana BAJA
NUEVO 2 benja ALTA
NUEVO 3 cata MEDIA
NUEVO 4 dani ALTA
PENDIENTES
ATENDER
ATENDER
NUEVO 5 eli ALTA
ATENDER
ATENDER
PENDIENTES
```

La salida es:

```output
ALTA: #2 benja, #4 dani
MEDIA: #3 cata
BAJA: #1 ana
Atendido #2 de benja (ALTA)
Atendido #4 de dani (ALTA)
Atendido #5 de eli (ALTA)
Atendido #3 de cata (MEDIA)
ALTA: ninguno
MEDIA: ninguno
BAJA: #1 ana
Atendidos: 4
Pendientes al cierre: 1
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

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "queue.h"

#define NIVELES 3

const char *NOMBRES[NIVELES] = {"ALTA", "MEDIA", "BAJA"};

typedef struct {
    int id;
    char cliente[21];
    int prioridad;      /* 0 = ALTA, 1 = MEDIA, 2 = BAJA */
} Ticket;

Ticket *crearTicket(int id, const char *cliente, int prioridad) {
    Ticket *t = malloc(sizeof(Ticket));
    t->id = id;
    strcpy(t->cliente, cliente);
    t->prioridad = prioridad;
    return t;
}

int prioridadDe(const char *texto) {
    for (int p = 0; p < NIVELES; p++) {
        if (strcmp(texto, NOMBRES[p]) == 0) {
            return p;
        }
    }
    return NIVELES - 1;
}

void mostrarCola(const char *titulo, Queue *Q) {
    int n = queue_size(Q);
    printf("%s:", titulo);
    if (n == 0) {
        printf(" ninguno");
    }
    for (int i = 0; i < n; i++) {
        Ticket *t = queue_remove(Q);
        printf(i == 0 ? " #%d %s" : ", #%d %s", t->id, t->cliente);
        queue_insert(Q, t);
    }
    printf("\n");
}

int main(void) {
    Queue *colas[NIVELES];
    for (int p = 0; p < NIVELES; p++) {
        colas[p] = queue_create();
    }
    int atendidos = 0;
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "NUEVO") == 0) {
            int id;
            char cliente[21], nivel[10];
            scanf("%d %20s %9s", &id, cliente, nivel);
            int p = prioridadDe(nivel);
            queue_insert(colas[p], crearTicket(id, cliente, p));
        } else if (strcmp(comando, "ATENDER") == 0) {
            Ticket *t = NULL;
            for (int p = 0; p < NIVELES && t == NULL; p++) {
                t = queue_remove(colas[p]);
            }
            if (t == NULL) {
                printf("Sin tickets pendientes\n");
            } else {
                printf("Atendido #%d de %s (%s)\n", t->id, t->cliente, NOMBRES[t->prioridad]);
                free(t);
                atendidos++;
            }
        } else if (strcmp(comando, "PENDIENTES") == 0) {
            for (int p = 0; p < NIVELES; p++) {
                mostrarCola(NOMBRES[p], colas[p]);
            }
        }
    }

    int pendientes = 0;
    for (int p = 0; p < NIVELES; p++) {
        pendientes += queue_size(colas[p]);
    }
    printf("Atendidos: %d\n", atendidos);
    printf("Pendientes al cierre: %d\n", pendientes);

    for (int p = 0; p < NIVELES; p++) {
        Ticket *t;
        while ((t = queue_remove(colas[p])) != NULL) {
            free(t);
        }
        queue_destroy(colas[p]);
    }
    return 0;
}
```

<!-- explicacion -->
Tres colas, una por prioridad, resuelven las dos reglas a la vez: el orden entre prioridades lo da el ciclo que revisa las colas de la alta a la baja, y el orden de llegada dentro de cada prioridad lo da cada cola.

Guardar la prioridad como número permite usarla directo como índice del arreglo de colas y del arreglo de nombres. En la tercera parte habrá que encontrar un ticket por su número, y eso las colas no lo permiten por sí solas.
