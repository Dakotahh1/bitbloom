---
title: El historial del navegador
difficulty: media
minutes: 25
tags:
  - stack.h
  - list.h
  - cadenas
summary: Programa los botones Atrás y Adelante de un navegador, con las estructuras que elijas.
tests:
  - in: |-
      VISITAR noticias
      VISITAR deportes
      VISITAR futbol
      ATRAS
      ATRAS
      ACTUAL
      ADELANTE
      VISITAR tenis
      ADELANTE
      ACTUAL
    out: |
      Actual: noticias
      No hay adelante
      Actual: tenis
      Historial: inicio noticias deportes [tenis]
  - in: |-
      ATRAS
      ADELANTE
      ACTUAL
      VISITAR correo
      ATRAS
      ATRAS
    out: |
      No hay atras
      No hay adelante
      Actual: inicio
      No hay atras
      Historial: [inicio] correo
  - in: |-
      VISITAR a
      VISITAR b
      VISITAR c
      VISITAR d
      ATRAS
      ATRAS
      ATRAS
      VISITAR x
      ATRAS
      ADELANTE
      ADELANTE
      ACTUAL
    hidden: true
    out: |
      No hay adelante
      Actual: x
      Historial: inicio a [x]
---

Un navegador parte en la página `inicio`. Lee comandos hasta que se acabe la entrada:

| Comando          | Qué hace                                                                                     |
| ---------------- | -------------------------------------------------------------------------------------------- |
| `VISITAR pagina` | Abre la página. Las páginas a las que se podía ir con Adelante se pierden.                   |
| `ATRAS`          | Vuelve a la página anterior. Si no hay, muestra `No hay atras`.                              |
| `ADELANTE`       | Va a la página de la que se volvió. Si no hay, muestra `No hay adelante`.                    |
| `ACTUAL`         | Muestra `Actual: pagina`.                                                                    |

Al final muestra el historial completo, de la página más antigua a la más nueva a la que se puede llegar, con la actual entre corchetes. Las páginas son una palabra de hasta 30 letras.

Con la entrada:

```
VISITAR noticias
VISITAR deportes
VISITAR futbol
ATRAS
ATRAS
ACTUAL
ADELANTE
VISITAR tenis
ADELANTE
ACTUAL
```

La salida es:

```output
Actual: noticias
No hay adelante
Actual: tenis
Historial: inicio noticias deportes [tenis]
```

Usa las estructuras que prefieras de las que conoces.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "stack.h"
#include "list.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    char comando[20], pagina[31];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "VISITAR") == 0) {
            scanf("%30s", pagina);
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
#include "stack.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

void vaciar(Stack *S) {
    char *p;
    while ((p = stack_pop(S)) != NULL) {
        free(p);
    }
}

int main(void) {
    Stack *atras = stack_create();
    Stack *adelante = stack_create();
    char *actual = copiar("inicio");
    char comando[20], pagina[31];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "VISITAR") == 0) {
            scanf("%30s", pagina);
            stack_push(atras, actual);
            actual = copiar(pagina);
            vaciar(adelante);
        } else if (strcmp(comando, "ATRAS") == 0) {
            if (stack_size(atras) == 0) {
                printf("No hay atras\n");
            } else {
                stack_push(adelante, actual);
                actual = stack_pop(atras);
            }
        } else if (strcmp(comando, "ADELANTE") == 0) {
            if (stack_size(adelante) == 0) {
                printf("No hay adelante\n");
            } else {
                stack_push(atras, actual);
                actual = stack_pop(adelante);
            }
        } else if (strcmp(comando, "ACTUAL") == 0) {
            printf("Actual: %s\n", actual);
        }
    }

    /* atras se muestra del fondo al tope: se invierte en una auxiliar. */
    Stack *aux = stack_create();
    while (stack_size(atras) > 0) {
        stack_push(aux, stack_pop(atras));
    }
    printf("Historial:");
    char *p;
    while ((p = stack_pop(aux)) != NULL) {
        printf(" %s", p);
        free(p);
    }
    printf(" [%s]", actual);
    free(actual);
    while ((p = stack_pop(adelante)) != NULL) {
        printf(" %s", p);
        free(p);
    }
    printf("\n");

    stack_destroy(aux);
    stack_destroy(atras);
    stack_destroy(adelante);
    return 0;
}
```

<!-- explicacion -->
Es el mismo esquema de deshacer y rehacer: `atras` guarda las páginas de las que se vino, con la más reciente en el tope, y `adelante` las páginas de las que se volvió. Visitar una página nueva vacía `adelante`, igual que escribir algo nuevo vacía lo que se podía rehacer.

Para el historial final, `atras` se recorre del fondo al tope con una pila auxiliar, y `adelante` directamente, porque su tope es la página más cercana a la actual. También se puede resolver con una lista y su actual: `ATRAS` es retroceder, pero hay que cuidar que `list_prev` desde el primero deja la lista sin actual.
