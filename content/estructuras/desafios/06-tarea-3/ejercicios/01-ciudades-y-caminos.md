---
title: 'Parte 1: ciudades y caminos'
difficulty: facil
minutes: 35
tags:
  - grafos
  - map.h
  - BFS
summary: Arma un mapa de ciudades unidas por caminos y calcula cuántos caminos separan a dos ciudades.
tests:
  - in: |-
      CIUDAD Alamo
      CIUDAD Bosque
      CIUDAD Cumbre
      CIUDAD Delta
      CIUDAD Estero
      CIUDAD Alamo
      CAMINO Alamo Bosque 40
      CAMINO Bosque Cumbre 25
      CAMINO Alamo Cumbre 80
      CAMINO Cumbre Delta 30
      CAMINO Bosque Faro 10
      CAMINO Cumbre Bosque 99
      VECINAS Cumbre
      VECINAS Estero
      SALTOS Alamo Delta
      SALTOS Alamo Estero
    out: |
      Ciudad agregada: Alamo
      Ciudad agregada: Bosque
      Ciudad agregada: Cumbre
      Ciudad agregada: Delta
      Ciudad agregada: Estero
      Ya existe la ciudad Alamo
      Camino agregado: Alamo - Bosque (40 km)
      Camino agregado: Bosque - Cumbre (25 km)
      Camino agregado: Alamo - Cumbre (80 km)
      Camino agregado: Cumbre - Delta (30 km)
      No existe la ciudad Faro
      Ya hay un camino entre Cumbre y Bosque
      Vecinas de Cumbre: Bosque (25 km), Alamo (80 km), Delta (30 km)
      Estero no tiene caminos
      Saltos de Alamo a Delta: 2
      No hay ruta entre Alamo y Estero
      Ciudades: 5, caminos: 4
  - in: |-
      VECINAS Alamo
      CIUDAD Alamo
      SALTOS Alamo Alamo
      VECINAS Alamo
    out: |
      No existe la ciudad Alamo
      Ciudad agregada: Alamo
      Saltos de Alamo a Alamo: 0
      Alamo no tiene caminos
      Ciudades: 1, caminos: 0
  - in: |-
      CIUDAD Isla
      CIUDAD Laguna
      CIUDAD Granja
      CIUDAD Huerto
      CIUDAD Sauce
      CIUDAD Olivo
      CIUDAD Bosque
      CIUDAD Estero
      CIUDAD Estero
      CAMINO Huerto Laguna 185
      CAMINO Isla Bosque 95
      CAMINO Isla Bosque 165
      CAMINO Granja Bosque 70
      CAMINO Bosque Laguna 115
      CAMINO Olivo Isla 35
      CAMINO Sauce Estero 160
      CAMINO Huerto Laguna 70
      CAMINO Laguna Isla 70
      CAMINO Estero Sauce 180
      CAMINO Laguna Isla 75
      CAMINO Olivo Bosque 35
      CAMINO Laguna Sauce 155
      CAMINO Laguna Bosque 180
      CAMINO Laguna Granja 150
      CAMINO Laguna Granja 175
      CAMINO Isla Bosque 135
      CAMINO Huerto Laguna 190
      CAMINO Estero Huerto 50
      CAMINO Isla Zona 50
      SALTOS Isla Zona
      VECINAS Olivo
      SALTOS Laguna Granja
      SALTOS Isla Olivo
      VECINAS Granja
      SALTOS Laguna Isla
      SALTOS Bosque Zona
      SALTOS Granja Bosque
      VECINAS Isla
      VECINAS Laguna
      SALTOS Laguna Bosque
      SALTOS Laguna Bosque
      SALTOS Huerto Bosque
      VECINAS Granja
    hidden: true
    out: |
      Ciudad agregada: Isla
      Ciudad agregada: Laguna
      Ciudad agregada: Granja
      Ciudad agregada: Huerto
      Ciudad agregada: Sauce
      Ciudad agregada: Olivo
      Ciudad agregada: Bosque
      Ciudad agregada: Estero
      Ya existe la ciudad Estero
      Camino agregado: Huerto - Laguna (185 km)
      Camino agregado: Isla - Bosque (95 km)
      Ya hay un camino entre Isla y Bosque
      Camino agregado: Granja - Bosque (70 km)
      Camino agregado: Bosque - Laguna (115 km)
      Camino agregado: Olivo - Isla (35 km)
      Camino agregado: Sauce - Estero (160 km)
      Ya hay un camino entre Huerto y Laguna
      Camino agregado: Laguna - Isla (70 km)
      Ya hay un camino entre Estero y Sauce
      Ya hay un camino entre Laguna y Isla
      Camino agregado: Olivo - Bosque (35 km)
      Camino agregado: Laguna - Sauce (155 km)
      Ya hay un camino entre Laguna y Bosque
      Camino agregado: Laguna - Granja (150 km)
      Ya hay un camino entre Laguna y Granja
      Ya hay un camino entre Isla y Bosque
      Ya hay un camino entre Huerto y Laguna
      Camino agregado: Estero - Huerto (50 km)
      No existe la ciudad Zona
      No existe la ciudad Zona
      Vecinas de Olivo: Isla (35 km), Bosque (35 km)
      Saltos de Laguna a Granja: 1
      Saltos de Isla a Olivo: 1
      Vecinas de Granja: Bosque (70 km), Laguna (150 km)
      Saltos de Laguna a Isla: 1
      No existe la ciudad Zona
      Saltos de Granja a Bosque: 1
      Vecinas de Isla: Bosque (95 km), Olivo (35 km), Laguna (70 km)
      Vecinas de Laguna: Huerto (185 km), Bosque (115 km), Isla (70 km), Sauce (155 km), Granja (150 km)
      Saltos de Laguna a Bosque: 1
      Saltos de Laguna a Bosque: 1
      Saltos de Huerto a Bosque: 2
      Vecinas de Granja: Bosque (70 km), Laguna (150 km)
      Ciudades: 8, caminos: 11
  - in: |-
      CIUDAD Estero
      CIUDAD Alamo
      CIUDAD Bosque
      CIUDAD Huerto
      CIUDAD Nogal
      CIUDAD Junco
      CIUDAD Molino
      CIUDAD Olivo
      CIUDAD Pradera
      CIUDAD Granja
      CIUDAD Ribera
      CIUDAD Isla
      CIUDAD Valle
      CIUDAD Quebrada
      CIUDAD Toro
      CIUDAD Delta
      CIUDAD Quebrada
      CAMINO Granja Pradera 95
      CAMINO Granja Olivo 70
      CAMINO Estero Granja 165
      CAMINO Bosque Estero 15
      CAMINO Nogal Estero 35
      CAMINO Huerto Pradera 75
      CAMINO Bosque Valle 145
      CAMINO Junco Alamo 130
      CAMINO Granja Olivo 165
      CAMINO Valle Huerto 145
      CAMINO Pradera Nogal 35
      CAMINO Ribera Junco 70
      CAMINO Pradera Junco 160
      CAMINO Valle Pradera 180
      CAMINO Valle Quebrada 90
      CAMINO Valle Isla 185
      CAMINO Granja Toro 35
      CAMINO Pradera Ribera 40
      CAMINO Nogal Bosque 125
      CAMINO Alamo Huerto 195
      CAMINO Alamo Pradera 15
      CAMINO Huerto Ribera 50
      CAMINO Pradera Valle 60
      CAMINO Ribera Estero 175
      CAMINO Valle Alamo 105
      CAMINO Bosque Junco 155
      CAMINO Estero Delta 150
      CAMINO Nogal Olivo 135
      CAMINO Bosque Molino 10
      CAMINO Huerto Estero 130
      CAMINO Nogal Estero 90
      CAMINO Pradera Ribera 65
      CAMINO Bosque Alamo 20
      CAMINO Valle Pradera 30
      CAMINO Junco Isla 160
      CAMINO Estero Zona 50
      VECINAS Ribera
      SALTOS Delta Huerto
      SALTOS Valle Isla
      VECINAS Valle
      VECINAS Molino
      SALTOS Ribera Junco
      SALTOS Molino Pradera
      VECINAS Pradera
      SALTOS Olivo Bosque
      VECINAS Pradera
      SALTOS Granja Nogal
      VECINAS Delta
      VECINAS Pradera
      SALTOS Junco Estero
      SALTOS Quebrada Pradera
      SALTOS Valle Toro
      VECINAS Toro
      SALTOS Delta Olivo
      VECINAS Valle
      SALTOS Quebrada Granja
      VECINAS Granja
      SALTOS Toro Pradera
      VECINAS Bosque
      SALTOS Ribera Toro
      SALTOS Huerto Junco
      VECINAS Toro
      VECINAS Junco
      VECINAS Delta
      SALTOS Ribera Junco
      SALTOS Nogal Bosque
    hidden: true
    out: |
      Ciudad agregada: Estero
      Ciudad agregada: Alamo
      Ciudad agregada: Bosque
      Ciudad agregada: Huerto
      Ciudad agregada: Nogal
      Ciudad agregada: Junco
      Ciudad agregada: Molino
      Ciudad agregada: Olivo
      Ciudad agregada: Pradera
      Ciudad agregada: Granja
      Ciudad agregada: Ribera
      Ciudad agregada: Isla
      Ciudad agregada: Valle
      Ciudad agregada: Quebrada
      Ciudad agregada: Toro
      Ciudad agregada: Delta
      Ya existe la ciudad Quebrada
      Camino agregado: Granja - Pradera (95 km)
      Camino agregado: Granja - Olivo (70 km)
      Camino agregado: Estero - Granja (165 km)
      Camino agregado: Bosque - Estero (15 km)
      Camino agregado: Nogal - Estero (35 km)
      Camino agregado: Huerto - Pradera (75 km)
      Camino agregado: Bosque - Valle (145 km)
      Camino agregado: Junco - Alamo (130 km)
      Ya hay un camino entre Granja y Olivo
      Camino agregado: Valle - Huerto (145 km)
      Camino agregado: Pradera - Nogal (35 km)
      Camino agregado: Ribera - Junco (70 km)
      Camino agregado: Pradera - Junco (160 km)
      Camino agregado: Valle - Pradera (180 km)
      Camino agregado: Valle - Quebrada (90 km)
      Camino agregado: Valle - Isla (185 km)
      Camino agregado: Granja - Toro (35 km)
      Camino agregado: Pradera - Ribera (40 km)
      Camino agregado: Nogal - Bosque (125 km)
      Camino agregado: Alamo - Huerto (195 km)
      Camino agregado: Alamo - Pradera (15 km)
      Camino agregado: Huerto - Ribera (50 km)
      Ya hay un camino entre Pradera y Valle
      Camino agregado: Ribera - Estero (175 km)
      Camino agregado: Valle - Alamo (105 km)
      Camino agregado: Bosque - Junco (155 km)
      Camino agregado: Estero - Delta (150 km)
      Camino agregado: Nogal - Olivo (135 km)
      Camino agregado: Bosque - Molino (10 km)
      Camino agregado: Huerto - Estero (130 km)
      Ya hay un camino entre Nogal y Estero
      Ya hay un camino entre Pradera y Ribera
      Camino agregado: Bosque - Alamo (20 km)
      Ya hay un camino entre Valle y Pradera
      Camino agregado: Junco - Isla (160 km)
      No existe la ciudad Zona
      Vecinas de Ribera: Junco (70 km), Pradera (40 km), Huerto (50 km), Estero (175 km)
      Saltos de Delta a Huerto: 2
      Saltos de Valle a Isla: 1
      Vecinas de Valle: Bosque (145 km), Huerto (145 km), Pradera (180 km), Quebrada (90 km), Isla (185 km), Alamo (105 km)
      Vecinas de Molino: Bosque (10 km)
      Saltos de Ribera a Junco: 1
      Saltos de Molino a Pradera: 3
      Vecinas de Pradera: Granja (95 km), Huerto (75 km), Nogal (35 km), Junco (160 km), Valle (180 km), Ribera (40 km), Alamo (15 km)
      Saltos de Olivo a Bosque: 2
      Vecinas de Pradera: Granja (95 km), Huerto (75 km), Nogal (35 km), Junco (160 km), Valle (180 km), Ribera (40 km), Alamo (15 km)
      Saltos de Granja a Nogal: 2
      Vecinas de Delta: Estero (150 km)
      Vecinas de Pradera: Granja (95 km), Huerto (75 km), Nogal (35 km), Junco (160 km), Valle (180 km), Ribera (40 km), Alamo (15 km)
      Saltos de Junco a Estero: 2
      Saltos de Quebrada a Pradera: 2
      Saltos de Valle a Toro: 3
      Vecinas de Toro: Granja (35 km)
      Saltos de Delta a Olivo: 3
      Vecinas de Valle: Bosque (145 km), Huerto (145 km), Pradera (180 km), Quebrada (90 km), Isla (185 km), Alamo (105 km)
      Saltos de Quebrada a Granja: 3
      Vecinas de Granja: Pradera (95 km), Olivo (70 km), Estero (165 km), Toro (35 km)
      Saltos de Toro a Pradera: 2
      Vecinas de Bosque: Estero (15 km), Valle (145 km), Nogal (125 km), Junco (155 km), Molino (10 km), Alamo (20 km)
      Saltos de Ribera a Toro: 3
      Saltos de Huerto a Junco: 2
      Vecinas de Toro: Granja (35 km)
      Vecinas de Junco: Alamo (130 km), Ribera (70 km), Pradera (160 km), Bosque (155 km), Isla (160 km)
      Vecinas de Delta: Estero (150 km)
      Saltos de Ribera a Junco: 1
      Saltos de Nogal a Bosque: 1
      Ciudades: 16, caminos: 30
