---
title: 'Parte 2: la ruta más corta'
difficulty: media
minutes: 45
tags:
  - grafos
  - Dijkstra
  - heap.h
summary: Agrega la ruta con menos kilómetros entre dos ciudades, con Dijkstra.
tests:
  - in: |-
      CIUDAD Alamo
      CIUDAD Bosque
      CIUDAD Cumbre
      CIUDAD Delta
      CIUDAD Estero
      CAMINO Alamo Bosque 40
      CAMINO Bosque Cumbre 25
      CAMINO Alamo Cumbre 80
      CAMINO Cumbre Delta 30
      SALTOS Alamo Delta
      RUTA Alamo Delta
      RUTA Delta Bosque
      RUTA Alamo Estero
      RUTA Cumbre Cumbre
    out: |
      Ciudad agregada: Alamo
      Ciudad agregada: Bosque
      Ciudad agregada: Cumbre
      Ciudad agregada: Delta
      Ciudad agregada: Estero
      Camino agregado: Alamo - Bosque (40 km)
      Camino agregado: Bosque - Cumbre (25 km)
      Camino agregado: Alamo - Cumbre (80 km)
      Camino agregado: Cumbre - Delta (30 km)
      Saltos de Alamo a Delta: 2
      Ruta de Alamo a Delta: Alamo -> Bosque -> Cumbre -> Delta (95 km)
      Ruta de Delta a Bosque: Delta -> Cumbre -> Bosque (55 km)
      No hay ruta entre Alamo y Estero
      Ruta de Cumbre a Cumbre: Cumbre (0 km)
      Ciudades: 5, caminos: 4
  - in: |-
      CIUDAD Alamo
      CIUDAD Bosque
      RUTA Alamo Bosque
      CAMINO Alamo Bosque 5
      RUTA Bosque Alamo
      RUTA Bosque Zona
    out: |
      Ciudad agregada: Alamo
      Ciudad agregada: Bosque
      No hay ruta entre Alamo y Bosque
      Camino agregado: Alamo - Bosque (5 km)
      Ruta de Bosque a Alamo: Bosque -> Alamo (5 km)
      No existe la ciudad Zona
      Ciudades: 2, caminos: 1
  - in: |-
      CIUDAD Alamo
      CIUDAD Quebrada
      CIUDAD Delta
      CIUDAD Ribera
      CIUDAD Olivo
      CIUDAD Sauce
      CIUDAD Pradera
      CIUDAD Molino
      CIUDAD Alamo
      CAMINO Molino Alamo 145
      CAMINO Alamo Molino 15
      CAMINO Alamo Sauce 120
      CAMINO Molino Ribera 95
      CAMINO Pradera Olivo 30
      CAMINO Ribera Olivo 125
      CAMINO Ribera Olivo 20
      CAMINO Delta Quebrada 185
      CAMINO Ribera Delta 120
      CAMINO Olivo Alamo 180
      CAMINO Quebrada Olivo 70
      CAMINO Sauce Molino 150
      CAMINO Molino Quebrada 45
      CAMINO Alamo Zona 50
      RUTA Molino Sauce
      RUTA Molino Alamo
      VECINAS Molino
      SALTOS Olivo Pradera
      RUTA Olivo Delta
      RUTA Sauce Quebrada
      VECINAS Alamo
      VECINAS Zona
      SALTOS Alamo Ribera
      SALTOS Pradera Quebrada
      SALTOS Olivo Delta
      VECINAS Sauce
      RUTA Molino Quebrada
      RUTA Pradera Quebrada
    hidden: true
    out: |
      Ciudad agregada: Alamo
      Ciudad agregada: Quebrada
      Ciudad agregada: Delta
      Ciudad agregada: Ribera
      Ciudad agregada: Olivo
      Ciudad agregada: Sauce
      Ciudad agregada: Pradera
      Ciudad agregada: Molino
      Ya existe la ciudad Alamo
      Camino agregado: Molino - Alamo (145 km)
      Ya hay un camino entre Alamo y Molino
      Camino agregado: Alamo - Sauce (120 km)
      Camino agregado: Molino - Ribera (95 km)
      Camino agregado: Pradera - Olivo (30 km)
      Camino agregado: Ribera - Olivo (125 km)
      Ya hay un camino entre Ribera y Olivo
      Camino agregado: Delta - Quebrada (185 km)
      Camino agregado: Ribera - Delta (120 km)
      Camino agregado: Olivo - Alamo (180 km)
      Camino agregado: Quebrada - Olivo (70 km)
      Camino agregado: Sauce - Molino (150 km)
      Camino agregado: Molino - Quebrada (45 km)
      No existe la ciudad Zona
      Ruta de Molino a Sauce: Molino -> Sauce (150 km)
      Ruta de Molino a Alamo: Molino -> Alamo (145 km)
      Vecinas de Molino: Alamo (145 km), Ribera (95 km), Sauce (150 km), Quebrada (45 km)
      Saltos de Olivo a Pradera: 1
      Ruta de Olivo a Delta: Olivo -> Ribera -> Delta (245 km)
      Ruta de Sauce a Quebrada: Sauce -> Molino -> Quebrada (195 km)
      Vecinas de Alamo: Molino (145 km), Sauce (120 km), Olivo (180 km)
      No existe la ciudad Zona
      Saltos de Alamo a Ribera: 2
      Saltos de Pradera a Quebrada: 2
      Saltos de Olivo a Delta: 2
      Vecinas de Sauce: Alamo (120 km), Molino (150 km)
      Ruta de Molino a Quebrada: Molino -> Quebrada (45 km)
      Ruta de Pradera a Quebrada: Pradera -> Olivo -> Quebrada (100 km)
      Ciudades: 8, caminos: 11
  - in: |-
      CIUDAD Bosque
      CIUDAD Valle
      CIUDAD Faro
      CIUDAD Alamo
      CIUDAD Molino
      CIUDAD Nogal
      CIUDAD Huerto
      CIUDAD Estero
      CIUDAD Isla
      CIUDAD Olivo
      CIUDAD Quebrada
      CIUDAD Toro
      CIUDAD Pradera
      CIUDAD Delta
      CIUDAD Laguna
      CIUDAD Ribera
      CIUDAD Laguna
      CAMINO Valle Faro 125
      CAMINO Laguna Delta 65
      CAMINO Alamo Pradera 60
      CAMINO Isla Pradera 100
      CAMINO Alamo Toro 125
      CAMINO Isla Bosque 60
      CAMINO Olivo Molino 150
      CAMINO Estero Huerto 90
      CAMINO Quebrada Faro 10
      CAMINO Ribera Delta 65
      CAMINO Valle Pradera 15
      CAMINO Delta Quebrada 130
      CAMINO Huerto Pradera 135
      CAMINO Molino Valle 105
      CAMINO Alamo Delta 115
      CAMINO Olivo Alamo 195
      CAMINO Laguna Ribera 85
      CAMINO Isla Quebrada 135
      CAMINO Alamo Faro 15
      CAMINO Alamo Isla 195
      CAMINO Bosque Faro 105
      CAMINO Delta Valle 150
      CAMINO Isla Olivo 50
      CAMINO Estero Quebrada 175
      CAMINO Molino Pradera 165
      CAMINO Faro Toro 115
      CAMINO Estero Pradera 145
      CAMINO Pradera Huerto 135
      CAMINO Bosque Alamo 75
      CAMINO Valle Olivo 75
      CAMINO Pradera Laguna 145
      CAMINO Bosque Zona 50
      VECINAS Alamo
      SALTOS Toro Olivo
      SALTOS Nogal Molino
      SALTOS Faro Zona
      VECINAS Delta
      RUTA Pradera Molino
      SALTOS Laguna Zona
      RUTA Delta Huerto
      VECINAS Alamo
      SALTOS Olivo Bosque
      VECINAS Olivo
      RUTA Alamo Estero
      SALTOS Delta Zona
      VECINAS Olivo
      RUTA Quebrada Laguna
      RUTA Bosque Molino
      RUTA Toro Valle
      VECINAS Ribera
      RUTA Alamo Toro
      RUTA Valle Laguna
      RUTA Olivo Alamo
      SALTOS Estero Bosque
      RUTA Valle Huerto
      RUTA Toro Olivo
      VECINAS Valle
      VECINAS Estero
      RUTA Olivo Zona
      RUTA Toro Estero
      VECINAS Delta
      RUTA Delta Zona
    hidden: true
    out: |
      Ciudad agregada: Bosque
      Ciudad agregada: Valle
      Ciudad agregada: Faro
      Ciudad agregada: Alamo
      Ciudad agregada: Molino
      Ciudad agregada: Nogal
      Ciudad agregada: Huerto
      Ciudad agregada: Estero
      Ciudad agregada: Isla
      Ciudad agregada: Olivo
      Ciudad agregada: Quebrada
      Ciudad agregada: Toro
      Ciudad agregada: Pradera
      Ciudad agregada: Delta
      Ciudad agregada: Laguna
      Ciudad agregada: Ribera
      Ya existe la ciudad Laguna
      Camino agregado: Valle - Faro (125 km)
      Camino agregado: Laguna - Delta (65 km)
      Camino agregado: Alamo - Pradera (60 km)
      Camino agregado: Isla - Pradera (100 km)
      Camino agregado: Alamo - Toro (125 km)
      Camino agregado: Isla - Bosque (60 km)
      Camino agregado: Olivo - Molino (150 km)
      Camino agregado: Estero - Huerto (90 km)
      Camino agregado: Quebrada - Faro (10 km)
      Camino agregado: Ribera - Delta (65 km)
      Camino agregado: Valle - Pradera (15 km)
      Camino agregado: Delta - Quebrada (130 km)
      Camino agregado: Huerto - Pradera (135 km)
      Camino agregado: Molino - Valle (105 km)
      Camino agregado: Alamo - Delta (115 km)
      Camino agregado: Olivo - Alamo (195 km)
      Camino agregado: Laguna - Ribera (85 km)
      Camino agregado: Isla - Quebrada (135 km)
      Camino agregado: Alamo - Faro (15 km)
      Camino agregado: Alamo - Isla (195 km)
      Camino agregado: Bosque - Faro (105 km)
      Camino agregado: Delta - Valle (150 km)
      Camino agregado: Isla - Olivo (50 km)
      Camino agregado: Estero - Quebrada (175 km)
      Camino agregado: Molino - Pradera (165 km)
      Camino agregado: Faro - Toro (115 km)
      Camino agregado: Estero - Pradera (145 km)
      Ya hay un camino entre Pradera y Huerto
      Camino agregado: Bosque - Alamo (75 km)
      Camino agregado: Valle - Olivo (75 km)
      Camino agregado: Pradera - Laguna (145 km)
      No existe la ciudad Zona
      Vecinas de Alamo: Pradera (60 km), Toro (125 km), Delta (115 km), Olivo (195 km), Faro (15 km), Isla (195 km), Bosque (75 km)
      Saltos de Toro a Olivo: 2
      No hay ruta entre Nogal y Molino
      No existe la ciudad Zona
      Vecinas de Delta: Laguna (65 km), Ribera (65 km), Quebrada (130 km), Alamo (115 km), Valle (150 km)
      Ruta de Pradera a Molino: Pradera -> Valle -> Molino (120 km)
      No existe la ciudad Zona
      Ruta de Delta a Huerto: Delta -> Valle -> Pradera -> Huerto (300 km)
      Vecinas de Alamo: Pradera (60 km), Toro (125 km), Delta (115 km), Olivo (195 km), Faro (15 km), Isla (195 km), Bosque (75 km)
      Saltos de Olivo a Bosque: 2
      Vecinas de Olivo: Molino (150 km), Alamo (195 km), Isla (50 km), Valle (75 km)
      Ruta de Alamo a Estero: Alamo -> Faro -> Quebrada -> Estero (200 km)
      No existe la ciudad Zona
      Vecinas de Olivo: Molino (150 km), Alamo (195 km), Isla (50 km), Valle (75 km)
      Ruta de Quebrada a Laguna: Quebrada -> Delta -> Laguna (195 km)
      Ruta de Bosque a Molino: Bosque -> Alamo -> Pradera -> Valle -> Molino (255 km)
      Ruta de Toro a Valle: Toro -> Alamo -> Pradera -> Valle (200 km)
      Vecinas de Ribera: Delta (65 km), Laguna (85 km)
      Ruta de Alamo a Toro: Alamo -> Toro (125 km)
      Ruta de Valle a Laguna: Valle -> Pradera -> Laguna (160 km)
      Ruta de Olivo a Alamo: Olivo -> Valle -> Pradera -> Alamo (150 km)
      Saltos de Estero a Bosque: 3
      Ruta de Valle a Huerto: Valle -> Pradera -> Huerto (150 km)
      Ruta de Toro a Olivo: Toro -> Alamo -> Pradera -> Valle -> Olivo (275 km)
      Vecinas de Valle: Faro (125 km), Pradera (15 km), Molino (105 km), Delta (150 km), Olivo (75 km)
      Vecinas de Estero: Huerto (90 km), Quebrada (175 km), Pradera (145 km)
      No existe la ciudad Zona
      Ruta de Toro a Estero: Toro -> Faro -> Quebrada -> Estero (300 km)
      Vecinas de Delta: Laguna (65 km), Ribera (65 km), Quebrada (130 km), Alamo (115 km), Valle (150 km)
      No existe la ciudad Zona
      Ciudades: 16, caminos: 30
