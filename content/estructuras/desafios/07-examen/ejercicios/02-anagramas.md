---
title: Anagramas
difficulty: media
minutes: 30
tags:
  - map.h
  - list.h
tests:
  - in: |-
      10
      amor
      roma
      perro
      ramo
      mora
      tapa
      pata
      casa
      saco
      sopa
    out: |
      amor roma ramo mora
      tapa pata
      Grupos: 2
  - in: |-
      3
      sol
      luna
      mar
    out: |
      Sin anagramas
  - in: |-
      27
      armo
      pato
      sapo
      rata
      tren
      ramo
      paso
      remo
      topa
      arco
      roma
      luz
      caro
      tara
      posa
      mero
      flor
      amor
      sopa
      tapo
      roca
      sal
      atar
      nieve
      las
      orca
      mora
    hidden: true
    out: |
      armo ramo roma amor mora
      pato topa tapo
      sapo paso posa sopa
      rata tara atar
      remo mero
      arco caro roca orca
      sal las
      Grupos: 7
  - in: |-
      31
      lamina
      palta
      saco
      trama
      animal
      nacer
      mesa
      plata
      cosa
      alterna
      monja
      espada
      crean
      gato
      matar
      caso
      enlatar
      manila
      jamon
      pesada
      salta
      raton
      lluvia
      atlas
      notar
      delira
      cerna
      lidera
      ropa
      paro
      proa
    hidden: true
    out: |
      lamina animal manila
      palta plata
      saco cosa caso
      trama matar
      nacer crean cerna
      alterna enlatar
      monja jamon
      espada pesada
      salta atlas
      raton notar
      delira lidera
      ropa paro proa
      Grupos: 12
---

Dos palabras son **anagramas** si tienen las mismas letras en otro orden, como `amor` y `roma`. La entrada trae `n` y después `n` palabras distintas, en minúsculas y sin tildes, de hasta 20 letras.

Agrupa las palabras que son anagramas entre sí y muestra cada grupo de 2 o más palabras en una línea, con las palabras en el orden de la entrada. Los grupos van en el orden en que apareció su primera palabra. Al final, muestra cuántos grupos hay, o `Sin anagramas` si no hay ninguno.

Usa un mapa con tabla hash. Dos palabras son anagramas si, al ordenar sus letras, quedan iguales.

Con la entrada:

```
10
amor
roma
perro
ramo
mora
tapa
pata
casa
saco
sopa
```

La salida es:

```output
amor roma ramo mora
tapa pata
Grupos: 2
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"
#include "map.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        char palabra[21];
        scanf("%20s", palabra);
    }
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"
#include "map.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int compararLetras(const void *a, const void *b) {
    return *(const char *) a - *(const char *) b;
}

int main(void) {
    int n;
    scanf("%d", &n);
    Map *grupos = map_create(hash_string, equal_string);   /* letras ordenadas -> List de palabras */
    List *orden = list_create();                           /* las claves, en orden de aparición */
    for (int i = 0; i < n; i++) {
        char palabra[21], clave[21];
        scanf("%20s", palabra);
        strcpy(clave, palabra);
        qsort(clave, strlen(clave), sizeof(char), compararLetras);
        MapPair *par = map_search(grupos, clave);
        List *grupo;
        if (par == NULL) {
            char *k = copiar(clave);
            grupo = list_create();
            map_insert(grupos, k, grupo);
            list_pushBack(orden, k);
        } else {
            grupo = par->value;
        }
        list_pushBack(grupo, copiar(palabra));
    }

    int cantidad = 0;
    for (char *k = list_first(orden); k != NULL; k = list_next(orden)) {
        List *grupo = map_search(grupos, k)->value;
        if (list_size(grupo) >= 2) {
            cantidad++;
            int primera = 1;
            for (char *p = list_first(grupo); p != NULL; p = list_next(grupo)) {
                printf(primera ? "%s" : " %s", p);
                primera = 0;
            }
            printf("\n");
        }
    }
    if (cantidad == 0) {
        printf("Sin anagramas\n");
    } else {
        printf("Grupos: %d\n", cantidad);
    }

    for (char *k = list_first(orden); k != NULL; k = list_next(orden)) {
        List *grupo = map_search(grupos, k)->value;
        for (char *p = list_first(grupo); p != NULL; p = list_next(grupo)) {
            free(p);
        }
        list_destroy(grupo);
    }
    for (char *k = list_first(orden); k != NULL; k = list_next(orden)) {
        free(k);
    }
    list_destroy(orden);
    map_destroy(grupos);
    return 0;
}
```

<!-- explicacion -->
La clave de cada palabra son sus letras ordenadas: `amor`, `roma` y `ramo` tienen la clave `amor`, y por eso caen en el mismo grupo del mapa. Cada clave guarda la lista de sus palabras en el orden de la entrada.

Un mapa con tabla hash no recuerda el orden en que se insertaron las claves, así que una lista aparte guarda las claves en orden de aparición, y el reporte la recorre. Con `n` palabras de hasta 20 letras, todo cuesta O(n) en promedio, más el orden de las letras de cada palabra.
