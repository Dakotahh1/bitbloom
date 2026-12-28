---
title: Autocompletar
difficulty: media
minutes: 20
tags:
  - map.h
  - mapa ordenado
  - cadenas
summary: Sugiere las palabras que empiezan con un prefijo, usando el mapa ordenado y map_upper_bound.
hints:
  - Guarda las palabras como claves de un mapa ordenado con lower_string. El valor puede ser NULL.
  - text: En orden alfabético, las palabras que empiezan con un prefijo están todas juntas, y la primera es la menor palabra mayor o igual al prefijo. Eso es map_upper_bound.
    after: 2
  - text: Desde ahí, avanza con map_next mientras strncmp(palabra, prefijo, strlen(prefijo)) sea 0.
    after: 3
tests:
  - in: |-
      8
      casa cama camino perro pera cosa carro cielo
      5
      ca pe ci x cam
    out: |
      ca: cama camino carro casa
      pe: pera perro
      ci: cielo
      x: ninguna
      cam: cama camino
  - in: |-
      3
      sol solar soldado
      3
      sol so solda
    out: |
      sol: sol solar soldado
      so: sol solar soldado
      solda: soldado
  - in: |-
      6
      zeta alfa beta gamma delta epsilon
      4
      a z eps omega
    hidden: true
    out: |
      a: alfa
      z: zeta
      eps: epsilon
      omega: ninguna
---

`main` lee `n` palabras distintas en minúsculas y después `q` prefijos. Para cada prefijo, muestra en orden alfabético todas las palabras que empiezan con él, o `ninguna`.

Usa el mapa ordenado de `map.h`: no hace falta revisar todas las palabras en cada consulta.

Con la entrada:

```
8
casa cama camino perro pera cosa carro cielo
5
ca pe ci x cam
```

La salida es:

```output
ca: cama camino carro casa
pe: pera perro
ci: cielo
x: ninguna
cam: cama camino
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "map.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    int n, q;
    char palabra[31];
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%30s", palabra);
    }
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        scanf("%30s", palabra);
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

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    int n, q;
    char palabra[31];
    Map *diccionario = sorted_map_create(lower_string);
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%30s", palabra);
        map_insert(diccionario, copiar(palabra), NULL);
    }

    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        scanf("%30s", palabra);
        int largo = strlen(palabra);
        int encontradas = 0;
        printf("%s:", palabra);
        for (MapPair *par = map_upper_bound(diccionario, palabra);
             par != NULL && strncmp(par->key, palabra, largo) == 0;
             par = map_next(diccionario)) {
            printf(" %s", (char *) par->key);
            encontradas++;
        }
        if (encontradas == 0) {
            printf(" ninguna");
        }
        printf("\n");
    }

    for (MapPair *par = map_first(diccionario); par != NULL; par = map_next(diccionario)) {
        free(par->key);
    }
    map_destroy(diccionario);
    return 0;
}
```

<!-- explicacion -->
En orden alfabético, todas las palabras que empiezan con un prefijo quedan juntas, y ninguna es menor que el prefijo mismo. Por eso `map_upper_bound` lleva directo a la primera, en O(log n), y el recorrido sigue con `map_next` hasta la primera palabra que ya no empieza igual.

Cada consulta cuesta O(log n + k), con k las palabras sugeridas. Con una tabla hash no se podría: el prefijo no es una clave, y las palabras no guardan ningún orden.

<!-- pasos -->
1. Guarda una copia de cada palabra como clave de un mapa ordenado.
2. Para cada prefijo, pide la primera clave que no sea menor que él.
3. Desde ahí avanza en orden mientras la palabra empiece con el prefijo.
4. Cuenta las que muestras. Si no hubo ninguna, dilo.

<!-- ojo -->
Compara solo tantas letras como tiene el prefijo, y no la palabra entera.
