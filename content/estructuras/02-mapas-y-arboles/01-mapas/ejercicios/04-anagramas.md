---
title: Grupos de anagramas
difficulty: media
minutes: 25
tags:
  - map.h
  - list.h
  - qsort
summary: Agrupa las palabras que tienen las mismas letras usando como clave sus letras ordenadas.
hints:
  - La firma de una palabra es una copia con sus letras ordenadas con qsort. Todas las palabras de un grupo tienen la misma firma.
  - text: El mapa va de firma a la lista de palabras del grupo. Otra lista guarda las firmas en el orden en que aparecieron.
    after: 2
  - text: Si la firma ya estaba en el mapa, libera la firma recién calculada después de usarla para buscar.
    after: 3
tests:
  - in: amor perro roma saco paro mora cosa ropa ocas
    out: |
      amor roma mora
      perro
      saco cosa ocas
      paro ropa
      Grupos: 4
  - in: |-
      sol
      los
      mar
      ramo
      mora
      arma
    out: |
      sol los
      mar
      ramo mora
      arma
      Grupos: 4
  - in: uno
    hidden: true
    out: |
      uno
      Grupos: 1
  - in: abc bca cab xyz zyx abcd dcba
    hidden: true
    out: |
      abc bca cab
      xyz zyx
      abcd dcba
      Grupos: 3
---

Dos palabras son **anagramas** si tienen las mismas letras en otro orden, como `amor`, `roma` y `mora`. Si ordenas las letras de una palabra obtienes su **firma**, y todas las palabras de un grupo tienen la misma: la firma de las tres es `amor`.

Lee palabras hasta que se acabe la entrada y muestra los grupos de anagramas, uno por línea: los grupos en el orden en que apareció su primera palabra y, dentro de cada grupo, las palabras en el orden de la entrada. Al final muestra cuántos grupos hubo. Las palabras están en minúsculas, tienen hasta 30 letras y no se repiten.

Con la entrada:

```
amor perro roma saco paro mora cosa ropa ocas
```

La salida es:

```output
amor roma mora
perro
saco cosa ocas
paro ropa
Grupos: 4
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "map.h"
#include "list.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    char palabra[31];
    while (scanf("%30s", palabra) == 1) {
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "map.h"
#include "list.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int compararLetras(const void *a, const void *b) {
    return *(const char *) a - *(const char *) b;
}

char *firma(const char *palabra) {
    char *f = copiar(palabra);
    qsort(f, strlen(f), sizeof(char), compararLetras);
    return f;
}

int main(void) {
    Map *grupos = map_create(hash_string, equal_string);
    List *orden = list_create();
    char palabra[31];
    while (scanf("%30s", palabra) == 1) {
        char *f = firma(palabra);
        MapPair *par = map_search(grupos, f);
        List *grupo;
        if (par == NULL) {
            grupo = list_create();
            map_insert(grupos, f, grupo);
            list_pushBack(orden, f);
        } else {
            grupo = par->value;
            free(f);
        }
        list_pushBack(grupo, copiar(palabra));
    }

    for (char *f = list_first(orden); f != NULL; f = list_next(orden)) {
        List *grupo = map_search(grupos, f)->value;
        char *p = list_first(grupo);
        printf("%s", p);
        for (p = list_next(grupo); p != NULL; p = list_next(grupo)) {
            printf(" %s", p);
        }
        printf("\n");
    }
    printf("Grupos: %d\n", map_size(grupos));

    for (MapPair *par = map_first(grupos); par != NULL; par = map_next(grupos)) {
        List *grupo = par->value;
        char *p;
        while ((p = list_popFront(grupo)) != NULL) {
            free(p);
        }
        list_destroy(grupo);
        free(par->key);
    }
    map_destroy(grupos);
    list_destroy(orden);
    return 0;
}
```

<!-- explicacion -->
La firma convierte la pregunta "¿son anagramas?" en "¿tienen la misma clave?", y eso es justo lo que un mapa responde rápido. Ordenar las letras con `qsort` funciona porque una cadena es un arreglo de `char`: se ordenan `strlen(f)` elementos de tamaño `sizeof(char)`.

Desde ahí es el esquema de agrupar: la firma lleva a la lista de su grupo, que se crea la primera vez. Cuando la firma ya estaba, la copia recién calculada solo sirvió para buscar y se libera en el momento.

<!-- pasos -->
1. Arma la firma de cada palabra: una copia con las letras ordenadas.
2. Usa la firma como clave. El valor es la lista de palabras de ese grupo.
3. Si la firma no está, crea una lista vacía, insértala y anota la firma en la lista del orden.
4. En los dos casos, agrega una copia de la palabra a su grupo.
5. Al final recorre las firmas en orden y muestra el grupo de cada una.

<!-- ojo -->
Ordenar las letras cambia el texto. Hazlo en una copia, porque después tienes que mostrar la palabra original.
