---
title: Metro con transbordos
difficulty: dificil
minutes: 40
tags:
  - grafos
  - Dijkstra
  - estados
tests:
  - in: |-
      5 3
      roja 4 Plaza 3 Museo 2 Puerto 4 Mercado
      azul 3 Museo 6 Parque 2 Estadio
      verde 3 Plaza 4 Parque 5 Mercado
      4
      Plaza Estadio
      Puerto Parque
      Museo Torre
      Estadio Estadio
    out: |
      De Plaza a Estadio: 11 minutos
      De Puerto a Parque: 13 minutos
      No existe la estacion Torre
      De Estadio a Estadio: 0 minutos
  - in: |-
      3 2
      unica 3 Norte 4 Centro 6 Sur
      corta 2 Lago 2 Bosque
      3
      Norte Sur
      Sur Lago
      Lago Bosque
    out: |
      De Norte a Sur: 10 minutos
      No hay forma de ir de Sur a Lago
      De Lago a Bosque: 2 minutos
  - in: |-
      4 4
      roja 5 Mirador 1 Cerro 3 Rotonda 6 Teatro 7 Playa
      azul 6 Correo 5 Mercado 9 Museo 6 Feria 9 Plaza 2 Puerto
      verde 3 Rotonda 5 Teatro 8 Mirador
      amarilla 4 Estadio 4 Biblioteca 9 Puerto 7 Hospital
      8
      Biblioteca Puerto
      Cerro Correo
      Playa Hospital
      Hospital Feria
      Feria Plaza
      Teatro Cerro
      Biblioteca Hospital
      Correo Aeropuerto
    hidden: true
    out: |
      De Biblioteca a Puerto: 9 minutos
      No hay forma de ir de Cerro a Correo
      No hay forma de ir de Playa a Hospital
      De Hospital a Feria: 22 minutos
      De Feria a Plaza: 9 minutos
      De Teatro a Cerro: 9 minutos
      De Biblioteca a Hospital: 16 minutos
      No existe la estacion Aeropuerto
  - in: |-
      6 7
      roja 7 Mirador 8 Biblioteca 6 Estadio 9 Catedral 1 Plaza 2 Mercado 2 Vega
      azul 4 Teatro 1 Correo 1 Muelle 1 Terminal
      verde 3 Rotonda 5 Museo 2 Parque
      amarilla 9 Jardin 5 Puerto 4 Rotonda 2 Estadio 7 Museo 8 Biblioteca 3 Playa 4 Terminal 2 Cerro
      morada 7 Feria 8 Mercado 7 Plaza 6 Muelle 7 Playa 1 Catedral 9 Terminal
      naranja 3 Terminal 4 Fuerte 6 Estadio
      gris 5 Biblioteca 1 Catedral 5 Rotonda 4 Feria 3 Museo
      8
      Vega Teatro
      Muelle Puerto
      Rotonda Muelle
      Teatro Jardin
      Estadio Catedral
      Mirador Correo
      Correo Biblioteca
      Estadio Aeropuerto
    hidden: true
    out: |
      De Vega a Teatro: 24 minutos
      De Muelle a Puerto: 29 minutos
      De Rotonda a Muelle: 19 minutos
      De Teatro a Jardin: 36 minutos
      De Estadio a Catedral: 9 minutos
      De Mirador a Correo: 29 minutos
      De Correo a Biblioteca: 15 minutos
      No existe la estacion Aeropuerto
---

Una red de metro tiene `L` líneas. Cada línea recorre varias estaciones en los dos sentidos, y entre cada estación y la siguiente se tarda cierta cantidad de minutos. Una estación puede estar en varias líneas, y cambiarse de línea en una estación, un **transbordo**, toma `T` minutos.

La entrada trae `T` y `L`, y después una línea por cada línea de metro: su nombre, la cantidad `k` de estaciones, y las estaciones con los minutos entre cada una y la siguiente, como `roja 4 Plaza 3 Museo 2 Puerto 4 Mercado`. Ninguna línea pasa dos veces por la misma estación, y en total hay a lo más 2000 pares de estación y línea. Después vienen `q` consultas con dos estaciones.

Para cada consulta, muestra el menor tiempo para ir de la primera estación a la segunda, partiendo en cualquiera de las líneas que pasan por la primera. Si una estación no existe, muestra `No existe la estacion x`, y si no se puede llegar, `No hay forma de ir de x a y`.

Con la entrada:

```
5 3
roja 4 Plaza 3 Museo 2 Puerto 4 Mercado
azul 3 Museo 6 Parque 2 Estadio
verde 3 Plaza 4 Parque 5 Mercado
4
Plaza Estadio
Puerto Parque
Museo Torre
Estadio Estadio
```

La salida es:

```output
De Plaza a Estadio: 11 minutos
De Puerto a Parque: 13 minutos
No existe la estacion Torre
De Estadio a Estadio: 0 minutos
```

De Plaza a Estadio conviene ir por la línea verde hasta Parque, en 4 minutos, transbordar a la azul, en 5, y seguir hasta Estadio, en 2: son 11 minutos. Por la roja hasta Museo serían 3 + 5 + 6 + 2 = 16.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"
#include "map.h"
#include "heap.h"

#define MAX_NODOS 2000
#define INFINITO 1000000000

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    int T, L;
    scanf("%d %d", &T, &L);
    for (int l = 0; l < L; l++) {
        char linea[21];
        int k;
        scanf("%20s %d", linea, &k);
        for (int i = 0; i < k; i++) {
            int minutos = 0;   /* desde la estación anterior de la línea */
            if (i > 0) {
                scanf("%d", &minutos);
            }
            char nombre[31];
            scanf("%30s", nombre);
        }
    }

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        char a[31], b[31];
        scanf("%30s %30s", a, b);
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
#include "heap.h"