---

La plantilla es la solución de la parte 1. Agrega un comando:

| Comando    | Qué hace                                                                                       |
| ---------- | ---------------------------------------------------------------------------------------------- |
| `RUTA x y` | Muestra la ruta con menos kilómetros de `x` a `y`, como `Ruta de x a y: x -> ... -> y (km km)`, o `No hay ruta entre x y y`. |

Usa el algoritmo de Dijkstra con la cola con prioridad de `heap.h`. Para armar la ruta, cada ciudad puede guardar desde qué ciudad se llegó a ella. En las pruebas, la ruta con menos kilómetros siempre es única.

Lo demás funciona igual que en la parte 1. Con la entrada:

```
CIUDAD Alamo
CIUDAD Bosque
CIUDAD Cumbre
CIUDAD Delta
CIUDAD Estero
CAMINO Alamo Bosque 40
CAMINO Bosque Cumbre 25
CAMINO Alamo Cumbre 80
CAMINO Cumbre Delta 30
SALTOS Alamo Delta
RUTA Alamo Delta
RUTA Delta Bosque
RUTA Alamo Estero
RUTA Cumbre Cumbre
```

La salida es:

```output
Ciudad agregada: Alamo
Ciudad agregada: Bosque
Ciudad agregada: Cumbre
Ciudad agregada: Delta
Ciudad agregada: Estero
Camino agregado: Alamo - Bosque (40 km)
Camino agregado: Bosque - Cumbre (25 km)
Camino agregado: Alamo - Cumbre (80 km)
Camino agregado: Cumbre - Delta (30 km)
Saltos de Alamo a Delta: 2
Ruta de Alamo a Delta: Alamo -> Bosque -> Cumbre -> Delta (95 km)
Ruta de Delta a Bosque: Delta -> Cumbre -> Bosque (55 km)
No hay ruta entre Alamo y Estero
Ruta de Cumbre a Cumbre: Cumbre (0 km)
Ciudades: 5, caminos: 4
```

