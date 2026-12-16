---
title: 'Parte 1: cargar y buscar'
difficulty: facil
minutes: 35
tags:
  - map.h
  - list.h
  - structs
summary: Registra canciones y búscalas por número y por artista con mapas.
tests:
  - in: |-
      CANCION 1 Lluvia_de_marzo Los_Faroles 2019 205
      CANCION 2 Camino_al_puerto Banda_Brisa 2016 252
      CANCION 3 Noche_de_faroles Los_Faroles 2021 188
      CANCION 2 Otra_vez Banda_Brisa 2020 200
      BUSCAR 3
      BUSCAR 9
      ARTISTA Los_Faroles
      ARTISTA Clara_Ruiz
    out: |
      Agregada: Lluvia de marzo (Los Faroles, 2019)
      Agregada: Camino al puerto (Banda Brisa, 2016)
      Agregada: Noche de faroles (Los Faroles, 2021)
      Ya existe la cancion 2
      3: Noche de faroles - Los Faroles (2021, 3:08)
      No existe la cancion 9
      Los Faroles:
        1: Lluvia de marzo (2019)
        3: Noche de faroles (2021)
      No hay canciones de Clara Ruiz
      Canciones: 3
  - in: |-
      CANCION 10 Rio_de_luz Duo_Lunar 2005 180
      ARTISTA Duo_Lunar
      BUSCAR 10
      CANCION 11 Casa_del_viento Duo_Lunar 2010 301
      CANCION 10 Rio_de_luz Duo_Lunar 2005 180
      ARTISTA Duo_Lunar
      BUSCAR 11
    out: |
      Agregada: Rio de luz (Duo Lunar, 2005)
      Duo Lunar:
        10: Rio de luz (2005)
      10: Rio de luz - Duo Lunar (2005, 3:00)
      Agregada: Casa del viento (Duo Lunar, 2010)
      Ya existe la cancion 10
      Duo Lunar:
        10: Rio de luz (2005)
        11: Casa del viento (2010)
      11: Casa del viento - Duo Lunar (2010, 5:01)
      Canciones: 2
  - in: |-
      CANCION 29 Calle_y_casa Nube_Gris 2001 195
      CANCION 52 Casa_en_camino Los_Faroles 2009 225
      CANCION 10 Sol_de_invierno_y_fuego Duo_Lunar 2018 305
      CANCION 42 Camino_de_casa_de_mar Los_Faroles 2001 210
      CANCION 39 Luz_al_fuego Nube_Gris 2021 200
      CANCION 34 Cielo_al_tiempo_de_sol Trio_Austral 2015 220
      CANCION 27 Calle Duo_Lunar 2003 230
      CANCION 49 Cielo_al_luz_de_verano Los_Faroles 2007 175
      CANCION 55 Viento_de_luz Duo_Lunar 1995 200
      CANCION 14 Mar_y_rio Trio_Austral 1997 290
      CANCION 41 Puerto_al_sur_de_viento Clara_Ruiz 1995 250
      CANCION 49 Noche Banda_Brisa 2017 175
      CANCION 1 Mar_y_camino Duo_Lunar 2012 195
      CANCION 29 Casa Duo_Lunar 2019 180
      ARTISTA Duo_Lunar
      ARTISTA Los_Faroles
      ARTISTA Trio_Austral
      BUSCAR 29
      ARTISTA Nadie_Mas
      CANCION 39 Luz Banda_Brisa 2007 300
      CANCION 13 Mar Banda_Brisa 2009 215
      BUSCAR 41
      ARTISTA Trio_Austral
      BUSCAR 10
      BUSCAR 27
      CANCION 32 Luz_al_norte_en_fuego Banda_Brisa 2013 270
      CANCION 18 Rio Duo_Lunar 1999 225
      BUSCAR 49
      CANCION 25 Camino_en_puerto_y_tiempo Nube_Gris 1997 255
      BUSCAR 42
      BUSCAR 52
      CANCION 33 Cielo_y_lluvia_y_invierno Trio_Austral 2004 280
      BUSCAR 10
      BUSCAR 49
    hidden: true
    out: |
      Agregada: Calle y casa (Nube Gris, 2001)
      Agregada: Casa en camino (Los Faroles, 2009)
      Agregada: Sol de invierno y fuego (Duo Lunar, 2018)
      Agregada: Camino de casa de mar (Los Faroles, 2001)
      Agregada: Luz al fuego (Nube Gris, 2021)
      Agregada: Cielo al tiempo de sol (Trio Austral, 2015)
      Agregada: Calle (Duo Lunar, 2003)
      Agregada: Cielo al luz de verano (Los Faroles, 2007)
      Agregada: Viento de luz (Duo Lunar, 1995)
      Agregada: Mar y rio (Trio Austral, 1997)
      Agregada: Puerto al sur de viento (Clara Ruiz, 1995)
      Ya existe la cancion 49
      Agregada: Mar y camino (Duo Lunar, 2012)
      Ya existe la cancion 29
      Duo Lunar:
        10: Sol de invierno y fuego (2018)
        27: Calle (2003)
        55: Viento de luz (1995)
        1: Mar y camino (2012)
      Los Faroles:
        52: Casa en camino (2009)
        42: Camino de casa de mar (2001)
        49: Cielo al luz de verano (2007)
      Trio Austral:
        34: Cielo al tiempo de sol (2015)
        14: Mar y rio (1997)
      29: Calle y casa - Nube Gris (2001, 3:15)
      No hay canciones de Nadie Mas
      Ya existe la cancion 39
      Agregada: Mar (Banda Brisa, 2009)
      41: Puerto al sur de viento - Clara Ruiz (1995, 4:10)
      Trio Austral:
        34: Cielo al tiempo de sol (2015)
        14: Mar y rio (1997)
      10: Sol de invierno y fuego - Duo Lunar (2018, 5:05)
      27: Calle - Duo Lunar (2003, 3:50)
      Agregada: Luz al norte en fuego (Banda Brisa, 2013)
      Agregada: Rio (Duo Lunar, 1999)
      49: Cielo al luz de verano - Los Faroles (2007, 2:55)
      Agregada: Camino en puerto y tiempo (Nube Gris, 1997)
      42: Camino de casa de mar - Los Faroles (2001, 3:30)
      52: Casa en camino - Los Faroles (2009, 3:45)
      Agregada: Cielo y lluvia y invierno (Trio Austral, 2004)
      10: Sol de invierno y fuego - Duo Lunar (2018, 5:05)
      49: Cielo al luz de verano - Los Faroles (2007, 2:55)
      Canciones: 17
  - in: |-
      CANCION 31 Lluvia_en_norte_del_rio Los_Faroles 2006 270
      CANCION 18 Papel_en_cielo Nube_Gris 1995 315
      CANCION 40 Dia_al_camino Clara_Ruiz 2023 200
      CANCION 4 Verano Los_Faroles 2011 325
      CANCION 53 Sur_y_sol_de_mar Duo_Lunar 2011 205
      CANCION 6 Luna_de_luna Banda_Brisa 2012 230
      CANCION 57 Invierno_del_mar_en_camino Nube_Gris 2021 170
      CANCION 26 Invierno_en_tiempo Trio_Austral 2014 245
      CANCION 35 Luz_de_puerto_al_norte Clara_Ruiz 2022 325
      CANCION 25 Viento Clara_Ruiz 2002 235
      CANCION 24 Norte_en_casa_del_luz Trio_Austral 2021 260
      CANCION 3 Casa Banda_Brisa 2016 255
      CANCION 3 Rio Nube_Gris 1998 290
      CANCION 15 Camino Duo_Lunar 2003 155
      CANCION 28 Lluvia_al_invierno Duo_Lunar 2018 160
      CANCION 33 Fuego_del_sur Clara_Ruiz 2009 270
      CANCION 45 Tiempo Banda_Brisa 2009 290
      CANCION 24 Camino Duo_Lunar 2002 305
      CANCION 1 Lluvia_del_cielo Los_Faroles 2011 160
      CANCION 16 Invierno Clara_Ruiz 2012 275
      CANCION 10 Luz_al_papel Los_Faroles 2002 280
      CANCION 33 Tiempo_al_lluvia Duo_Lunar 2009 190
      CANCION 29 Viento_de_lluvia_al_casa Duo_Lunar 2017 260
      CANCION 46 Puerto_al_casa_al_luz Duo_Lunar 1995 325
      CANCION 2 Dia_al_luna_del_cielo Banda_Brisa 2008 270
      CANCION 4 Calle_en_lluvia_de_luna Trio_Austral 2013 170
      CANCION 58 Rio Nube_Gris 2012 235
      CANCION 24 Papel_y_verano_del_luz Duo_Lunar 2017 185
      CANCION 58 Luz Los_Faroles 2024 255
      CANCION 35 Puerto_de_norte Banda_Brisa 2004 215
      CANCION 70 Tiempo_en_noche_del_calle Nube_Gris 2017 320
      ARTISTA Nube_Gris
      BUSCAR 53
      ARTISTA Clara_Ruiz
      ARTISTA Los_Faroles
      CANCION 43 Dia_de_viento_al_camino Duo_Lunar 2016 310
      ARTISTA Clara_Ruiz
      BUSCAR 18
      BUSCAR 43
      CANCION 57 Tiempo Los_Faroles 2016 300
      ARTISTA Trio_Austral
      BUSCAR 10
      BUSCAR 28
      BUSCAR 46
      ARTISTA Clara_Ruiz
      BUSCAR 24
      ARTISTA Banda_Brisa
      CANCION 19 Casa_al_camino_en_fuego Trio_Austral 2014 275
      CANCION 32 Fuego_de_cielo Trio_Austral 2012 325
      ARTISTA Nube_Gris
      CANCION 57 Mar Nube_Gris 2013 320
      ARTISTA Clara_Ruiz
      CANCION 3 Sur_al_papel Clara_Ruiz 2000 180
      ARTISTA Banda_Brisa
      CANCION 18 Lluvia_de_luna Clara_Ruiz 2004 250
    hidden: true
    out: |
      Agregada: Lluvia en norte del rio (Los Faroles, 2006)
      Agregada: Papel en cielo (Nube Gris, 1995)
      Agregada: Dia al camino (Clara Ruiz, 2023)
      Agregada: Verano (Los Faroles, 2011)
      Agregada: Sur y sol de mar (Duo Lunar, 2011)
      Agregada: Luna de luna (Banda Brisa, 2012)
      Agregada: Invierno del mar en camino (Nube Gris, 2021)
      Agregada: Invierno en tiempo (Trio Austral, 2014)
      Agregada: Luz de puerto al norte (Clara Ruiz, 2022)
      Agregada: Viento (Clara Ruiz, 2002)
      Agregada: Norte en casa del luz (Trio Austral, 2021)
      Agregada: Casa (Banda Brisa, 2016)
      Ya existe la cancion 3
      Agregada: Camino (Duo Lunar, 2003)
      Agregada: Lluvia al invierno (Duo Lunar, 2018)
      Agregada: Fuego del sur (Clara Ruiz, 2009)
      Agregada: Tiempo (Banda Brisa, 2009)
      Ya existe la cancion 24
      Agregada: Lluvia del cielo (Los Faroles, 2011)
      Agregada: Invierno (Clara Ruiz, 2012)
      Agregada: Luz al papel (Los Faroles, 2002)
      Ya existe la cancion 33
      Agregada: Viento de lluvia al casa (Duo Lunar, 2017)
      Agregada: Puerto al casa al luz (Duo Lunar, 1995)
      Agregada: Dia al luna del cielo (Banda Brisa, 2008)
      Ya existe la cancion 4
      Agregada: Rio (Nube Gris, 2012)
      Ya existe la cancion 24
      Ya existe la cancion 58
      Ya existe la cancion 35
      Agregada: Tiempo en noche del calle (Nube Gris, 2017)
      Nube Gris:
        18: Papel en cielo (1995)
        57: Invierno del mar en camino (2021)
        58: Rio (2012)
        70: Tiempo en noche del calle (2017)
      53: Sur y sol de mar - Duo Lunar (2011, 3:25)
      Clara Ruiz:
        40: Dia al camino (2023)
        35: Luz de puerto al norte (2022)
        25: Viento (2002)
        33: Fuego del sur (2009)
        16: Invierno (2012)
      Los Faroles:
        31: Lluvia en norte del rio (2006)
        4: Verano (2011)
        1: Lluvia del cielo (2011)
        10: Luz al papel (2002)
      Agregada: Dia de viento al camino (Duo Lunar, 2016)
      Clara Ruiz:
        40: Dia al camino (2023)
        35: Luz de puerto al norte (2022)
        25: Viento (2002)
        33: Fuego del sur (2009)
        16: Invierno (2012)
      18: Papel en cielo - Nube Gris (1995, 5:15)
      43: Dia de viento al camino - Duo Lunar (2016, 5:10)
      Ya existe la cancion 57
      Trio Austral:
        26: Invierno en tiempo (2014)
        24: Norte en casa del luz (2021)
      10: Luz al papel - Los Faroles (2002, 4:40)
      28: Lluvia al invierno - Duo Lunar (2018, 2:40)
      46: Puerto al casa al luz - Duo Lunar (1995, 5:25)
      Clara Ruiz:
        40: Dia al camino (2023)
        35: Luz de puerto al norte (2022)
        25: Viento (2002)
        33: Fuego del sur (2009)
        16: Invierno (2012)
      24: Norte en casa del luz - Trio Austral (2021, 4:20)
      Banda Brisa:
        6: Luna de luna (2012)
        3: Casa (2016)
        45: Tiempo (2009)
        2: Dia al luna del cielo (2008)
      Agregada: Casa al camino en fuego (Trio Austral, 2014)
      Agregada: Fuego de cielo (Trio Austral, 2012)
      Nube Gris:
        18: Papel en cielo (1995)
        57: Invierno del mar en camino (2021)
        58: Rio (2012)
        70: Tiempo en noche del calle (2017)
      Ya existe la cancion 57
      Clara Ruiz:
        40: Dia al camino (2023)
        35: Luz de puerto al norte (2022)
        25: Viento (2002)
        33: Fuego del sur (2009)
        16: Invierno (2012)
      Ya existe la cancion 3
      Banda Brisa:
        6: Luna de luna (2012)
        3: Casa (2016)
        45: Tiempo (2009)
        2: Dia al luna del cielo (2008)
      Ya existe la cancion 18
      Canciones: 27
