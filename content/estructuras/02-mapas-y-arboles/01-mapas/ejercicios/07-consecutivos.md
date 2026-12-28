---
title: La racha de consecutivos
difficulty: media
minutes: 25
tags:
  - map.h
  - conjuntos
  - complejidad
summary: Encuentra la racha más larga de valores consecutivos entre datos desordenados, en tiempo lineal.
hints:
  - Guarda todos los valores en un conjunto. Así puedes preguntar en tiempo constante si x + 1 está.
  - text: Un valor x empieza una racha solo si x - 1 no está. Cuenta hacia arriba solo desde esos valores, y cada valor se visita a lo más dos veces.
    after: 2
  - text: Recorre las claves del conjunto, no el arreglo, para no contar varias veces la misma racha si un valor se repite.
    after: 3
tests:
  - in: 10 15 3
    out: |
      Datos: 7 1 3 13 11 7 5 6 3 11
      Racha: largo 3 desde 5
  - in: 8 12 5
    out: |
      Datos: 8 10 7 3 4 0 10 2
      Racha: largo 3 desde 2
  - in: 1 5 9
    hidden: true
    out: |
      Datos: 4
      Racha: largo 1 desde 4
  - in: 10 20 7
    hidden: true
    out: |
      Datos: 17 15 8 13 0 0 12 12 2 9
      Racha: largo 2 desde 8
  - in: 200000 1000000 41
    hidden: true
    out: |
      Racha: largo 8 desde 27941
  - in: 200000 250000 77
    hidden: true
    out: |
      Racha: largo 22 desde 183717
---

Dados `n` enteros en cualquier orden, encuentra la **racha** más larga de valores consecutivos que aparecen entre ellos, aunque no estén juntos en el arreglo. Por ejemplo, entre `100 4 200 1 3 2` la racha más larga es `1 2 3 4`, de largo 4.

Los datos los genera la plantilla: lee `n`, `m` y una semilla, y cada valor está entre 0 y `m - 1`. Muestra el largo de la racha más larga y el valor donde empieza; si hay empate, la que empieza en el menor valor.

Con la entrada `10 15 3`, la salida es:

```output
Datos: 7 1 3 13 11 7 5 6 3 11
Racha: largo 3 desde 5
```

`n` llega a 200000: comparar cada valor con todos los demás no alcanza.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "map.h"

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int main(void) {
    int n, m;
    scanf("%d %d %u", &n, &m, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % m;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }

    int largo = 0, desde = 0;

    printf("Racha: largo %d desde %d\n", largo, desde);
    free(a);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include "map.h"

unsigned int semilla;

int siguiente(void) {
    semilla = semilla * 1103515245u + 12345u;
    return (int) (semilla >> 8);
}

int main(void) {
    int n, m;
    scanf("%d %d %u", &n, &m, &semilla);
    int *a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        a[i] = siguiente() % m;
    }
    if (n <= 10) {
        printf("Datos:");
        for (int i = 0; i < n; i++) {
            printf(" %d", a[i]);
        }
        printf("\n");
    }

    Map *valores = map_create(hash_int, equal_int);
    for (int i = 0; i < n; i++) {
        map_insert(valores, &a[i], NULL);
    }

    int largo = 0, desde = 0;
    for (MapPair *par = map_first(valores); par != NULL; par = map_next(valores)) {
        int x = *(int *) par->key;
        int anterior = x - 1;
        if (map_search(valores, &anterior) == NULL) {
            int siguienteValor = x + 1;
            while (map_search(valores, &siguienteValor) != NULL) {
                siguienteValor++;
            }
            int l = siguienteValor - x;
            if (l > largo || (l == largo && x < desde)) {
                largo = l;
                desde = x;
            }
        }
    }

    printf("Racha: largo %d desde %d\n", largo, desde);
    map_destroy(valores);
    free(a);
    return 0;
}
```

<!-- explicacion -->
Con un conjunto, preguntar si un valor está cuesta tiempo constante en promedio. La idea clave es contar solo desde el inicio de cada racha: `x` empieza una racha si `x - 1` no está. Así, cada valor se revisa una vez como posible inicio y otra cuando se cuenta su racha, y el total es O(n).

Recorrer las claves del mapa, y no el arreglo, evita repetir el conteo de una racha cuando su primer valor aparece varias veces. Buscar dentro del recorrido está permitido: lo que no se puede es insertar o eliminar mientras se recorre. Ordenar los datos y recorrerlos también resuelve el problema, en O(n log n).

<!-- pasos -->
1. Pon todos los valores en un conjunto. Los repetidos no importan.
2. Una racha empieza en un valor cuyo anterior no está en el conjunto.
3. Desde cada comienzo, avanza mientras el siguiente esté, y mide el largo.
4. Guarda la más larga. Si hay empate, la que empieza en el valor menor.

<!-- ojo -->
Mide solo desde los comienzos. Si mides desde todos los valores, una racha larga se recorre una y otra vez.

<!-- pregunta -->
```quiz
question: Los datos son 5, 1, 9, 2, 6 y 3. ¿Cuál es la racha más larga?
options:
  - El 5 y el 6
  - El 1, el 2 y el 3
  - El 5, el 6 y el 9
answer: 1
explain: No importa en qué lugar del arreglo estén. Entre el 6 y el 9 faltan valores.
```