La ruta con menos saltos no siempre es la más corta: de Alamo a Delta hay una ruta de 2 caminos, pero la de 3 caminos tiene menos kilómetros.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"
#include "queue.h"
#include "map.h"

typedef struct Ciudad {
    char nombre[31];
    int distancia;   /* la usan los recorridos */
    List *caminos;   /* los Camino que salen de esta ciudad */
} Ciudad;

typedef struct {
    Ciudad *destino;
    int km;
} Camino;

Map *porNombre;   /* nombre -> Ciudad */
List *ciudades;   /* todas las ciudades, en el orden en que se agregaron */
int totalCaminos = 0;

/* Busca la ciudad. Si no existe, muestra el aviso y retorna NULL. */
Ciudad *buscarCiudad(const char *nombre) {
    MapPair *par = map_search(porNombre, (void *) nombre);
    if (par == NULL) {
        printf("No existe la ciudad %s\n", nombre);
        return NULL;
    }
    return par->value;
}

/* Retorna el camino que va de a hasta b, o NULL si no hay. */
Camino *buscarCamino(Ciudad *a, Ciudad *b) {
    for (Camino *c = list_first(a->caminos); c != NULL; c = list_next(a->caminos)) {
        if (c->destino == b) {
            return c;
        }
    }
    return NULL;
}

