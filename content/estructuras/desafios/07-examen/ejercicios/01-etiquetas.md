---
title: Etiquetas
difficulty: facil
minutes: 20
tags:
  - stack.h
  - pilas
tests:
  - in: |-
      <html> <body> <h1> Hola </h1> <p> texto <b>
      fuerte </b> </p> </body> </html>
    out: |
      Bien anidado (profundidad maxima: 4)
  - in: <lista> <item> uno </item> <item> dos </lista>
    out: |
      Error en </lista>: se esperaba </item>
  - in: texto </p> mas texto
    out: |
      Error en </p>: no hay etiquetas abiertas
  - in: <a> <b> </b> <c> hola
    hidden: true
    out: |
      Falta cerrar <c>
  - in: solo texto sin etiquetas
    hidden: true
    out: |
      Bien anidado (profundidad maxima: 0)
  - in: |-
      <doc> <fila> <ul> <div> <fila> <div> precio </div>
      <li> dato </li> nombre </fila> uno </div> </ul>
      hola </fila> nota </doc>
    hidden: true
    out: |
      Bien anidado (profundidad maxima: 6)
  - in: |-
      <b> <li> <li> <b> nombre precio </b> <nav>
      menu </nav> <fila> dos </fila> </li> <p> fin
      </p> menu </zona> <nav> <nav> <span> uno </span>
      <i> fin texto dos </i> </nav> </nav> hola
      </b>
    hidden: true
    out: |
      Error en </zona>: se esperaba </li>
---

Un documento tiene etiquetas que se abren con `<nombre>` y se cierran con `</nombre>`, y texto entre ellas. Está **bien anidado** si cada etiqueta que se cierra es la última que se abrió y sigue abierta, y si al final no queda ninguna abierta.

La entrada trae el documento con las palabras separadas por espacios, en una o más líneas, hasta que se acaba. Las palabras que no empiezan con `<` son texto y no importan. Muestra el primer error que encuentres:

- Si se cierra una etiqueta distinta de la última abierta: `Error en </x>: se esperaba </y>`.
- Si se cierra una etiqueta sin que haya ninguna abierta: `Error en </x>: no hay etiquetas abiertas`.
- Si al terminar quedan etiquetas abiertas: `Falta cerrar <y>`, con la última que se abrió.

Si no hay errores, muestra `Bien anidado` y la mayor cantidad de etiquetas que estuvieron abiertas a la vez. Usa la pila de `stack.h`.

Con la entrada:

```
<html> <body> <h1> Hola </h1> <p> texto <b>
fuerte </b> </p> </body> </html>
```

La salida es:

```output
Bien anidado (profundidad maxima: 4)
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
    char palabra[30];
    while (scanf("%29s", palabra) == 1) {
        if (palabra[0] != '<') {
            continue;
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

int main(void) {
    Stack *abiertas = stack_create();
    char palabra[30];
    int maxima = 0;
    int error = 0;
    while (!error && scanf("%29s", palabra) == 1) {
        if (palabra[0] != '<') {
            continue;
        }
        if (palabra[1] != '/') {
            stack_push(abiertas, copiar(palabra));
            if (stack_size(abiertas) > maxima) {
                maxima = stack_size(abiertas);
            }
            continue;
        }
        char *ultima = stack_top(abiertas);
        if (ultima == NULL) {
            printf("Error en %s: no hay etiquetas abiertas\n", palabra);
            error = 1;
        } else if (strcmp(ultima + 1, palabra + 2) != 0) {
            printf("Error en %s: se esperaba </%s\n", palabra, ultima + 1);
            error = 1;
        } else {
            free(stack_pop(abiertas));
        }
    }
    if (!error) {
        if (stack_size(abiertas) > 0) {
            printf("Falta cerrar %s\n", (char *) stack_top(abiertas));
        } else {
            printf("Bien anidado (profundidad maxima: %d)\n", maxima);
        }
    }
    while (stack_size(abiertas) > 0) {
        free(stack_pop(abiertas));
    }
    stack_destroy(abiertas);
    return 0;
}
```

<!-- explicacion -->
La pila guarda las etiquetas abiertas, con la última arriba. Al cerrar una etiqueta, basta compararla con el tope: si coincide se saca, y si no, ese es el error. Al final, la pila vacía significa que todo se cerró, y su tamaño máximo es la profundidad.

Para comparar `<p>` con `</p>`, se comparan los textos desde la posición 1 de la que abre y desde la 2 de la que cierra, los dos `p>`. Las etiquetas se copian con `copiar`, porque `palabra` se sobrescribe en cada lectura.
