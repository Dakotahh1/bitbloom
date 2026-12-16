---
title: Grados de separación
difficulty: media
minutes: 20
tags:
  - grafos
  - BFS
  - map.h
tests:
  - in: |-
      7
      ana beto
      beto carla
      carla dani
      ana elena
      elena dani
      fede gabi
      beto hugo
      4
      ana dani
      hugo dani
      ana fede
      zoe ana
    out: |
      ana y dani: 2 grados
      hugo y dani: 3 grados
      ana y fede: sin conexion
      zoe y ana: sin conexion
  - in: |-
      1
      ana beto
      3
      ana ana
      beto ana
      ana carla
    out: |
      ana y ana: 0 grados
      beto y ana: 1 grados
      ana y carla: sin conexion
  - in: |-
      15
      sergio dani
      vale sergio
      gabi ines
      luis sergio
      luis marta
      vale pablo
      olga vale
      marta pablo
      olga juan
      dani vale
      dani beto
      vale rosa
      beto zoe
      rosa ximena
      dani olga
      6
      marta vale
      ximena gabi
      dani vale
      ximena vale
      sergio gabi
      sergio luis
    hidden: true
    out: |
      marta y vale: 2 grados
      ximena y gabi: sin conexion
      dani y vale: 1 grados
      ximena y vale: 2 grados
      sergio y gabi: sin conexion
      sergio y luis: 1 grados
  - in: |-
      30
      ines fede
      zoe luis
      vale gabi
      hugo beto
      zoe ulises
      dani ulises
      sergio rosa
      marta elena
      yoel marta
      nico vale
      ximena karen
      pablo ana
      ines walter
      yoel ximena
      hugo yoel
      marta olga
      ximena ines
      olga ulises
      hugo tere
      walter ximena
      fede luis
      hugo ulises
      fede gabi
      pablo hugo
      vale ximena
      sergio pablo
      walter carla
      ines luis
      beto fede
      luis dani
      9
      ines luis
      luis walter
      fede luis
      olga yoel
      hugo ximena
      zoe rosa
      ana yoel
      yoel zoe
      ana quique
    hidden: true
    out: |
      ines y luis: 1 grados
      luis y walter: 2 grados
      fede y luis: 1 grados
      olga y yoel: 2 grados
      hugo y ximena: 2 grados
      zoe y rosa: 5 grados
      ana y yoel: 3 grados
      yoel y zoe: 3 grados
      ana y quique: sin conexion
---

Dos personas están a 1 grado de separación si son amigas, a 2 si no lo son pero tienen un amigo en común, y así. La entrada trae `m` amistades, cada una con dos nombres, y después `q` consultas con dos nombres. Para cada consulta, muestra los grados de separación entre las dos personas, o `sin conexion` si no hay forma de llegar de una a la otra o si alguna no aparece en las amistades. Una persona está a 0 grados de sí misma.

Los nombres son palabras de hasta 20 letras, y no hay amistades repetidas. Usa `map.h` para encontrar a cada persona por su nombre.

Con la entrada:

```
7
ana beto
beto carla
carla dani
ana elena
elena dani
fede gabi
beto hugo
4
ana dani
hugo dani
ana fede
zoe ana
```

La salida es:

```output
ana y dani: 2 grados
hugo y dani: 3 grados
ana y fede: sin conexion
zoe y ana: sin conexion
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"
#include "queue.h"
#include "map.h"

int main(void) {
    int m;
    scanf("%d", &m);
    for (int i = 0; i < m; i++) {
        char x[21], y[21];
        scanf("%20s %20s", x, y);
    }

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        char x[21], y[21];
        scanf("%20s %20s", x, y);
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
#include "queue.h"
#include "map.h"

typedef struct {
    char nombre[21];
    int distancia;
    List *amigos;
} Persona;

Persona *buscarOCrear(Map *personas, List *todas, const char *nombre) {
    MapPair *par = map_search(personas, (void *) nombre);
    if (par != NULL) {
        return par->value;
    }
    Persona *p = malloc(sizeof(Persona));
    strcpy(p->nombre, nombre);
    p->amigos = list_create();
    map_insert(personas, p->nombre, p);
    list_pushBack(todas, p);
    return p;
}

/* Retorna los grados de separación entre a y b, o -1 si no están conectados. */
int grados(List *todas, Persona *a, Persona *b) {
    for (Persona *p = list_first(todas); p != NULL; p = list_next(todas)) {
        p->distancia = -1;
    }
    Queue *cola = queue_create();
    a->distancia = 0;
    queue_insert(cola, a);
    while (queue_size(cola) > 0) {
        Persona *p = queue_remove(cola);
        for (Persona *amigo = list_first(p->amigos); amigo != NULL; amigo = list_next(p->amigos)) {
            if (amigo->distancia == -1) {
                amigo->distancia = p->distancia + 1;
                queue_insert(cola, amigo);
            }
        }
    }
    queue_destroy(cola);
    return b->distancia;
}

int main(void) {
    Map *personas = map_create(hash_string, equal_string);
    List *todas = list_create();
    int m;
    scanf("%d", &m);
    for (int i = 0; i < m; i++) {
        char x[21], y[21];
        scanf("%20s %20s", x, y);
        Persona *a = buscarOCrear(personas, todas, x);
        Persona *b = buscarOCrear(personas, todas, y);
        list_pushBack(a->amigos, b);
        list_pushBack(b->amigos, a);
    }

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        char x[21], y[21];
        scanf("%20s %20s", x, y);
        MapPair *pa = map_search(personas, x);
        MapPair *pb = map_search(personas, y);
        int g = -1;
        if (pa != NULL && pb != NULL) {
            g = grados(todas, pa->value, pb->value);
        }
        if (g == -1) {
            printf("%s y %s: sin conexion\n", x, y);
        } else {
            printf("%s y %s: %d grados\n", x, y, g);
        }
    }

    for (Persona *p = list_first(todas); p != NULL; p = list_next(todas)) {
        list_destroy(p->amigos);
        free(p);
    }
    list_destroy(todas);
    map_destroy(personas);
    return 0;
}
```

<!-- explicacion -->
Las personas son los nodos de un grafo no dirigido, y como tienen nombres en vez de números, un mapa con tabla hash lleva de cada nombre a su `Persona`. Cada persona guarda la lista de sus amigos y su distancia, así que el BFS trabaja directo con punteros a `Persona` y no necesita arreglos numerados.

Antes de cada recorrido, las distancias se reinician recorriendo la lista de todas las personas. Cada consulta cuesta O(n + m).