void agregarCamino(Ciudad *desde, Ciudad *hasta, int km) {
    Camino *c = malloc(sizeof(Camino));
    c->destino = hasta;
    c->km = km;
    list_pushBack(desde->caminos, c);
}

void comandoCiudad(void) {
    char nombre[31];
    scanf("%30s", nombre);
    if (map_search(porNombre, nombre) != NULL) {
        printf("Ya existe la ciudad %s\n", nombre);
        return;
    }
    Ciudad *c = malloc(sizeof(Ciudad));
    strcpy(c->nombre, nombre);
    c->caminos = list_create();
    map_insert(porNombre, c->nombre, c);
    list_pushBack(ciudades, c);
    printf("Ciudad agregada: %s\n", nombre);
}

void comandoCamino(void) {
    char x[31], y[31];
    int km;
    scanf("%30s %30s %d", x, y, &km);
    Ciudad *a = buscarCiudad(x);
    if (a == NULL) {
        return;
    }
    Ciudad *b = buscarCiudad(y);
    if (b == NULL) {
        return;
    }
    if (buscarCamino(a, b) != NULL) {
        printf("Ya hay un camino entre %s y %s\n", x, y);
        return;
    }
    agregarCamino(a, b, km);
    agregarCamino(b, a, km);
    totalCaminos++;
    printf("Camino agregado: %s - %s (%d km)\n", x, y, km);
}

