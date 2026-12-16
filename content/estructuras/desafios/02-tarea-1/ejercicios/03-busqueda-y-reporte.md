---
title: 'Parte 3: búsqueda y reporte'
difficulty: dificil
minutes: 40
tags:
  - list.h
  - queue.h
  - structs
summary: Busca tickets por número, cancela pendientes y arma un reporte por prioridad.
hints:
  - Los tickets atendidos ya no se liberan al atenderlos. Agrega un estado al struct y guarda todos los tickets en una lista, que es la dueña de su memoria. Las colas guardan los mismos punteros.
  - text: Para buscar por número, recorre la lista. Para cancelar un pendiente, saca cada ticket de su cola y vuelve a encolar todos menos el cancelado.
    after: 2
  - text: Para el reporte, recorre la lista una vez y cuenta en una matriz de 3 por 3, por prioridad y por estado.
    after: 3
tests:
  - in: |-
      NUEVO 1 ana BAJA
      NUEVO 2 benja ALTA
      NUEVO 3 cata MEDIA
      NUEVO 4 dani ALTA
      ATENDER
      CANCELAR 3
      CANCELAR 2
      CANCELAR 9
      BUSCAR 1
      BUSCAR 2
      BUSCAR 3
      BUSCAR 9
      PENDIENTES
      REPORTE
    out: |
      Atendido #2 de benja (ALTA)
      Cancelado #3
      No se puede cancelar #2
      No se puede cancelar #9
      #1 pendiente (BAJA)
      #2 atendido
      #3 cancelado
      #9 no existe
      ALTA: #4 dani
      MEDIA: ninguno
      BAJA: #1 ana
      ALTA: atendidos 1, pendientes 1, cancelados 0
      MEDIA: atendidos 0, pendientes 0, cancelados 1
      BAJA: atendidos 0, pendientes 1, cancelados 0
      Atendidos: 1
      Pendientes al cierre: 2
  - in: |-
      NUEVO 1 a MEDIA
      NUEVO 2 b MEDIA
      NUEVO 3 c MEDIA
      CANCELAR 2
      PENDIENTES
      ATENDER
      ATENDER
      ATENDER
      CANCELAR 2
      REPORTE
    out: |
      Cancelado #2
      ALTA: ninguno
      MEDIA: #1 a, #3 c
      BAJA: ninguno
      Atendido #1 de a (MEDIA)
      Atendido #3 de c (MEDIA)
      Sin tickets pendientes
      No se puede cancelar #2
      ALTA: atendidos 0, pendientes 0, cancelados 0
      MEDIA: atendidos 2, pendientes 0, cancelados 1
      BAJA: atendidos 0, pendientes 0, cancelados 0
      Atendidos: 2
      Pendientes al cierre: 0
  - in: |-
      REPORTE
      BUSCAR 5
      NUEVO 5 x ALTA
      NUEVO 6 y ALTA
      NUEVO 7 z BAJA
      CANCELAR 5
      CANCELAR 7
      ATENDER
      BUSCAR 5
      BUSCAR 6
      BUSCAR 7
      NUEVO 8 w BAJA
      PENDIENTES
      REPORTE
    hidden: true
    out: |
      ALTA: atendidos 0, pendientes 0, cancelados 0
      MEDIA: atendidos 0, pendientes 0, cancelados 0
      BAJA: atendidos 0, pendientes 0, cancelados 0
      #5 no existe
      Cancelado #5
      Cancelado #7
      Atendido #6 de y (ALTA)
      #5 cancelado
      #6 atendido
      #7 cancelado
      ALTA: ninguno
      MEDIA: ninguno
      BAJA: #8 w
      ALTA: atendidos 1, pendientes 0, cancelados 1
      MEDIA: atendidos 0, pendientes 0, cancelados 0
      BAJA: atendidos 0, pendientes 1, cancelados 1
      Atendidos: 1
      Pendientes al cierre: 1
---

La plantilla es la solución de la parte 2. Agrega tres comandos:

| Comando       | Qué hace                                                                                       |
| ------------- | ---------------------------------------------------------------------------------------------- |
| `BUSCAR id`   | Muestra `#id pendiente (MEDIA)`, `#id atendido`, `#id cancelado` o `#id no existe`.            |
| `CANCELAR id` | Si el ticket está pendiente, lo saca de su fila sin cambiar el orden de los demás y muestra `Cancelado #id`. Si no, muestra `No se puede cancelar #id`. |
| `REPORTE`     | Muestra, para cada prioridad de alta a baja, cuántos tickets hay atendidos, pendientes y cancelados. |

Los números de ticket no se repiten. Lo demás funciona igual que en la parte 2. Con la entrada:

```
NUEVO 1 ana BAJA
NUEVO 2 benja ALTA
NUEVO 3 cata MEDIA
NUEVO 4 dani ALTA
ATENDER
CANCELAR 3
CANCELAR 2
CANCELAR 9
BUSCAR 1
BUSCAR 2
BUSCAR 3
BUSCAR 9
PENDIENTES
REPORTE
```

La salida es:

```output
Atendido #2 de benja (ALTA)
Cancelado #3
No se puede cancelar #2
No se puede cancelar #9
#1 pendiente (BAJA)
#2 atendido
#3 cancelado
#9 no existe
ALTA: #4 dani
MEDIA: ninguno
BAJA: #1 ana
ALTA: atendidos 1, pendientes 1, cancelados 0
MEDIA: atendidos 0, pendientes 0, cancelados 1
BAJA: atendidos 0, pendientes 1, cancelados 0
Atendidos: 1
Pendientes al cierre: 2
```

<!-- plantilla -->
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

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "queue.h"
#include "list.h"

#define NIVELES 3
#define PENDIENTE 0
#define ATENDIDO 1
#define CANCELADO 2

const char *NOMBRES[NIVELES] = {"ALTA", "MEDIA", "BAJA"};

typedef struct {
    int id;
    char cliente[21];
    int prioridad;      /* 0 = ALTA, 1 = MEDIA, 2 = BAJA */
    int estado;
} Ticket;

Ticket *crearTicket(int id, const char *cliente, int prioridad) {
    Ticket *t = malloc(sizeof(Ticket));
    t->id = id;
    strcpy(t->cliente, cliente);
    t->prioridad = prioridad;
    t->estado = PENDIENTE;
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

Ticket *buscar(List *todos, int id) {
    for (Ticket *t = list_first(todos); t != NULL; t = list_next(todos)) {
        if (t->id == id) {
            return t;
        }
    }
    return NULL;
}

/* Saca objetivo de la cola dejando a los demás en su orden. */
void quitarDeCola(Queue *Q, Ticket *objetivo) {
    int n = queue_size(Q);
    for (int i = 0; i < n; i++) {
        Ticket *t = queue_remove(Q);
        if (t != objetivo) {
            queue_insert(Q, t);
        }
    }
}

void reporte(List *todos) {
    int cuenta[NIVELES][3] = {{0}};
    for (Ticket *t = list_first(todos); t != NULL; t = list_next(todos)) {
        cuenta[t->prioridad][t->estado]++;
    }
    for (int p = 0; p < NIVELES; p++) {
        printf("%s: atendidos %d, pendientes %d, cancelados %d\n", NOMBRES[p],
               cuenta[p][ATENDIDO], cuenta[p][PENDIENTE], cuenta[p][CANCELADO]);
    }
}

int main(void) {
    List *todos = list_create();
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
            Ticket *t = crearTicket(id, cliente, p);
            list_pushBack(todos, t);
            queue_insert(colas[p], t);
        } else if (strcmp(comando, "ATENDER") == 0) {
            Ticket *t = NULL;
            for (int p = 0; p < NIVELES && t == NULL; p++) {
                t = queue_remove(colas[p]);
            }
            if (t == NULL) {
                printf("Sin tickets pendientes\n");
            } else {
                printf("Atendido #%d de %s (%s)\n", t->id, t->cliente, NOMBRES[t->prioridad]);
                t->estado = ATENDIDO;
                atendidos++;
            }
        } else if (strcmp(comando, "PENDIENTES") == 0) {
            for (int p = 0; p < NIVELES; p++) {
                mostrarCola(NOMBRES[p], colas[p]);
            }
        } else if (strcmp(comando, "BUSCAR") == 0) {
            int id;
            scanf("%d", &id);
            Ticket *t = buscar(todos, id);
            if (t == NULL) {
                printf("#%d no existe\n", id);
            } else if (t->estado == PENDIENTE) {
                printf("#%d pendiente (%s)\n", id, NOMBRES[t->prioridad]);
            } else if (t->estado == ATENDIDO) {
                printf("#%d atendido\n", id);
            } else {
                printf("#%d cancelado\n", id);
            }
        } else if (strcmp(comando, "CANCELAR") == 0) {
            int id;
            scanf("%d", &id);
            Ticket *t = buscar(todos, id);
            if (t != NULL && t->estado == PENDIENTE) {
                quitarDeCola(colas[t->prioridad], t);
                t->estado = CANCELADO;
                printf("Cancelado #%d\n", id);
            } else {
                printf("No se puede cancelar #%d\n", id);
            }
        } else if (strcmp(comando, "REPORTE") == 0) {
            reporte(todos);
        }
    }

    int pendientes = 0;
    for (int p = 0; p < NIVELES; p++) {
        pendientes += queue_size(colas[p]);
        queue_destroy(colas[p]);
    }
    printf("Atendidos: %d\n", atendidos);
    printf("Pendientes al cierre: %d\n", pendientes);

    Ticket *t;
    while ((t = list_popFront(todos)) != NULL) {
        free(t);
    }
    list_destroy(todos);
    return 0;
}
```

<!-- explicacion -->
El cambio de fondo es quién es dueño de cada ticket. En las partes anteriores, la cola era su único hogar y el ticket se liberaba al atenderlo. Ahora una lista guarda todos los tickets durante todo el programa, y las colas solo guardan direcciones de los que siguen pendientes. Un ticket atendido o cancelado sale de su cola, pero sigue en la lista con su estado.

Cancelar usa solo operaciones de cola: da una vuelta completa sacando cada ticket y volviendo a encolar todos menos el cancelado, que es O(n). Buscar también es O(n), porque recorre la lista. Con miles de tickets eso empieza a pesar, y en el segundo módulo vas a ver mapas que encuentran un ticket por su número sin recorrer nada.