---

En esta tarea vas a construir un sistema de rutas entre ciudades. Las ciudades se unen con caminos de doble sentido, cada uno con su largo en kilómetros. Lee comandos hasta que se acabe la entrada:

| Comando         | Qué hace                                                                                       |
| --------------- | ---------------------------------------------------------------------------------------------- |
| `CIUDAD x`      | Agrega la ciudad y muestra `Ciudad agregada: x`, o `Ya existe la ciudad x`.                    |
| `CAMINO x y km` | Agrega un camino entre dos ciudades distintas y muestra `Camino agregado: x - y (km km)`. Si ya hay un camino entre ellas, muestra `Ya hay un camino entre x y y`. |
| `VECINAS x`     | Muestra `Vecinas de x:` y cada ciudad unida a `x` con el largo del camino, en el orden en que se agregaron los caminos, separadas por comas. Si no tiene caminos, muestra `x no tiene caminos`. |
| `SALTOS x y`    | Muestra la menor cantidad de caminos para ir de `x` a `y`, como `Saltos de x a y: k`, o `No hay ruta entre x y y`. |

Si un comando nombra una ciudad que no existe, muestra `No existe la ciudad x` y no hace nada más. Si nombra dos que no existen, el aviso es por la primera. Al final, muestra cuántas ciudades y caminos hay. Los nombres son palabras de hasta 30 letras.