void comandoVecinas(void) {
    char x[31];
    scanf("%30s", x);
    Ciudad *a = buscarCiudad(x);
    if (a == NULL) {
        return;
    }
    if (list_size(a->caminos) == 0) {
        printf("%s no tiene caminos\n", x);
        return;
    }
    printf("Vecinas de %s:", x);
    int primero = 1;
    for (Camino *c = list_first(a->caminos); c != NULL; c = list_next(a->caminos)) {
        printf("%s %s (%d km)", primero ? "" : ",", c->destino->nombre, c->km);
        primero = 0;
    }
    printf("\n");
}

/* Cantidad mínima de caminos para ir de a hasta b, o -1 si no se puede. */
int saltos(Ciudad *a, Ciudad *b) {
    for (Ciudad *c = list_first(ciudades); c != NULL; c = list_next(ciudades)) {
        c->distancia = -1;
    }
    Queue *cola = queue_create();
    a->distancia = 0;
    queue_insert(cola, a);
    while (queue_size(cola) > 0) {
        Ciudad *actual = queue_remove(cola);
        for (Camino *c = list_first(actual->caminos); c != NULL; c = list_next(actual->caminos)) {
            if (c->destino->distancia == -1) {
                c->destino->distancia = actual->distancia + 1;
                queue_insert(cola, c->destino);
            }
        }
    }
    queue_destroy(cola);
    return b->distancia;
}

void comandoSaltos(void) {
    char x[31], y[31];
    scanf("%30s %30s", x, y);
    Ciudad *a = buscarCiudad(x);
    if (a == NULL) {
        return;
    }
    Ciudad *b = buscarCiudad(y);
    if (b == NULL) {
        return;
    }
    int s = saltos(a, b);
    if (s == -1) {
        printf("No hay ruta entre %s y %s\n", x, y);
    } else {
        printf("Saltos de %s a %s: %d\n", x, y, s);
    }
}

void liberarTodo(void) {
    for (Ciudad *c = list_first(ciudades); c != NULL; c = list_next(ciudades)) {
        for (Camino *k = list_first(c->caminos); k != NULL; k = list_next(c->caminos)) {
            free(k);
        }
        list_destroy(c->caminos);
        free(c);
    }
    list_destroy(ciudades);
    map_destroy(porNombre);
}

int main(void) {
    porNombre = map_create(hash_string, equal_string);
    ciudades = list_create();
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "CIUDAD") == 0) {
            comandoCiudad();
        } else if (strcmp(comando, "CAMINO") == 0) {
            comandoCamino();
        } else if (strcmp(comando, "VECINAS") == 0) {
            comandoVecinas();
        } else if (strcmp(comando, "SALTOS") == 0) {
            comandoSaltos();
        }
    }
    printf("Ciudades: %d, caminos: %d\n", list_size(ciudades), totalCaminos);
    liberarTodo();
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
#include "heap.h"