---

Una radio arma el catálogo de sus canciones. Esta tarea lo construye en tres partes, y cada parte empieza desde la solución de la anterior.

Cada canción tiene un número, un título, un artista, un año y una duración en segundos. En la entrada, los espacios del título y del artista vienen como guiones bajos, y la plantilla trae `conEspacios` para cambiarlos. Lee comandos hasta que se acabe la entrada:

| Comando                                   | Qué hace                                                                     |
| ----------------------------------------- | ---------------------------------------------------------------------------- |
| `CANCION id titulo artista anio segundos` | Registra la canción y muestra `Agregada: titulo (artista, anio)`. Si ya hay una canción con ese número, muestra `Ya existe la cancion id` y no la registra. |
| `BUSCAR id`                               | Muestra `id: titulo - artista (anio, m:ss)` o `No existe la cancion id`.     |
| `ARTISTA nombre`                          | Muestra `nombre:` y, debajo, cada canción del artista como `  id: titulo (anio)`, en el orden en que se registraron. Si no tiene canciones, muestra `No hay canciones de nombre`. |

La duración se muestra en minutos y segundos, con dos dígitos para los segundos: 188 segundos son `3:08`. Al final, muestra `Canciones: n` con la cantidad de canciones del catálogo.

Las búsquedas por número y por artista no deben recorrer todo el catálogo: usa un mapa para cada una. El valor de un mapa puede ser una lista de `list.h`.

