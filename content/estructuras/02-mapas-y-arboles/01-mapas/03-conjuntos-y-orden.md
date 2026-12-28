---
title: Conjuntos y orden
minutes: 12
---

## Un conjunto es un mapa sin valores

Un **conjunto** guarda elementos sin repetir y responde una sola pregunta: ¿está este elemento? Con un mapa basta usar las claves y dejar el valor en `NULL`. Para saber si `x` está, se revisa si `map_search` encuentra algo.

Este programa muestra los números sin repetidos, en el orden en que aparecen:

```c run
#include <stdio.h>
#include "map.h"

int main(void) {
    int datos[] = {4, 8, 4, 15, 8, 16, 23, 4, 42};
    Map *vistos = map_create(hash_int, equal_int);

    printf("Sin repetir:");
    for (int i = 0; i < 9; i++) {
        if (map_search(vistos, &datos[i]) == NULL) {
            map_insert(vistos, &datos[i], NULL);
            printf(" %d", datos[i]);
        }
    }
    printf("\n");
    printf("Distintos: %d\n", map_size(vistos));

    map_destroy(vistos);
    return 0;
}
```

```output
Sin repetir: 4 8 15 16 23 42
Distintos: 6
```

Aquí las claves son direcciones de casillas del arreglo `datos`. A diferencia del error de `&x`, cada casilla tiene su propia dirección y su contenido no cambia, así que sirven como claves mientras el arreglo exista.

```pip
idea: Si la pregunta es «¿ya lo vi?» o «¿está en la otra lista?», piensa en un conjunto.
question: Insertas 4, 8, 4 y 4 en un conjunto vacío. ¿Qué tamaño tiene?
options:
  - "4"
  - "3"
  - "2"
answer: 2
explain: "Los repetidos no se agregan: quedan el 4 y el 8."
```

## Cruzar datos

Con conjuntos se responden preguntas sobre dos colecciones: qué elementos están en las dos, cuáles solo en una. Por ejemplo, los elementos de `a` que también están en `b`:

```c
Map *enB = map_create(hash_int, equal_int);
for (int i = 0; i < m; i++) {
    map_insert(enB, &b[i], NULL);
}
for (int i = 0; i < n; i++) {
    if (map_search(enB, &a[i]) != NULL) {
        printf(" %d", a[i]);
    }
}
```

Con dos ciclos anidados que comparan todo con todo serían `n * m` pasos. Con el conjunto son `n + m` en promedio.

```pip
idea: Arma el conjunto una sola vez y pregunta muchas. Si lo armas de nuevo para cada pregunta, pierdes todo lo que ganaste.
```

```quiz
question: ¿Cómo sabes si x está en un conjunto S hecho con un mapa?
options:
  - Revisando si map_size(S) es mayor que 0.
  - Revisando si map_search(S, &x) es distinto de NULL.
  - Revisando si map_first(S) devuelve x.
  - Insertando x y viendo si map_size(S) cambió.
answer: 1
explain: map_search devuelve el par si la clave está y NULL si no. Insertar y comparar el tamaño también funciona, pero cambia el conjunto, que no es lo que se quiere al preguntar.
```

## Mostrar en orden

El recorrido de un mapa no sigue ningún orden útil. Para mostrar sus claves en orden hay dos caminos:

- **Orden de aparición:** una lista guarda las claves a medida que llegan, como en la lección anterior.
- **Orden alfabético o numérico:** las claves se copian a un arreglo y se ordenan con `qsort`.

```c run
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "map.h"

int compararTextos(const void *a, const void *b) {
    char *x = *(char **) a;
    char *y = *(char **) b;
    return strcmp(x, y);
}

int main(void) {
    char *frutas[] = {"pera", "manzana", "kiwi", "pera", "uva", "kiwi", "durazno"};
    Map *conjunto = map_create(hash_string, equal_string);
    for (int i = 0; i < 7; i++) {
        map_insert(conjunto, frutas[i], NULL);
    }

    int n = map_size(conjunto);
    char **claves = malloc(n * sizeof(char *));
    int k = 0;
    for (MapPair *par = map_first(conjunto); par != NULL; par = map_next(conjunto)) {
        claves[k] = par->key;
        k++;
    }
    qsort(claves, n, sizeof(char *), compararTextos);

    for (int i = 0; i < n; i++) {
        printf("%s\n", claves[i]);
    }
    free(claves);
    map_destroy(conjunto);
    return 0;
}
```

```output
durazno
kiwi
manzana
pera
uva
```

El arreglo guarda punteros a las claves, así que `qsort` ordena punteros: la función de comparación recibe la dirección de cada casilla, un `char **`, y compara los textos a los que apuntan.

Ordenar `k` claves cuesta O(k log k). En el tema de árboles vas a conocer un mapa que mantiene sus claves ordenadas todo el tiempo.

```quiz
question: Un programa recorre un mapa con map_first y map_next y muestra sus claves. ¿En qué orden salen?
options:
  - En el orden en que se insertaron.
  - En orden alfabético.
  - En un orden que depende de cómo el mapa guarda sus datos por dentro.
  - Al revés del orden de inserción.
answer: 2
explain: El mapa reparte sus claves según su hash, y su recorrido sigue ese reparto. Si necesitas un orden, guárdalo tú con una lista u ordena las claves.
```