typedef struct Ciudad {
    char nombre[31];
    int distancia;           /* la usan los recorridos */
    int terminada;           /* Dijkstra: 1 si su distancia ya es definitiva */
    struct Ciudad *anterior; /* Dijkstra: ciudad desde donde se llegó */
    List *caminos;           /* los Camino que salen de esta ciudad */
} Ciudad;

typedef struct {
    Ciudad *destino;
    int km;
} Camino;

Map *porNombre;   /* nombre -> Ciudad */
List *ciudades;   /* todas las ciudades, en el orden en que se agregaron */
int totalCaminos = 0;

/* Busca la ciudad. Si no existe, muestra el aviso y retorna NULL. */
Ciudad *buscarCiudad(const char *nombre) {
    MapPair *par = map_search(porNombre, (void *) nombre);
    if (par == NULL) {
        printf("No existe la ciudad %s\n", nombre);
        return NULL;
    }
    return par->value;
}

/* Retorna el camino que va de a hasta b, o NULL si no hay. */
Camino *buscarCamino(Ciudad *a, Ciudad *b) {
    for (Camino *c = list_first(a->caminos); c != NULL; c = list_next(a->caminos)) {
        if (c->destino == b) {
            return c;
        }
    }
    return NULL;
}

void agregarCamino(Ciudad *desde, Ciudad *hasta, int km) {
    Camino *c = malloc(sizeof(Camino));
    c->destino = hasta;
    c->km = km;
    list_pushBack(desde->caminos, c);
}

void comandoCiudad(void) {
    char nombre[31];
    scanf("%30s", nombre);
    if (map_search(porNombre, nombre) != NULL) {
        printf("Ya existe la ciudad %s\n", nombre);
        return;
    }
    Ciudad *c = malloc(sizeof(Ciudad));
    strcpy(c->nombre, nombre);
    c->caminos = list_create();
    map_insert(porNombre, c->nombre, c);
    list_pushBack(ciudades, c);
    printf("Ciudad agregada: %s\n", nombre);
}

void comandoCamino(void) {
    char x[31], y[31];
    int km;
    scanf("%30s %30s %d", x, y, &km);
    Ciudad *a = buscarCiudad(x);
    if (a == NULL) {
        return;
    }
    Ciudad *b = buscarCiudad(y);
    if (b == NULL) {
        return;
    }
    if (buscarCamino(a, b) != NULL) {
        printf("Ya hay un camino entre %s y %s\n", x, y);
        return;
    }
    agregarCamino(a, b, km);
    agregarCamino(b, a, km);
    totalCaminos++;
    printf("Camino agregado: %s - %s (%d km)\n", x, y, km);
}

void comandoVecinas(void) {
    char x[31];
    scanf("%30s", x);
    Ciudad *a = buscarCiudad(x);
    if (a == NULL) {
        return;
    }
    if (list_size(a->caminos) == 0) {
        printf("%s no tiene caminos\n", x);
        return;
    }
    printf("Vecinas de %s:", x);
    int primero = 1;
    for (Camino *c = list_first(a->caminos); c != NULL; c = list_next(a->caminos)) {
        printf("%s %s (%d km)", primero ? "" : ",", c->destino->nombre, c->km);
        primero = 0;
    }
    printf("\n");
}

/* Cantidad mínima de caminos para ir de a hasta b, o -1 si no se puede. */
int saltos(Ciudad *a, Ciudad *b) {
    for (Ciudad *c = list_first(ciudades); c != NULL; c = list_next(ciudades)) {
        c->distancia = -1;
    }
    Queue *cola = queue_create();
    a->distancia = 0;
    queue_insert(cola, a);
    while (queue_size(cola) > 0) {
        Ciudad *actual = queue_remove(cola);
        for (Camino *c = list_first(actual->caminos); c != NULL; c = list_next(actual->caminos)) {
            if (c->destino->distancia == -1) {
                c->destino->distancia = actual->distancia + 1;
                queue_insert(cola, c->destino);
            }
        }
    }
    queue_destroy(cola);
    return b->distancia;
}

