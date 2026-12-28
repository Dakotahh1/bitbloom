---
title: La fila del banco
difficulty: facil
minutes: 12
tags:
  - queue.h
  - cadenas
summary: Atiende clientes en orden de llegada y muestra la fila sin desarmarla.
hints:
  - Cada nombre necesita su propia copia, porque el arreglo nombre se reutiliza en cada comando. Usa copiar.
  - text: Para mostrar la fila, saca cada nombre y vuelve a insertarlo al final, tantas veces como datos haya. La fila queda igual.
    after: 2
  - text: Al atender a alguien, libera su nombre después de mostrarlo.
    after: 3
tests:
  - in: |-
      LLEGA Ana
      LLEGA Bruno
      FILA
      ATIENDE
      LLEGA Carla
      FILA
      ATIENDE
      ATIENDE
      ATIENDE
      FILA
    out: |
      Fila: Ana Bruno
      Caja: Ana
      Fila: Bruno Carla
      Caja: Bruno
      Caja: Carla
      Fila vacia
      Fila: vacia
      Atendidos: 3
      Esperando: 0
  - in: |-
      FILA
      LLEGA Unico
    out: |
      Fila: vacia
      Atendidos: 0
      Esperando: 1
  - in: |-
      LLEGA A
      LLEGA B
      LLEGA C
      ATIENDE
      LLEGA A
      FILA
      ATIENDE
      FILA
    hidden: true
    out: |
      Caja: A
      Fila: B C A
      Caja: B
      Fila: C A
      Atendidos: 2
      Esperando: 2
---

Simula la fila de una caja. Lee comandos hasta que se acabe la entrada:

| Comando        | Qué hace                                                                  |
| -------------- | ------------------------------------------------------------------------- |
| `LLEGA nombre` | La persona se pone al final de la fila.                                   |
| `ATIENDE`      | Atiende a la primera y muestra `Caja: nombre`, o `Fila vacia` si no hay nadie. |
| `FILA`         | Muestra `Fila:` y los nombres en orden, o `Fila: vacia`.                  |

Al final muestra `Atendidos: k`, con la cantidad de personas atendidas, y `Esperando: m`, con las que quedaron en la fila. Los nombres son una palabra de hasta 20 letras.

Con la entrada:

```
LLEGA Ana
LLEGA Bruno
FILA
ATIENDE
LLEGA Carla
FILA
ATIENDE
ATIENDE
ATIENDE
FILA
```

La salida es:

```output
Fila: Ana Bruno
Caja: Ana
Fila: Bruno Carla
Caja: Bruno
Caja: Carla
Fila vacia
Fila: vacia
Atendidos: 3
Esperando: 0
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "queue.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    Queue *fila = queue_create();
    char comando[20], nombre[21];
    while (scanf("%19s", comando) == 1) {
    }

    queue_destroy(fila);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "queue.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

void mostrarFila(Queue *fila) {
    int n = queue_size(fila);
    printf("Fila:");
    if (n == 0) {
        printf(" vacia");
    }
    for (int i = 0; i < n; i++) {
        char *persona = queue_remove(fila);
        printf(" %s", persona);
        queue_insert(fila, persona);
    }
    printf("\n");
}

int main(void) {
    Queue *fila = queue_create();
    char comando[20], nombre[21];
    int atendidos = 0;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "LLEGA") == 0) {
            scanf("%20s", nombre);
            queue_insert(fila, copiar(nombre));
        } else if (strcmp(comando, "ATIENDE") == 0) {
            char *persona = queue_remove(fila);
            if (persona == NULL) {
                printf("Fila vacia\n");
            } else {
                printf("Caja: %s\n", persona);
                free(persona);
                atendidos++;
            }
        } else if (strcmp(comando, "FILA") == 0) {
            mostrarFila(fila);
        }
    }

    printf("Atendidos: %d\n", atendidos);
    printf("Esperando: %d\n", queue_size(fila));

    char *persona;
    while ((persona = queue_remove(fila)) != NULL) {
        free(persona);
    }
    queue_destroy(fila);
    return 0;
}
```

<!-- explicacion -->
`queue_remove` devuelve `NULL` con la fila vacía, así que `ATIENDE` no necesita preguntar antes por el tamaño.

`mostrarFila` usa la vuelta completa de la lección: guarda el tamaño al comienzo, porque durante el ciclo cada dato sale y vuelve a entrar, y después de `n` vueltas la fila queda en el mismo orden.

<!-- pasos -->
1. Lee un comando a la vez. Solo «LLEGA» trae además un nombre.
2. Cuando llega alguien, guarda una copia de su nombre y agrégala al final.
3. Al atender, saca al primero. Si no había nadie, muestra el mensaje y no lo cuentes.
4. Para mostrar la fila, saca a cada persona y vuelve a ponerla al final, tantas veces como personas hay.
5. Al terminar, muestra los dos totales.

<!-- ojo -->
Todos los nombres se leen en el mismo arreglo, así que la fila necesita una copia de cada uno.
