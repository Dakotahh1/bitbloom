---
title: Sala de urgencias
difficulty: facil
minutes: 15
tags:
  - heap.h
  - structs
summary: Atiende pacientes por prioridad con la cola con prioridad de heap.h.
hints:
  - Guarda cada Paciente en la cola con heap_push, usando su prioridad como prioridad del montículo.
  - text: ATIENDE es heap_pop y SIGUIENTE es heap_top. Las dos devuelven NULL si la cola está vacía, y con eso sabes cuándo mostrar Nadie espera.
    after: 2
  - text: Libera cada paciente cuando lo atiendes, y al final saca y libera los que quedaron antes de heap_destroy.
    after: 3
tests:
  - in: |-
      LLEGA ana 2
      LLEGA beto 5
      LLEGA carla 3
      SIGUIENTE
      ATIENDE
      LLEGA dani 5
      LLEGA elena 3
      ATIENDE
      ATIENDE
      ATIENDE
      SIGUIENTE
    out: |
      Siguiente: beto
      Atiende a beto (prioridad 5)
      Atiende a dani (prioridad 5)
      Atiende a carla (prioridad 3)
      Atiende a elena (prioridad 3)
      Siguiente: ana
      Esperando al cierre: 1
  - in: |-
      ATIENDE
      SIGUIENTE
      LLEGA zoe 1
    out: |
      Nadie espera
      Nadie espera
      Esperando al cierre: 1
  - in: |-
      LLEGA ana 1
      LLEGA beto 1
      LLEGA carla 2
      LLEGA dani 5
      ATIENDE
      LLEGA elena 5
      LLEGA fede 2
      ATIENDE
      ATIENDE
      SIGUIENTE
      ATIENDE
      LLEGA gabi 4
      ATIENDE
      ATIENDE
      ATIENDE
      ATIENDE
      ATIENDE
    hidden: true
    out: |
      Atiende a dani (prioridad 5)
      Atiende a elena (prioridad 5)
      Atiende a carla (prioridad 2)
      Siguiente: fede
      Atiende a fede (prioridad 2)
      Atiende a gabi (prioridad 4)
      Atiende a ana (prioridad 1)
      Atiende a beto (prioridad 1)
      Nadie espera
      Nadie espera
      Esperando al cierre: 0
---

En una sala de urgencias se atiende primero al paciente más grave, y entre dos igual de graves, al que llegó antes. Usa la cola con prioridad de `heap.h`. Los comandos son:

- `LLEGA nombre prioridad`: llega un paciente con prioridad de 1 a 5, donde 5 es lo más grave.
- `ATIENDE`: atiende al siguiente y muestra `Atiende a nombre (prioridad p)`, o `Nadie espera`.
- `SIGUIENTE`: muestra `Siguiente: nombre` sin atenderlo, o `Nadie espera`.

Al final, muestra cuántos pacientes quedaron esperando.

Con la entrada:

```
LLEGA ana 2
LLEGA beto 5
LLEGA carla 3
SIGUIENTE
ATIENDE
LLEGA dani 5
LLEGA elena 3
ATIENDE
ATIENDE
ATIENDE
SIGUIENTE
```

La salida es:

```output
Siguiente: beto
Atiende a beto (prioridad 5)
Atiende a dani (prioridad 5)
Atiende a carla (prioridad 3)
Atiende a elena (prioridad 3)
Siguiente: ana
Esperando al cierre: 1
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "heap.h"

typedef struct {
    char nombre[21];
    int prioridad;
} Paciente;

int main(void) {
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "LLEGA") == 0) {
            Paciente *p = malloc(sizeof(Paciente));
            scanf("%20s %d", p->nombre, &p->prioridad);
        } else if (strcmp(comando, "ATIENDE") == 0) {

        } else if (strcmp(comando, "SIGUIENTE") == 0) {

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
#include "heap.h"

typedef struct {
    char nombre[21];
    int prioridad;
} Paciente;

int main(void) {
    Heap *sala = heap_create();
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "LLEGA") == 0) {
            Paciente *p = malloc(sizeof(Paciente));
            scanf("%20s %d", p->nombre, &p->prioridad);
            heap_push(sala, p, p->prioridad);
        } else if (strcmp(comando, "ATIENDE") == 0) {
            Paciente *p = heap_pop(sala);
            if (p == NULL) {
                printf("Nadie espera\n");
            } else {
                printf("Atiende a %s (prioridad %d)\n", p->nombre, p->prioridad);
                free(p);
            }
        } else if (strcmp(comando, "SIGUIENTE") == 0) {
            Paciente *p = heap_top(sala);
            if (p == NULL) {
                printf("Nadie espera\n");
            } else {
                printf("Siguiente: %s\n", p->nombre);
            }
        }
    }
    printf("Esperando al cierre: %d\n", heap_size(sala));
    while (heap_size(sala) > 0) {
        free(heap_pop(sala));
    }
    heap_destroy(sala);
    return 0;
}
```

<!-- explicacion -->
La cola con prioridad hace todo el trabajo: `heap_push` ubica al paciente según su prioridad, y `heap_pop` entrega siempre al más grave. Como `heap.h` desempata por orden de llegada, beto sale antes que dani aunque los dos tengan prioridad 5.

Los pacientes se piden con `malloc` porque la cola guarda punteros: si se guardara la dirección de una variable local, todos los punteros apuntarían al mismo lugar.

<!-- pasos -->
1. Crea la cola con prioridad antes de leer los comandos.
2. Cuando llega alguien, agrégalo con su gravedad como prioridad.
3. Al atender, sácalo. Si no había nadie, avisa. Si había, muéstralo y libéralo.
4. Para ver al siguiente, míralo sin sacarlo.
5. Al final muestra cuántos quedan y libera a los que siguen esperando.

<!-- ojo -->
No tienes que resolver los empates: la cola ya entrega primero al que llegó antes.