void comandoSaltos(void) {
    char x[31], y[31];
    scanf("%30s %30s", x, y);
    Ciudad *a = buscarCiudad(x);
    if (a == NULL) {
        return;
    }
    Ciudad *b = buscarCiudad(y);
    if (b == NULL) {
        return;
    }
    int s = saltos(a, b);
    if (s == -1) {
        printf("No hay ruta entre %s y %s\n", x, y);
    } else {
        printf("Saltos de %s a %s: %d\n", x, y, s);
    }
}

typedef struct {
    Ciudad *ciudad;
    int distancia;
} Estado;

void empujar(Heap *cola, Ciudad *ciudad, int distancia) {
    Estado *e = malloc(sizeof(Estado));
    e->ciudad = ciudad;
    e->distancia = distancia;
    heap_push(cola, e, -distancia);
}

/* Dijkstra desde a: deja en cada ciudad su distancia en km y su anterior. */
void dijkstra(Ciudad *a) {
    for (Ciudad *c = list_first(ciudades); c != NULL; c = list_next(ciudades)) {
        c->distancia = -1;
        c->terminada = 0;
        c->anterior = NULL;
    }
    Heap *cola = heap_create();
    a->distancia = 0;
    empujar(cola, a, 0);
    while (heap_size(cola) > 0) {
        Estado *e = heap_pop(cola);
        Ciudad *actual = e->ciudad;
        free(e);
        if (actual->terminada) {
            continue;
        }
        actual->terminada = 1;
        for (Camino *c = list_first(actual->caminos); c != NULL; c = list_next(actual->caminos)) {
            int nueva = actual->distancia + c->km;
            if (c->destino->distancia == -1 || nueva < c->destino->distancia) {
                c->destino->distancia = nueva;
                c->destino->anterior = actual;
                empujar(cola, c->destino, nueva);
            }
        }
    }
    heap_destroy(cola);
}

void comandoRuta(void) {
    char x[31], y[31];
    scanf("%30s %30s", x, y);
    Ciudad *a = buscarCiudad(x);
    if (a == NULL) {
        return;
    }
    Ciudad *b = buscarCiudad(y);
    if (b == NULL) {
        return;
    }
    dijkstra(a);
    if (b->distancia == -1) {
        printf("No hay ruta entre %s y %s\n", x, y);
        return;
    }
    List *ruta = list_create();
    for (Ciudad *c = b; c != NULL; c = c->anterior) {
        list_pushFront(ruta, c);
    }
    printf("Ruta de %s a %s:", x, y);
    int primero = 1;
    for (Ciudad *c = list_first(ruta); c != NULL; c = list_next(ruta)) {
        printf("%s%s", primero ? " " : " -> ", c->nombre);
        primero = 0;
    }
    printf(" (%d km)\n", b->distancia);
    list_destroy(ruta);
}

void liberarTodo(void) {
    for (Ciudad *c = list_first(ciudades); c != NULL; c = list_next(ciudades)) {
        for (Camino *k = list_first(c->caminos); k != NULL; k = list_next(c->caminos)) {
            free(k);
        }
        list_destroy(c->caminos);
        free(c);
    }
    list_destroy(ciudades);
    map_destroy(porNombre);
}

int main(void) {
    porNombre = map_create(hash_string, equal_string);
    ciudades = list_create();
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "CIUDAD") == 0) {
            comandoCiudad();
        } else if (strcmp(comando, "CAMINO") == 0) {
            comandoCamino();
        } else if (strcmp(comando, "VECINAS") == 0) {
            comandoVecinas();
        } else if (strcmp(comando, "SALTOS") == 0) {
            comandoSaltos();
        } else if (strcmp(comando, "RUTA") == 0) {
            comandoRuta();
        }
    }
    printf("Ciudades: %d, caminos: %d\n", list_size(ciudades), totalCaminos);
    liberarTodo();
    return 0;
}
```

<!-- explicacion -->
Cada ciudad guarda sus datos de Dijkstra: su distancia, si ya está terminada y desde qué ciudad se llegó. La cola guarda Estados con una ciudad y la distancia con que se empujó, y las copias viejas se descartan porque su ciudad ya está terminada.

La ruta se arma siguiendo `anterior` desde el destino hasta el origen. Agregar cada ciudad al principio de una lista la deja en el orden correcto, sin tener que darla vuelta.
