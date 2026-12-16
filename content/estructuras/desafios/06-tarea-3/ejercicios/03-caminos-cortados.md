---
title: 'Parte 3: caminos cortados'
difficulty: dificil
minutes: 60
tags:
  - grafos
  - DFS
  - componentes
summary: Agrega cierres y aperturas de caminos, y cuenta las zonas que quedan conectadas.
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
      CAMINO Delta Estero 15
      ZONAS
      CIERRA Bosque Cumbre
      RUTA Alamo Delta
      VECINAS Bosque
      CIERRA Cumbre Delta
      ZONAS
      SALTOS Alamo Estero
      CIERRA Cumbre Delta
      ABRE Cumbre Delta
      CIERRA Alamo Delta
      RUTA Alamo Estero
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
      Camino agregado: Delta - Estero (15 km)
      Zonas: 1
      Camino cerrado: Bosque - Cumbre
      Ruta de Alamo a Delta: Alamo -> Cumbre -> Delta (110 km)
      Vecinas de Bosque: Alamo (40 km), Cumbre (25 km, cerrado)
      Camino cerrado: Cumbre - Delta
      Zonas: 2
      No hay ruta entre Alamo y Estero
      El camino Cumbre - Delta ya esta cerrado
      Camino abierto: Cumbre - Delta
      No hay un camino entre Alamo y Delta
      Ruta de Alamo a Estero: Alamo -> Cumbre -> Delta -> Estero (125 km)
      Ciudades: 5, caminos: 5 (cerrados: 1)
  - in: |-
      CIUDAD Alamo
      CIUDAD Bosque
      ZONAS
      CAMINO Alamo Bosque 5
      ZONAS
      ABRE Alamo Bosque
      CIERRA Bosque Alamo
      VECINAS Alamo
      ZONAS
      RUTA Alamo Bosque
    out: |
      Ciudad agregada: Alamo
      Ciudad agregada: Bosque
      Zonas: 2
      Camino agregado: Alamo - Bosque (5 km)
      Zonas: 1
      El camino Alamo - Bosque ya esta abierto
      Camino cerrado: Bosque - Alamo
      Vecinas de Alamo: Bosque (5 km, cerrado)
      Zonas: 2
      No hay ruta entre Alamo y Bosque
      Ciudades: 2, caminos: 1 (cerrados: 1)
  - in: |-
      CIUDAD Bosque
      CIUDAD Delta
      CIUDAD Cumbre
      CIUDAD Quebrada
      CIUDAD Junco
      CIUDAD Toro
      CIUDAD Faro
      CIUDAD Olivo
      CIUDAD Junco
      CAMINO Quebrada Olivo 185
      CAMINO Cumbre Olivo 50
      CAMINO Toro Cumbre 200
      CAMINO Bosque Delta 140
      CAMINO Cumbre Quebrada 130
      CAMINO Faro Delta 20
      CAMINO Delta Faro 170
      CAMINO Faro Delta 75
      CAMINO Cumbre Delta 135
      CAMINO Delta Toro 55
      CAMINO Bosque Toro 120
      CAMINO Quebrada Toro 85
      CAMINO Faro Bosque 25
      CAMINO Bosque Zona 50
      ZONAS
      ZONAS
      ZONAS
      ZONAS
      SALTOS Bosque Junco
      ZONAS
      CIERRA Bosque Faro
      RUTA Olivo Bosque
      SALTOS Faro Bosque
      RUTA Cumbre Bosque
      CIERRA Delta Toro
      ZONAS
      CIERRA Junco Delta
      ZONAS
    hidden: true
    out: |
      Ciudad agregada: Bosque
      Ciudad agregada: Delta
      Ciudad agregada: Cumbre
      Ciudad agregada: Quebrada
      Ciudad agregada: Junco
      Ciudad agregada: Toro
      Ciudad agregada: Faro
      Ciudad agregada: Olivo
      Ya existe la ciudad Junco
      Camino agregado: Quebrada - Olivo (185 km)
      Camino agregado: Cumbre - Olivo (50 km)
      Camino agregado: Toro - Cumbre (200 km)
      Camino agregado: Bosque - Delta (140 km)
      Camino agregado: Cumbre - Quebrada (130 km)
      Camino agregado: Faro - Delta (20 km)
      Ya hay un camino entre Delta y Faro
      Ya hay un camino entre Faro y Delta
      Camino agregado: Cumbre - Delta (135 km)
      Camino agregado: Delta - Toro (55 km)
      Camino agregado: Bosque - Toro (120 km)
      Camino agregado: Quebrada - Toro (85 km)
      Camino agregado: Faro - Bosque (25 km)
      No existe la ciudad Zona
      Zonas: 2
      Zonas: 2
      Zonas: 2
      Zonas: 2
      No hay ruta entre Bosque y Junco
      Zonas: 2
      Camino cerrado: Bosque - Faro
      Ruta de Olivo a Bosque: Olivo -> Cumbre -> Delta -> Bosque (325 km)
      Saltos de Faro a Bosque: 2
      Ruta de Cumbre a Bosque: Cumbre -> Delta -> Bosque (275 km)
      Camino cerrado: Delta - Toro
      Zonas: 2
      No hay un camino entre Junco y Delta
      Zonas: 2
      Ciudades: 8, caminos: 11 (cerrados: 2)
  - in: |-
      CIUDAD Pradera
      CIUDAD Delta
      CIUDAD Estero
      CIUDAD Bosque
      CIUDAD Junco
      CIUDAD Ribera
      CIUDAD Alamo
      CIUDAD Olivo
      CIUDAD Faro
      CIUDAD Huerto
      CIUDAD Granja
      CIUDAD Valle
      CIUDAD Laguna
      CIUDAD Isla
      CIUDAD Sauce
      CIUDAD Quebrada
      CIUDAD Huerto
      CAMINO Sauce Faro 145
      CAMINO Granja Delta 175
      CAMINO Delta Valle 185
      CAMINO Junco Estero 65
      CAMINO Junco Faro 165
      CAMINO Alamo Huerto 35
      CAMINO Ribera Isla 120
      CAMINO Alamo Estero 110
      CAMINO Huerto Pradera 145
      CAMINO Delta Alamo 125
      CAMINO Valle Estero 40
      CAMINO Olivo Laguna 20
      CAMINO Valle Alamo 70
      CAMINO Granja Delta 125
      CAMINO Granja Sauce 25
      CAMINO Delta Huerto 10
      CAMINO Delta Estero 185
      CAMINO Valle Pradera 25
      CAMINO Quebrada Estero 130
      CAMINO Huerto Granja 60
      CAMINO Bosque Junco 165
      CAMINO Estero Sauce 90
      CAMINO Quebrada Granja 185
      CAMINO Junco Granja 20
      CAMINO Sauce Alamo 170
      CAMINO Bosque Sauce 75
      CAMINO Quebrada Delta 155
      CAMINO Ribera Sauce 160
      CAMINO Granja Faro 95
      CAMINO Valle Estero 200
      CAMINO Sauce Alamo 165
      CAMINO Sauce Granja 180
      CAMINO Ribera Alamo 130
      CAMINO Huerto Sauce 50
      CAMINO Pradera Zona 50
      ZONAS
      CIERRA Olivo Laguna
      RUTA Quebrada Huerto
      VECINAS Bosque
      CIERRA Laguna Olivo
      ABRE Estero Junco
      RUTA Junco Pradera
      CIERRA Olivo Laguna
      ABRE Laguna Olivo
      RUTA Sauce Granja
      ABRE Pradera Valle
      VECINAS Quebrada
      CIERRA Faro Sauce
      ZONAS
      ABRE Estero Delta
      RUTA Bosque Laguna
      ABRE Delta Junco
      VECINAS Faro
      ZONAS
      ABRE Pradera Valle
      CIERRA Bosque Sauce
      ABRE Junco Bosque
      CIERRA Pradera Valle
      SALTOS Faro Sauce
      CIERRA Huerto Alamo
      CIERRA Bosque Pradera
      SALTOS Alamo Pradera
      ZONAS
      ABRE Huerto Granja
      SALTOS Huerto Sauce
    hidden: true
    out: |
      Ciudad agregada: Pradera
      Ciudad agregada: Delta
      Ciudad agregada: Estero
      Ciudad agregada: Bosque
      Ciudad agregada: Junco
      Ciudad agregada: Ribera
      Ciudad agregada: Alamo
      Ciudad agregada: Olivo
      Ciudad agregada: Faro
      Ciudad agregada: Huerto
      Ciudad agregada: Granja
      Ciudad agregada: Valle
      Ciudad agregada: Laguna
      Ciudad agregada: Isla
      Ciudad agregada: Sauce
      Ciudad agregada: Quebrada
      Ya existe la ciudad Huerto
      Camino agregado: Sauce - Faro (145 km)
      Camino agregado: Granja - Delta (175 km)
      Camino agregado: Delta - Valle (185 km)
      Camino agregado: Junco - Estero (65 km)
      Camino agregado: Junco - Faro (165 km)
      Camino agregado: Alamo - Huerto (35 km)
      Camino agregado: Ribera - Isla (120 km)
      Camino agregado: Alamo - Estero (110 km)
      Camino agregado: Huerto - Pradera (145 km)
      Camino agregado: Delta - Alamo (125 km)
      Camino agregado: Valle - Estero (40 km)
      Camino agregado: Olivo - Laguna (20 km)
      Camino agregado: Valle - Alamo (70 km)
      Ya hay un camino entre Granja y Delta
      Camino agregado: Granja - Sauce (25 km)
      Camino agregado: Delta - Huerto (10 km)
      Camino agregado: Delta - Estero (185 km)
      Camino agregado: Valle - Pradera (25 km)
      Camino agregado: Quebrada - Estero (130 km)
      Camino agregado: Huerto - Granja (60 km)
      Camino agregado: Bosque - Junco (165 km)
      Camino agregado: Estero - Sauce (90 km)
      Camino agregado: Quebrada - Granja (185 km)
      Camino agregado: Junco - Granja (20 km)
      Camino agregado: Sauce - Alamo (170 km)
      Camino agregado: Bosque - Sauce (75 km)
      Camino agregado: Quebrada - Delta (155 km)
      Camino agregado: Ribera - Sauce (160 km)
      Camino agregado: Granja - Faro (95 km)
      Ya hay un camino entre Valle y Estero
      Ya hay un camino entre Sauce y Alamo
      Ya hay un camino entre Sauce y Granja
      Camino agregado: Ribera - Alamo (130 km)
      Camino agregado: Huerto - Sauce (50 km)
      No existe la ciudad Zona
      Zonas: 2
      Camino cerrado: Olivo - Laguna
      Ruta de Quebrada a Huerto: Quebrada -> Delta -> Huerto (165 km)
      Vecinas de Bosque: Junco (165 km), Sauce (75 km)
      El camino Laguna - Olivo ya esta cerrado
      El camino Estero - Junco ya esta abierto
      Ruta de Junco a Pradera: Junco -> Estero -> Valle -> Pradera (130 km)
      El camino Olivo - Laguna ya esta cerrado
      Camino abierto: Laguna - Olivo
      Ruta de Sauce a Granja: Sauce -> Granja (25 km)
      El camino Pradera - Valle ya esta abierto
      Vecinas de Quebrada: Estero (130 km), Granja (185 km), Delta (155 km)
      Camino cerrado: Faro - Sauce
      Zonas: 2
      El camino Estero - Delta ya esta abierto
      No hay ruta entre Bosque y Laguna
      No hay un camino entre Delta y Junco
      Vecinas de Faro: Sauce (145 km, cerrado), Junco (165 km), Granja (95 km)
      Zonas: 2
      El camino Pradera - Valle ya esta abierto
      Camino cerrado: Bosque - Sauce
      El camino Junco - Bosque ya esta abierto
      Camino cerrado: Pradera - Valle
      Saltos de Faro a Sauce: 2
      Camino cerrado: Huerto - Alamo
      No hay un camino entre Bosque y Pradera
      Saltos de Alamo a Pradera: 3
      Zonas: 2
      El camino Huerto - Granja ya esta abierto
      Saltos de Huerto a Sauce: 1
      Ciudades: 16, caminos: 30 (cerrados: 4)
