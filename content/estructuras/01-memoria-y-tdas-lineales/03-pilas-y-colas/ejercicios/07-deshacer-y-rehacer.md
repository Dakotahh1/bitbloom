---
title: Deshacer y rehacer
difficulty: media
minutes: 20
tags:
  - stack.h
  - cadenas
summary: Programa el deshacer y rehacer de un editor con dos pilas.
hints:
  - ESCRIBIR apila una copia de la palabra en hechos y vacía deshechos, liberando cada palabra que saques de ahí.
  - text: DESHACER pasa el tope de hechos a deshechos, y REHACER lo devuelve. Si la pila de origen está vacía, muestra el mensaje.
    after: 2
  - text: Para MOSTRAR del fondo al tope, vacía hechos en una pila auxiliar y devuelve cada palabra a hechos mientras la escribes.
    after: 3
tests:
  - in: |-
      ESCRIBIR hola
      ESCRIBIR mundo
      ESCRIBIR cruel
      MOSTRAR
      DESHACER
      MOSTRAR
      REHACER
      MOSTRAR
      DESHACER
      DESHACER
      ESCRIBIR feliz
      REHACER
      MOSTRAR
    out: |
      hola mundo cruel
      hola mundo
      hola mundo cruel
      Nada que rehacer
      hola feliz
  - in: |-
      DESHACER
      MOSTRAR
      ESCRIBIR a
      DESHACER
      MOSTRAR
      REHACER
      MOSTRAR
    out: |
      Nada que deshacer
      (vacio)
      (vacio)
      a
  - in: |-
      ESCRIBIR uno
      ESCRIBIR dos
      ESCRIBIR tres
      DESHACER
      DESHACER
      DESHACER
      DESHACER
      REHACER
      REHACER
      MOSTRAR
      ESCRIBIR cuatro
      REHACER
      MOSTRAR
    hidden: true
    out: |
      Nada que deshacer
      uno dos
      Nada que rehacer
      uno dos cuatro
---

Un editor muy simple trabaja con palabras. Lee comandos hasta que se acabe la entrada:

| Comando            | Qué hace                                                                    |
| ------------------ | --------------------------------------------------------------------------- |
| `ESCRIBIR palabra` | Agrega la palabra al final del texto.                                       |
| `DESHACER`         | Quita la última palabra escrita. Sin nada que quitar, muestra `Nada que deshacer`. |
| `REHACER`          | Vuelve a poner la última palabra quitada. Si no hay, muestra `Nada que rehacer`.   |
| `MOSTRAR`          | Muestra el texto con las palabras separadas por un espacio, o `(vacio)`.     |

Como en la lección, usa dos pilas: `hechos` y `deshechos`. Escribir algo nuevo vacía `deshechos`. Las palabras tienen hasta 20 letras.

Con la entrada:

```
ESCRIBIR hola
ESCRIBIR mundo
ESCRIBIR cruel
MOSTRAR
DESHACER
MOSTRAR
REHACER
MOSTRAR
DESHACER
DESHACER
ESCRIBIR feliz
REHACER
MOSTRAR
```

La salida es:

```output
hola mundo cruel
hola mundo
hola mundo cruel
Nada que rehacer
hola feliz
```

<!-- plantilla -->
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

int main(void) {
    Stack *hechos = stack_create();
    Stack *deshechos = stack_create();
    char comando[20], palabra[21];
    while (scanf("%19s", comando) == 1) {
    }

    stack_destroy(hechos);
    stack_destroy(deshechos);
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

void mostrar(Stack *hechos) {
    if (stack_size(hechos) == 0) {
        printf("(vacio)\n");
        return;
    }
    Stack *aux = stack_create();
    while (stack_size(hechos) > 0) {
        stack_push(aux, stack_pop(hechos));
    }
    int primera = 1;
    while (stack_size(aux) > 0) {
        char *p = stack_pop(aux);
        printf(primera ? "%s" : " %s", p);
        primera = 0;
        stack_push(hechos, p);
    }
    printf("\n");
    stack_destroy(aux);
}

int main(void) {
    Stack *hechos = stack_create();
    Stack *deshechos = stack_create();
    char comando[20], palabra[21];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "ESCRIBIR") == 0) {
            scanf("%20s", palabra);
            stack_push(hechos, copiar(palabra));
            vaciar(deshechos);
        } else if (strcmp(comando, "DESHACER") == 0) {
            if (stack_size(hechos) == 0) {
                printf("Nada que deshacer\n");
            } else {
                stack_push(deshechos, stack_pop(hechos));
            }
        } else if (strcmp(comando, "REHACER") == 0) {
            if (stack_size(deshechos) == 0) {
                printf("Nada que rehacer\n");
            } else {
                stack_push(hechos, stack_pop(deshechos));
            }
        } else if (strcmp(comando, "MOSTRAR") == 0) {
            mostrar(hechos);
        }
    }

    vaciar(hechos);
    vaciar(deshechos);
    stack_destroy(hechos);
    stack_destroy(deshechos);
    return 0;
}
```

<!-- explicacion -->
Cada palabra existe una sola vez en el heap y va pasando de una pila a otra. Solo se libera cuando ya nadie la puede recuperar: al escribir algo nuevo, las palabras de `deshechos` se descartan, y al final se libera lo que quede en las dos pilas.

`mostrar` necesita el texto del fondo al tope, que es el orden en que se escribió. La pila auxiliar lo invierte una vez y, al devolver cada palabra a `hechos`, la deja tal como estaba.

<!-- pasos -->
1. Al escribir, apila una copia de la palabra en la primera pila y vacía la segunda.
2. Deshacer mueve el tope de la primera a la segunda, y rehacer, al revés. Si no hay nada que mover, muestra el mensaje.
3. Para mostrar, pasa todo a una pila auxiliar.
4. Devuelve las palabras de a una: de la auxiliar salen en orden, y ahí las muestras.

<!-- ojo -->
Mostrar el texto no puede cambiarlo: al terminar, la pila tiene que estar igual que antes.
