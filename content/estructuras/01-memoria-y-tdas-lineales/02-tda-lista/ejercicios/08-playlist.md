---
title: La playlist
difficulty: dificil
minutes: 25
tags:
  - list.h
  - cadenas
summary: Maneja una playlist con la canción que suena como el actual de la lista.
hints:
  - La canción que suena es el actual de la lista. SIGUIENTE es list_next y ANTERIOR es list_prev; si devuelven NULL, salta al otro extremo con list_first o list_last.
  - text: list_pushBack no mueve el actual. Si la lista estaba vacía antes de AGREGAR, deja la nueva canción como actual con list_last.
    after: 2
  - text: Para mostrar la lista al final, guarda primero el puntero de la canción que suena; el recorrido mueve el actual. Compara punteros, no textos, para marcarla.
    after: 3
tests:
  - in: |-
      AGREGAR Despacito
      AGREGAR Clocks
      AGREGAR Gracias
      SONANDO
      SIGUIENTE
      SONANDO
      ANTERIOR
      ANTERIOR
      SONANDO
      QUITAR
      SONANDO
    out: |
      Sonando: Despacito
      Sonando: Clocks
      Sonando: Gracias
      Sonando: Despacito
      > Despacito
        Clocks
  - in: |-
      SONANDO
      SIGUIENTE
      QUITAR
      AGREGAR Uno
      QUITAR
      SONANDO
    out: |
      Sonando: nada
      Sonando: nada
      (vacia)
  - in: |-
      AGREGAR A
      AGREGAR B
      AGREGAR C
      ANTERIOR
      QUITAR
      SONANDO
      AGREGAR D
      SIGUIENTE
      SONANDO
      AGREGAR B
    hidden: true
    out: |
      Sonando: A
      Sonando: B
        A
      > B
        D
        B
---

Una playlist guarda canciones en una lista. La canción que suena es **el actual** de la lista. Lee comandos hasta que se acabe la entrada:

| Comando           | Qué hace                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------ |
| `AGREGAR nombre`  | Agrega la canción al final. Si no sonaba ninguna, empieza a sonar esta.                    |
| `SIGUIENTE`       | Pasa a la siguiente. Desde la última, vuelve a la primera.                                 |
| `ANTERIOR`        | Pasa a la anterior. Desde la primera, va a la última.                                      |
| `QUITAR`          | Saca la que suena y pasa a la siguiente (a la primera si era la última).                   |
| `SONANDO`         | Muestra `Sonando: nombre`, o `Sonando: nada` si la lista está vacía.                       |

Al final muestra la playlist en orden, una canción por línea, con `> ` delante de la que suena y dos espacios delante de las demás. Si está vacía, muestra `(vacia)`.

Los nombres son una palabra de hasta 30 letras. Con la entrada:

```
AGREGAR Despacito
AGREGAR Clocks
AGREGAR Gracias
SONANDO
SIGUIENTE
SONANDO
ANTERIOR
ANTERIOR
SONANDO
QUITAR
SONANDO
```

La salida es:

```output
Sonando: Despacito
Sonando: Clocks
Sonando: Gracias
Sonando: Despacito
> Despacito
  Clocks
```

El segundo `ANTERIOR` sale desde la primera canción y llega a la última, `Gracias`. Al quitarla no hay siguiente, así que vuelve a sonar la primera.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    List *playlist = list_create();
    char comando[20], nombre[31];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "AGREGAR") == 0) {
            scanf("%30s", nombre);
        }
    }

    list_destroy(playlist);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    List *playlist = list_create();
    char comando[20], nombre[31];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "AGREGAR") == 0) {
            scanf("%30s", nombre);
            int estabaVacia = list_size(playlist) == 0;
            list_pushBack(playlist, copiar(nombre));
            if (estabaVacia) {
                list_last(playlist);
            }
        } else if (strcmp(comando, "SIGUIENTE") == 0) {
            if (list_current(playlist) != NULL && list_next(playlist) == NULL) {
                list_first(playlist);
            }
        } else if (strcmp(comando, "ANTERIOR") == 0) {
            if (list_current(playlist) != NULL && list_prev(playlist) == NULL) {
                list_last(playlist);
            }
        } else if (strcmp(comando, "QUITAR") == 0) {
            char *quitada = list_popCurrent(playlist);
            if (quitada != NULL) {
                free(quitada);
                if (list_current(playlist) == NULL) {
                    list_first(playlist);
                }
            }
        } else if (strcmp(comando, "SONANDO") == 0) {
            char *actual = list_current(playlist);
            printf("Sonando: %s\n", actual != NULL ? actual : "nada");
        }
    }

    char *sonando = list_current(playlist);
    if (list_size(playlist) == 0) {
        printf("(vacia)\n");
    }
    for (char *c = list_first(playlist); c != NULL; c = list_next(playlist)) {
        printf("%s%s\n", c == sonando ? "> " : "  ", c);
    }

    char *c;
    while ((c = list_popFront(playlist)) != NULL) {
        free(c);
    }
    list_destroy(playlist);
    return 0;
}
```

<!-- explicacion -->
El actual de la lista hace de cabezal de reproducción, y cada comando es una o dos operaciones: avanzar y, si se cayó del borde, saltar al otro extremo. La condición `list_current(playlist) != NULL` evita moverse en una lista vacía.

El listado final es la parte delicada. Recorrer la lista mueve el actual, así que primero se guarda en `sonando` el puntero a la canción que suena. Al recorrer se comparan punteros, no nombres: con dos canciones iguales en la lista, como la `B` del último caso, comparar con `strcmp` marcaría las dos.

<!-- pasos -->
1. Lee un comando a la vez. Solo «AGREGAR» trae además un nombre.
2. Al agregar, guarda una copia del nombre. Si la lista estaba vacía, esa canción queda como actual.
3. Para avanzar o retroceder, si no hay más hacia ese lado, da la vuelta.
4. Al quitar, si no quedó ninguna después, vuelve a la primera.
5. Al final, anota cuál suena antes de recorrer la lista para mostrarla.

<!-- ojo -->
Recorrer la lista para mostrarla también mueve el actual.