#define MAX_NODOS 2000
#define INFINITO 1000000000

/* Cada nodo es una estación dentro de una línea. */
typedef struct {
    int destino;
    int minutos;
} Arista;

typedef struct {
    int nodo;
    int dist;
} Estado;

List *ady[MAX_NODOS];
int totalNodos = 0;

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

void agregarArista(int u, int v, int minutos) {
    Arista *a = malloc(sizeof(Arista));
    a->destino = v;
    a->minutos = minutos;
    list_pushBack(ady[u], a);
}

void empujar(Heap *cola, int nodo, int dist) {
    Estado *e = malloc(sizeof(Estado));
    e->nodo = nodo;
    e->dist = dist;
    heap_push(cola, e, -dist);
}

/* Menor tiempo desde cualquier nodo de la lista desde hasta cualquiera de la lista hasta. */
int menorTiempo(List *desde, List *hasta) {
    int dist[MAX_NODOS], listo[MAX_NODOS];
    for (int v = 0; v < totalNodos; v++) {
        dist[v] = INFINITO;
        listo[v] = 0;
    }
    Heap *cola = heap_create();
    for (int *nodo = list_first(desde); nodo != NULL; nodo = list_next(desde)) {
        dist[*nodo] = 0;
        empujar(cola, *nodo, 0);
    }
    while (heap_size(cola) > 0) {
        Estado *e = heap_pop(cola);
        int u = e->nodo;
        free(e);
        if (listo[u]) {
            continue;
        }
        listo[u] = 1;
        for (Arista *a = list_first(ady[u]); a != NULL; a = list_next(ady[u])) {
            if (dist[u] + a->minutos < dist[a->destino]) {
                dist[a->destino] = dist[u] + a->minutos;
                empujar(cola, a->destino, dist[a->destino]);
            }
        }
    }
    heap_destroy(cola);
    int mejor = INFINITO;
    for (int *nodo = list_first(hasta); nodo != NULL; nodo = list_next(hasta)) {
        if (dist[*nodo] < mejor) {
            mejor = dist[*nodo];
        }
    }
    return mejor;
}

int main(void) {
    int T, L;
    scanf("%d %d", &T, &L);
    Map *estaciones = map_create(hash_string, equal_string);   /* nombre -> List de nodos */
    for (int l = 0; l < L; l++) {
        char linea[21];
        int k;
        scanf("%20s %d", linea, &k);
        int anterior = -1;
        for (int i = 0; i < k; i++) {
            int minutos = 0;
            if (i > 0) {
                scanf("%d", &minutos);
            }
            char nombre[31];
            scanf("%30s", nombre);
            int nodo = totalNodos;
            totalNodos++;
            ady[nodo] = list_create();
            MapPair *par = map_search(estaciones, nombre);
            List *nodos;
            if (par == NULL) {
                nodos = list_create();
                map_insert(estaciones, copiar(nombre), nodos);
            } else {
                nodos = par->value;
            }
            /* transbordos con las otras líneas que pasan por la estación */
            for (int *otro = list_first(nodos); otro != NULL; otro = list_next(nodos)) {
                agregarArista(nodo, *otro, T);
                agregarArista(*otro, nodo, T);
            }
            int *id = malloc(sizeof(int));
            *id = nodo;
            list_pushBack(nodos, id);
            if (anterior != -1) {
                agregarArista(anterior, nodo, minutos);
                agregarArista(nodo, anterior, minutos);
            }
            anterior = nodo;
        }
    }

    int q;
    scanf("%d", &q);
    for (int i = 0; i < q; i++) {
        char a[31], b[31];
        scanf("%30s %30s", a, b);
        MapPair *pa = map_search(estaciones, a);
        MapPair *pb = map_search(estaciones, b);
        if (pa == NULL) {
            printf("No existe la estacion %s\n", a);
        } else if (pb == NULL) {
            printf("No existe la estacion %s\n", b);
        } else {
            int t = menorTiempo(pa->value, pb->value);
            if (t == INFINITO) {
                printf("No hay forma de ir de %s a %s\n", a, b);
            } else {
                printf("De %s a %s: %d minutos\n", a, b, t);
            }
        }
    }

    for (MapPair *par = map_first(estaciones); par != NULL; par = map_next(estaciones)) {
        List *nodos = par->value;
        for (int *id = list_first(nodos); id != NULL; id = list_next(nodos)) {
            free(id);
        }
        list_destroy(nodos);
        free(par->key);
    }
    map_destroy(estaciones);
    for (int v = 0; v < totalNodos; v++) {
        for (Arista *a = list_first(ady[v]); a != NULL; a = list_next(ady[v])) {
            free(a);
        }
        list_destroy(ady[v]);
    }
    return 0;
}
```

<!-- explicacion -->
Una estación sola no sirve como nodo: llegar a Museo por la línea roja no es lo mismo que llegar por la azul, porque seguir por la azul cuesta un transbordo en un caso y no en el otro. Por eso cada nodo es un par (estación, línea), y hay dos tipos de aristas: las que avanzan por una línea, con sus minutos, y los transbordos entre los nodos de una misma estación, con `T` minutos.

Un mapa lleva de cada nombre a la lista de sus nodos, que sirve para crear los transbordos al leer y para las consultas. Dijkstra parte con todos los nodos de la estación de origen en distancia 0, y la respuesta es la menor distancia entre los nodos de la estación de destino.