Con la entrada:

```
CANCION 1 Lluvia_de_marzo Los_Faroles 2019 205
CANCION 2 Camino_al_puerto Banda_Brisa 2016 252
CANCION 3 Noche_de_faroles Los_Faroles 2021 188
CANCION 2 Otra_vez Banda_Brisa 2020 200
BUSCAR 3
BUSCAR 9
ARTISTA Los_Faroles
ARTISTA Clara_Ruiz
```

La salida es:

```output
Agregada: Lluvia de marzo (Los Faroles, 2019)
Agregada: Camino al puerto (Banda Brisa, 2016)
Agregada: Noche de faroles (Los Faroles, 2021)
Ya existe la cancion 2
3: Noche de faroles - Los Faroles (2021, 3:08)
No existe la cancion 9
Los Faroles:
  1: Lluvia de marzo (2019)
  3: Noche de faroles (2021)
No hay canciones de Clara Ruiz
Canciones: 3
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"
#include "map.h"

typedef struct {
    int id;
    char titulo[51];
    char artista[31];
    int anio;
    int segundos;
} Cancion;

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

/* Cambia los guiones bajos por espacios. */
void conEspacios(char *texto) {
    for (int i = 0; texto[i] != '\0'; i++) {
        if (texto[i] == '_') {
            texto[i] = ' ';
        }
    }
}

int main(void) {
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "CANCION") == 0) {
            Cancion *c = malloc(sizeof(Cancion));
            scanf("%d %50s %30s %d %d", &c->id, c->titulo, c->artista, &c->anio, &c->segundos);
            conEspacios(c->titulo);
            conEspacios(c->artista);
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
#include "map.h"

typedef struct {
    int id;
    char titulo[51];
    char artista[31];
    int anio;
    int segundos;
} Cancion;

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

/* Cambia los guiones bajos por espacios. */
void conEspacios(char *texto) {
    for (int i = 0; texto[i] != '\0'; i++) {
        if (texto[i] == '_') {
            texto[i] = ' ';
        }
    }
}

/* Agrega la canción al final de la lista de su artista. */
void agregarPorArtista(Map *porArtista, Cancion *c) {
    MapPair *par = map_search(porArtista, c->artista);
    List *lista;
    if (par == NULL) {
        lista = list_create();
        map_insert(porArtista, copiar(c->artista), lista);
    } else {
        lista = par->value;
    }
    list_pushBack(lista, c);
}

int main(void) {
    Map *porId = map_create(hash_int, equal_int);
    Map *porArtista = map_create(hash_string, equal_string);
    char comando[20];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "CANCION") == 0) {
            Cancion *c = malloc(sizeof(Cancion));
            scanf("%d %50s %30s %d %d", &c->id, c->titulo, c->artista, &c->anio, &c->segundos);
            conEspacios(c->titulo);
            conEspacios(c->artista);
            if (map_search(porId, &c->id) != NULL) {
                printf("Ya existe la cancion %d\n", c->id);
                free(c);
            } else {
                map_insert(porId, &c->id, c);
                agregarPorArtista(porArtista, c);
                printf("Agregada: %s (%s, %d)\n", c->titulo, c->artista, c->anio);
            }
        } else if (strcmp(comando, "BUSCAR") == 0) {
            int id;
            scanf("%d", &id);
            MapPair *par = map_search(porId, &id);
            if (par == NULL) {
                printf("No existe la cancion %d\n", id);
            } else {
                Cancion *c = par->value;
                printf("%d: %s - %s (%d, %d:%02d)\n", c->id, c->titulo, c->artista, c->anio,
                       c->segundos / 60, c->segundos % 60);
            }
        } else if (strcmp(comando, "ARTISTA") == 0) {
            char nombre[31];
            scanf("%30s", nombre);
            conEspacios(nombre);
            MapPair *par = map_search(porArtista, nombre);
            if (par == NULL) {
                printf("No hay canciones de %s\n", nombre);
            } else {
                printf("%s:\n", nombre);
                List *lista = par->value;
                for (Cancion *c = list_first(lista); c != NULL; c = list_next(lista)) {
                    printf("  %d: %s (%d)\n", c->id, c->titulo, c->anio);
                }
            }
        }
    }
    printf("Canciones: %d\n", map_size(porId));

    for (MapPair *par = map_first(porArtista); par != NULL; par = map_next(porArtista)) {
        free(par->key);
        list_destroy(par->value);
    }
    for (MapPair *par = map_first(porId); par != NULL; par = map_next(porId)) {
        free(par->value);
    }
    map_destroy(porArtista);
    map_destroy(porId);
    return 0;
}
```

<!-- explicacion -->
El mapa por número guarda cada canción con su número como clave, y el mapa por artista guarda, para cada artista, una lista con sus canciones en el orden en que llegaron. Así `BUSCAR` y `ARTISTA` van directo a lo que piden.

La clave del mapa por número puede ser un puntero al campo `id` de la misma canción. La del mapa por artista es una copia del nombre que pertenece al índice, porque la comparten varias canciones y no depende de ninguna en particular. Al final se liberan las listas y sus claves, y después cada canción una sola vez, recorriendo el mapa por número.