---

La plantilla es la solución de la parte 2. Ahora los caminos se pueden cerrar, por ejemplo por un derrumbe, y volver a abrir. Agrega tres comandos:

| Comando      | Qué hace                                                                                       |
| ------------ | ---------------------------------------------------------------------------------------------- |
| `CIERRA x y` | Cierra el camino entre `x` y `y` y muestra `Camino cerrado: x - y`. Si ya estaba cerrado, muestra `El camino x - y ya esta cerrado`. |
| `ABRE x y`   | Abre el camino y muestra `Camino abierto: x - y`. Si ya estaba abierto, muestra `El camino x - y ya esta abierto`. |
| `ZONAS`      | Muestra `Zonas: k`, donde `k` es la cantidad de grupos de ciudades unidas entre sí por caminos abiertos. |

Si no hay un camino entre las dos ciudades, `CIERRA` y `ABRE` muestran `No hay un camino entre x y y`. Además, `SALTOS` y `RUTA` ya no pueden usar caminos cerrados, `VECINAS` agrega `, cerrado` después de los kilómetros de cada camino cerrado, y la línea final cuenta también los caminos cerrados.

Un camino se cierra en los dos sentidos. Las ciudades que no existen se avisan igual que antes. Con la entrada:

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
CAMINO Delta Estero 15
ZONAS
CIERRA Bosque Cumbre
RUTA Alamo Delta
VECINAS Bosque
CIERRA Cumbre Delta
ZONAS
SALTOS Alamo Estero
CIERRA Cumbre Delta
ABRE Cumbre Delta
CIERRA Alamo Delta
RUTA Alamo Estero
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
Camino agregado: Delta - Estero (15 km)
Zonas: 1
Camino cerrado: Bosque - Cumbre
Ruta de Alamo a Delta: Alamo -> Cumbre -> Delta (110 km)
Vecinas de Bosque: Alamo (40 km), Cumbre (25 km, cerrado)
Camino cerrado: Cumbre - Delta
Zonas: 2
No hay ruta entre Alamo y Estero
El camino Cumbre - Delta ya esta cerrado
Camino abierto: Cumbre - Delta
No hay un camino entre Alamo y Delta
Ruta de Alamo a Estero: Alamo -> Cumbre -> Delta -> Estero (125 km)
Ciudades: 5, caminos: 5 (cerrados: 1)
```

<!-- plantilla -->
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
    int abierto;   /* 1 si se puede usar, 0 si está cerrado */
} Camino;

Map *porNombre;   /* nombre -> Ciudad */
List *ciudades;   /* todas las ciudades, en el orden en que se agregaron */
int totalCaminos = 0;
int cerrados = 0;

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
    c->abierto = 1;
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
        printf("%s %s (%d km%s)", primero ? "" : ",", c->destino->nombre, c->km, c->abierto ? "" : ", cerrado");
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
            if (c->abierto && c->destino->distancia == -1) {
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
            if (!c->abierto) {
                continue;
            }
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

/* Abre o cierra el camino entre dos ciudades, en los dos sentidos. */
void cambiarCamino(int abrir) {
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
    Camino *ida = buscarCamino(a, b);
    if (ida == NULL) {
        printf("No hay un camino entre %s y %s\n", x, y);
        return;
    }
    if (ida->abierto == abrir) {
        printf("El camino %s - %s ya esta %s\n", x, y, abrir ? "abierto" : "cerrado");
        return;
    }
    Camino *vuelta = buscarCamino(b, a);
    ida->abierto = abrir;
    vuelta->abierto = abrir;
    cerrados += abrir ? -1 : 1;
    printf("Camino %s: %s - %s\n", abrir ? "abierto" : "cerrado", x, y);
}

/* Marca con el número de zona todas las ciudades que alcanza desde c. */
void marcarZona(Ciudad *c, int zona) {
    c->distancia = zona;
    for (Camino *k = list_first(c->caminos); k != NULL; k = list_next(c->caminos)) {
        if (k->abierto && k->destino->distancia == -1) {
            marcarZona(k->destino, zona);
        }
    }
}

void comandoZonas(void) {
    for (Ciudad *c = list_first(ciudades); c != NULL; c = list_next(ciudades)) {
        c->distancia = -1;
    }
    int zonas = 0;
    /* marcarZona no recorre la lista de ciudades, así que este ciclo no se pierde */
    for (Ciudad *c = list_first(ciudades); c != NULL; c = list_next(ciudades)) {
        if (c->distancia == -1) {
            marcarZona(c, zonas);
            zonas++;
        }
    }
    printf("Zonas: %d\n", zonas);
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
        } else if (strcmp(comando, "CIERRA") == 0) {
            cambiarCamino(0);
        } else if (strcmp(comando, "ABRE") == 0) {
            cambiarCamino(1);
        } else if (strcmp(comando, "ZONAS") == 0) {
            comandoZonas();
        }
    }
    printf("Ciudades: %d, caminos: %d (cerrados: %d)\n", list_size(ciudades), totalCaminos, cerrados);
    liberarTodo();
    return 0;
}
```

<!-- explicacion -->
Cada camino se guarda dos veces, así que cerrarlo cambia las dos copias: la de `x` hacia `y` y la de `y` hacia `x`, que `buscarCamino` encuentra igual que en la parte 1. Los recorridos se saltan los caminos cerrados, y por eso `SALTOS` y `RUTA` cambian sin tocar nada más.

`ZONAS` cuenta las componentes conexas con un DFS recursivo que marca cada zona, como en el tema de grafos. Cada consulta recorre todo el mapa en O(n + m).