Usa un mapa con tabla hash para encontrar cada ciudad por su nombre. Cada ciudad guarda la lista de los caminos que salen de ella, así que cada camino se guarda dos veces, una en cada extremo.

Con la entrada:

```
CIUDAD Alamo
CIUDAD Bosque
CIUDAD Cumbre
CIUDAD Delta
CIUDAD Estero
CIUDAD Alamo
CAMINO Alamo Bosque 40
CAMINO Bosque Cumbre 25
CAMINO Alamo Cumbre 80
CAMINO Cumbre Delta 30
CAMINO Bosque Faro 10
CAMINO Cumbre Bosque 99
VECINAS Cumbre
VECINAS Estero
SALTOS Alamo Delta
SALTOS Alamo Estero
```

La salida es:

```output
Ciudad agregada: Alamo
Ciudad agregada: Bosque
Ciudad agregada: Cumbre
Ciudad agregada: Delta
Ciudad agregada: Estero
Ya existe la ciudad Alamo
Camino agregado: Alamo - Bosque (40 km)
Camino agregado: Bosque - Cumbre (25 km)
Camino agregado: Alamo - Cumbre (80 km)
Camino agregado: Cumbre - Delta (30 km)
No existe la ciudad Faro
Ya hay un camino entre Cumbre y Bosque
Vecinas de Cumbre: Bosque (25 km), Alamo (80 km), Delta (30 km)
Estero no tiene caminos
Saltos de Alamo a Delta: 2
No hay ruta entre Alamo y Estero
Ciudades: 5, caminos: 4
```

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

int main(void) {
    char comando[20], x[31], y[31];
    int km;
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "CIUDAD") == 0) {
            scanf("%30s", x);
        } else if (strcmp(comando, "CAMINO") == 0) {
            scanf("%30s %30s %d", x, y, &km);
        } else if (strcmp(comando, "VECINAS") == 0) {
            scanf("%30s", x);
        } else if (strcmp(comando, "SALTOS") == 0) {
            scanf("%30s %30s", x, y);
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

<!-- explicacion -->
Las ciudades son los nodos del grafo y los caminos, sus aristas. Como cada ciudad guarda su propia lista de caminos y su distancia, el BFS de `SALTOS` encola punteros a `Ciudad` y no necesita arreglos numerados. Antes de cada recorrido, las distancias se reinician recorriendo la lista de todas las ciudades.

`buscarCiudad` concentra el aviso de las ciudades que no existen, y `buscarCamino` revisa si ya hay un camino. En las partes siguientes, las dos se vuelven a usar.
