---
title: 'Parte 2: años y duraciones'
difficulty: media
minutes: 45
tags:
  - mapa ordenado
  - list.h
summary: Agrega búsquedas por rango de años y las canciones más largas con mapas ordenados.
tests:
  - in: |-
      CANCION 1 Lluvia_de_marzo Los_Faroles 2019 205
      CANCION 2 Camino_al_puerto Banda_Brisa 2016 252
      CANCION 3 Noche_de_faroles Los_Faroles 2021 188
      CANCION 4 Sol_de_invierno Clara_Ruiz 2016 312
      CANCION 5 Ruta_del_mar Trio_Austral 2012 275
      CANCION 6 Mar_y_mar Clara_Ruiz 2023 199
      CANCION 7 Cielo_de_papel Banda_Brisa 2019 252
      CANCION 8 Volver_al_sur Los_Faroles 2008 230
      ANIOS 2015 2019
      ANIOS 2000 2005
      LARGAS 4
      ANIOS 2020 2030
      LARGAS 20
    out: |
      Agregada: Lluvia de marzo (Los Faroles, 2019)
      Agregada: Camino al puerto (Banda Brisa, 2016)
      Agregada: Noche de faroles (Los Faroles, 2021)
      Agregada: Sol de invierno (Clara Ruiz, 2016)
      Agregada: Ruta del mar (Trio Austral, 2012)
      Agregada: Mar y mar (Clara Ruiz, 2023)
      Agregada: Cielo de papel (Banda Brisa, 2019)
      Agregada: Volver al sur (Los Faroles, 2008)
      Entre 2015 y 2019:
        2016: Camino al puerto (Banda Brisa)
        2016: Sol de invierno (Clara Ruiz)
        2019: Lluvia de marzo (Los Faroles)
        2019: Cielo de papel (Banda Brisa)
      Nada entre 2000 y 2005
      Mas largas:
        5:12 Sol de invierno (Clara Ruiz)
        4:35 Ruta del mar (Trio Austral)
        4:12 Camino al puerto (Banda Brisa)
        4:12 Cielo de papel (Banda Brisa)
      Entre 2020 y 2030:
        2021: Noche de faroles (Los Faroles)
        2023: Mar y mar (Clara Ruiz)
      Mas largas:
        5:12 Sol de invierno (Clara Ruiz)
        4:35 Ruta del mar (Trio Austral)
        4:12 Camino al puerto (Banda Brisa)
        4:12 Cielo de papel (Banda Brisa)
        3:50 Volver al sur (Los Faroles)
        3:25 Lluvia de marzo (Los Faroles)
        3:19 Mar y mar (Clara Ruiz)
        3:08 Noche de faroles (Los Faroles)
      Canciones: 8
  - in: |-
      LARGAS 3
      ANIOS 2000 2020
      CANCION 4 Sol_de_invierno Clara_Ruiz 2016 312
      CANCION 9 Calle_del_norte Nube_Gris 2016 312
      ANIOS 2016 2016
      ANIOS 2017 2030
      LARGAS 1
      LARGAS 5
    out: |
      Catalogo vacio
      Nada entre 2000 y 2020
      Agregada: Sol de invierno (Clara Ruiz, 2016)
      Agregada: Calle del norte (Nube Gris, 2016)
      Entre 2016 y 2016:
        2016: Sol de invierno (Clara Ruiz)
        2016: Calle del norte (Nube Gris)
      Nada entre 2017 y 2030
      Mas largas:
        5:12 Sol de invierno (Clara Ruiz)
      Mas largas:
        5:12 Sol de invierno (Clara Ruiz)
        5:12 Calle del norte (Nube Gris)
      Canciones: 2
  - in: |-
      CANCION 11 Luna_y_papel_al_tiempo Banda_Brisa 2020 270
      CANCION 52 Casa Nube_Gris 2011 210
      CANCION 51 Luz Clara_Ruiz 2024 295
      CANCION 28 Sol Banda_Brisa 2024 205
      CANCION 45 Mar_y_invierno Trio_Austral 1996 230
      CANCION 35 Tiempo_de_papel_al_luz Banda_Brisa 2018 170
      CANCION 8 Luz_del_calle Duo_Lunar 2005 250
      CANCION 32 Dia Duo_Lunar 1996 270
      CANCION 56 Cielo Banda_Brisa 2001 320
      CANCION 52 Verano_de_noche_en_tiempo Nube_Gris 2021 245
      CANCION 13 Sur Nube_Gris 2008 220
      CANCION 24 Fuego_y_sur_y_rio Clara_Ruiz 1995 170
      CANCION 11 Tiempo Trio_Austral 1997 290
      CANCION 39 Casa Nube_Gris 2014 230
      CANCION 36 Invierno Banda_Brisa 2016 190
      CANCION 41 Norte_al_invierno Clara_Ruiz 2002 175
      ARTISTA Los_Faroles
      ARTISTA Nadie_Mas
      ANIOS 2013 2015
      BUSCAR 99
      ARTISTA Trio_Austral
      ARTISTA Duo_Lunar
      LARGAS 1
      CANCION 63 Casa_del_cielo Banda_Brisa 2012 165
      ANIOS 2016 2023
      BUSCAR 52
      BUSCAR 56
      CANCION 5 Luna Banda_Brisa 2007 165
      CANCION 19 Dia_y_mar_al_dia Duo_Lunar 2011 270
      BUSCAR 8
      CANCION 20 Norte_y_tiempo_en_tiempo Clara_Ruiz 1999 285
      LARGAS 3
      ARTISTA Nadie_Mas
      BUSCAR 11
      ARTISTA Duo_Lunar
      BUSCAR 56
    hidden: true
    out: |
      Agregada: Luna y papel al tiempo (Banda Brisa, 2020)
      Agregada: Casa (Nube Gris, 2011)
      Agregada: Luz (Clara Ruiz, 2024)
      Agregada: Sol (Banda Brisa, 2024)
      Agregada: Mar y invierno (Trio Austral, 1996)
      Agregada: Tiempo de papel al luz (Banda Brisa, 2018)
      Agregada: Luz del calle (Duo Lunar, 2005)
      Agregada: Dia (Duo Lunar, 1996)
      Agregada: Cielo (Banda Brisa, 2001)
      Ya existe la cancion 52
      Agregada: Sur (Nube Gris, 2008)
      Agregada: Fuego y sur y rio (Clara Ruiz, 1995)
      Ya existe la cancion 11
      Agregada: Casa (Nube Gris, 2014)
      Agregada: Invierno (Banda Brisa, 2016)
      Agregada: Norte al invierno (Clara Ruiz, 2002)
      No hay canciones de Los Faroles
      No hay canciones de Nadie Mas
      Entre 2013 y 2015:
        2014: Casa (Nube Gris)
      No existe la cancion 99
      Trio Austral:
        45: Mar y invierno (1996)
      Duo Lunar:
        8: Luz del calle (2005)
        32: Dia (1996)
      Mas largas:
        5:20 Cielo (Banda Brisa)
      Agregada: Casa del cielo (Banda Brisa, 2012)
      Entre 2016 y 2023:
        2016: Invierno (Banda Brisa)
        2018: Tiempo de papel al luz (Banda Brisa)
        2020: Luna y papel al tiempo (Banda Brisa)
      52: Casa - Nube Gris (2011, 3:30)
      56: Cielo - Banda Brisa (2001, 5:20)
      Agregada: Luna (Banda Brisa, 2007)
      Agregada: Dia y mar al dia (Duo Lunar, 2011)
      8: Luz del calle - Duo Lunar (2005, 4:10)
      Agregada: Norte y tiempo en tiempo (Clara Ruiz, 1999)
      Mas largas:
        5:20 Cielo (Banda Brisa)
        4:55 Luz (Clara Ruiz)
        4:45 Norte y tiempo en tiempo (Clara Ruiz)
      No hay canciones de Nadie Mas
      11: Luna y papel al tiempo - Banda Brisa (2020, 4:30)
      Duo Lunar:
        8: Luz del calle (2005)
        32: Dia (1996)
        19: Dia y mar al dia (2011)
      56: Cielo - Banda Brisa (2001, 5:20)
      Canciones: 18
  - in: |-
      CANCION 59 Dia Los_Faroles 2014 260
      CANCION 12 Noche_al_sol_del_lluvia Los_Faroles 2005 300
      CANCION 12 Calle_y_mar_en_luz Nube_Gris 2003 225
      CANCION 27 Puerto Los_Faroles 2013 285
      CANCION 47 Verano Duo_Lunar 2005 305
      CANCION 22 Lluvia Trio_Austral 2004 315
      CANCION 33 Dia_al_camino Trio_Austral 1996 235
      CANCION 35 Mar_al_casa Clara_Ruiz 2011 250
      CANCION 26 Camino_en_norte Trio_Austral 2013 155
      CANCION 20 Verano_en_calle_en_luna Duo_Lunar 2023 285
      CANCION 28 Sol Trio_Austral 2006 175
      CANCION 28 Rio Banda_Brisa 2011 210
      CANCION 26 Luz Trio_Austral 2023 195
      CANCION 11 Luz_y_norte_del_sur Clara_Ruiz 2015 195
      CANCION 29 Mar Nube_Gris 1999 315
      CANCION 48 Puerto_de_mar_del_luna Los_Faroles 2021 185
      CANCION 59 Verano_de_noche Trio_Austral 2017 280
      CANCION 9 Verano_y_tiempo Duo_Lunar 1997 310
      CANCION 46 Norte Nube_Gris 2003 180
      CANCION 2 Camino_al_papel_de_sur Los_Faroles 2000 310
      CANCION 45 Invierno_al_camino Los_Faroles 1997 195
      CANCION 23 Noche Nube_Gris 2003 270
      CANCION 56 Sol Los_Faroles 2003 170
      CANCION 38 Tiempo_del_rio_al_noche Duo_Lunar 2024 280
      CANCION 54 Camino Banda_Brisa 2007 305
      CANCION 3 Puerto Trio_Austral 2015 245
      CANCION 4 Luna_al_cielo Banda_Brisa 1998 215
      CANCION 60 Sol_en_camino_del_papel Clara_Ruiz 1996 155
      CANCION 32 Camino_al_mar_y_luz Clara_Ruiz 2019 150
      CANCION 14 Papel_del_fuego Nube_Gris 2008 185
      CANCION 44 Lluvia_de_rio_en_papel Los_Faroles 2000 305
      LARGAS 6
      CANCION 36 Casa_del_lluvia Clara_Ruiz 2011 190
      CANCION 66 Tiempo_y_dia_en_puerto Trio_Austral 2007 235
      BUSCAR 54
      LARGAS 2
      ARTISTA Los_Faroles
      BUSCAR 54
      CANCION 31 Mar_en_dia_del_calle Clara_Ruiz 2022 300
      BUSCAR 31
      CANCION 3 Noche_de_papel_de_noche Nube_Gris 1997 195
      CANCION 65 Viento_y_verano Nube_Gris 2011 290
      CANCION 42 Mar Nube_Gris 2015 230
      CANCION 1 Cielo Los_Faroles 1998 230
      CANCION 4 Sur Los_Faroles 2024 260
      CANCION 23 Camino_al_luna Trio_Austral 2006 185
      ANIOS 2009 2012
      LARGAS 2
      LARGAS 3
      BUSCAR 14
      CANCION 66 Calle Los_Faroles 1999 210
      CANCION 18 Fuego Clara_Ruiz 2002 185
      BUSCAR 65
      ANIOS 2010 2012
      LARGAS 4
      BUSCAR 23
      ARTISTA Trio_Austral
      ARTISTA Duo_Lunar
      LARGAS 4
      ANIOS 2024 2024
    hidden: true
    out: |
      Agregada: Dia (Los Faroles, 2014)
      Agregada: Noche al sol del lluvia (Los Faroles, 2005)
      Ya existe la cancion 12
      Agregada: Puerto (Los Faroles, 2013)
      Agregada: Verano (Duo Lunar, 2005)
      Agregada: Lluvia (Trio Austral, 2004)
      Agregada: Dia al camino (Trio Austral, 1996)
      Agregada: Mar al casa (Clara Ruiz, 2011)
      Agregada: Camino en norte (Trio Austral, 2013)
      Agregada: Verano en calle en luna (Duo Lunar, 2023)
      Agregada: Sol (Trio Austral, 2006)
      Ya existe la cancion 28
      Ya existe la cancion 26
      Agregada: Luz y norte del sur (Clara Ruiz, 2015)
      Agregada: Mar (Nube Gris, 1999)
      Agregada: Puerto de mar del luna (Los Faroles, 2021)
      Ya existe la cancion 59
      Agregada: Verano y tiempo (Duo Lunar, 1997)
      Agregada: Norte (Nube Gris, 2003)
      Agregada: Camino al papel de sur (Los Faroles, 2000)
      Agregada: Invierno al camino (Los Faroles, 1997)
      Agregada: Noche (Nube Gris, 2003)
      Agregada: Sol (Los Faroles, 2003)
      Agregada: Tiempo del rio al noche (Duo Lunar, 2024)
      Agregada: Camino (Banda Brisa, 2007)
      Agregada: Puerto (Trio Austral, 2015)
      Agregada: Luna al cielo (Banda Brisa, 1998)
      Agregada: Sol en camino del papel (Clara Ruiz, 1996)
      Agregada: Camino al mar y luz (Clara Ruiz, 2019)
      Agregada: Papel del fuego (Nube Gris, 2008)
      Agregada: Lluvia de rio en papel (Los Faroles, 2000)
      Mas largas:
        5:15 Lluvia (Trio Austral)
        5:15 Mar (Nube Gris)
        5:10 Verano y tiempo (Duo Lunar)
        5:10 Camino al papel de sur (Los Faroles)
        5:05 Verano (Duo Lunar)
        5:05 Camino (Banda Brisa)
      Agregada: Casa del lluvia (Clara Ruiz, 2011)
      Agregada: Tiempo y dia en puerto (Trio Austral, 2007)
      54: Camino - Banda Brisa (2007, 5:05)
      Mas largas:
        5:15 Lluvia (Trio Austral)
        5:15 Mar (Nube Gris)
      Los Faroles:
        59: Dia (2014)
        12: Noche al sol del lluvia (2005)
        27: Puerto (2013)
        48: Puerto de mar del luna (2021)
        2: Camino al papel de sur (2000)
        45: Invierno al camino (1997)
        56: Sol (2003)
        44: Lluvia de rio en papel (2000)
      54: Camino - Banda Brisa (2007, 5:05)
      Agregada: Mar en dia del calle (Clara Ruiz, 2022)
      31: Mar en dia del calle - Clara Ruiz (2022, 5:00)
      Ya existe la cancion 3
      Agregada: Viento y verano (Nube Gris, 2011)
      Agregada: Mar (Nube Gris, 2015)
      Agregada: Cielo (Los Faroles, 1998)
      Ya existe la cancion 4
      Ya existe la cancion 23
      Entre 2009 y 2012:
        2011: Mar al casa (Clara Ruiz)
        2011: Casa del lluvia (Clara Ruiz)
        2011: Viento y verano (Nube Gris)
      Mas largas:
        5:15 Lluvia (Trio Austral)
        5:15 Mar (Nube Gris)
      Mas largas:
        5:15 Lluvia (Trio Austral)
        5:15 Mar (Nube Gris)
        5:10 Verano y tiempo (Duo Lunar)
      14: Papel del fuego - Nube Gris (2008, 3:05)
      Ya existe la cancion 66
      Agregada: Fuego (Clara Ruiz, 2002)
      65: Viento y verano - Nube Gris (2011, 4:50)
      Entre 2010 y 2012:
        2011: Mar al casa (Clara Ruiz)
        2011: Casa del lluvia (Clara Ruiz)
        2011: Viento y verano (Nube Gris)
      Mas largas:
        5:15 Lluvia (Trio Austral)
        5:15 Mar (Nube Gris)
        5:10 Verano y tiempo (Duo Lunar)
        5:10 Camino al papel de sur (Los Faroles)
      23: Noche - Nube Gris (2003, 4:30)
      Trio Austral:
        22: Lluvia (2004)
        33: Dia al camino (1996)
        26: Camino en norte (2013)
        28: Sol (2006)
        3: Puerto (2015)
        66: Tiempo y dia en puerto (2007)
      Duo Lunar:
        47: Verano (2005)
        20: Verano en calle en luna (2023)
        9: Verano y tiempo (1997)
        38: Tiempo del rio al noche (2024)
      Mas largas:
        5:15 Lluvia (Trio Austral)
        5:15 Mar (Nube Gris)
        5:10 Verano y tiempo (Duo Lunar)
        5:10 Camino al papel de sur (Los Faroles)
      Entre 2024 y 2024:
        2024: Tiempo del rio al noche (Duo Lunar)
      Canciones: 34
---

La plantilla es la solución de la parte 1. Agrega dos comandos:

| Comando     | Qué hace                                                                                       |
| ----------- | ---------------------------------------------------------------------------------------------- |
| `ANIOS a b` | Muestra `Entre a y b:` y, debajo, cada canción con año entre `a` y `b`, ambos incluidos, como `  anio: titulo (artista)`. Van de menor a mayor año, y las del mismo año en el orden en que se registraron. Si no hay ninguna, muestra `Nada entre a y b`. |
| `LARGAS k`  | Muestra `Mas largas:` y, debajo, las `k` canciones más largas como `  m:ss titulo (artista)`, de mayor a menor duración, y las de igual duración en el orden en que se registraron. Si hay menos de `k`, muestra todas. Si el catálogo está vacío, muestra `Catalogo vacio`. |

Los dos comandos deben ir directo a las canciones que muestran, sin recorrer el catálogo completo. Usa un mapa ordenado por año: `map_upper_bound` lleva al primer año que interesa. Para las duraciones, recuerda que el mapa ordenado recorre sus claves según la función que recibe: si esa función dice que `a` va antes que `b` cuando `a` es mayor, el recorrido va de mayor a menor.

Lo demás funciona igual que en la parte 1. Con la entrada:

```
CANCION 1 Lluvia_de_marzo Los_Faroles 2019 205
CANCION 2 Camino_al_puerto Banda_Brisa 2016 252
CANCION 3 Noche_de_faroles Los_Faroles 2021 188
CANCION 4 Sol_de_invierno Clara_Ruiz 2016 312
CANCION 5 Ruta_del_mar Trio_Austral 2012 275
CANCION 6 Mar_y_mar Clara_Ruiz 2023 199
CANCION 7 Cielo_de_papel Banda_Brisa 2019 252
CANCION 8 Volver_al_sur Los_Faroles 2008 230
ANIOS 2015 2019
ANIOS 2000 2005
LARGAS 4
ANIOS 2020 2030
LARGAS 20
```

La salida es:

```output
Agregada: Lluvia de marzo (Los Faroles, 2019)
Agregada: Camino al puerto (Banda Brisa, 2016)
Agregada: Noche de faroles (Los Faroles, 2021)
Agregada: Sol de invierno (Clara Ruiz, 2016)
Agregada: Ruta del mar (Trio Austral, 2012)
Agregada: Mar y mar (Clara Ruiz, 2023)
Agregada: Cielo de papel (Banda Brisa, 2019)
Agregada: Volver al sur (Los Faroles, 2008)
Entre 2015 y 2019:
  2016: Camino al puerto (Banda Brisa)
  2016: Sol de invierno (Clara Ruiz)
  2019: Lluvia de marzo (Los Faroles)
  2019: Cielo de papel (Banda Brisa)
Nada entre 2000 y 2005
Mas largas:
  5:12 Sol de invierno (Clara Ruiz)
  4:35 Ruta del mar (Trio Austral)
  4:12 Camino al puerto (Banda Brisa)
  4:12 Cielo de papel (Banda Brisa)
Entre 2020 y 2030:
  2021: Noche de faroles (Los Faroles)
  2023: Mar y mar (Clara Ruiz)
Mas largas:
  5:12 Sol de invierno (Clara Ruiz)
  4:35 Ruta del mar (Trio Austral)
  4:12 Camino al puerto (Banda Brisa)
  4:12 Cielo de papel (Banda Brisa)
  3:50 Volver al sur (Los Faroles)
  3:25 Lluvia de marzo (Los Faroles)
  3:19 Mar y mar (Clara Ruiz)
  3:08 Noche de faroles (Los Faroles)
Canciones: 8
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

/* Para recorrer un mapa ordenado de mayor a menor: a va antes que b si es mayor. */
int mayorEntero(void *a, void *b) {
    return *(int *) a > *(int *) b;
}

/* Agrega la canción al final de la lista de un número, como su año o su duración. */
void agregarPorNumero(Map *indice, int numero, Cancion *c) {
    MapPair *par = map_search(indice, &numero);
    List *lista;
    if (par == NULL) {
        int *clave = malloc(sizeof(int));
        *clave = numero;
        lista = list_create();
        map_insert(indice, clave, lista);
    } else {
        lista = par->value;
    }
    list_pushBack(lista, c);
}

/* Libera las claves y las listas de un índice, y el mapa. Las canciones no. */
void liberarIndice(Map *indice) {
    for (MapPair *par = map_first(indice); par != NULL; par = map_next(indice)) {
        free(par->key);
        list_destroy(par->value);
    }
    map_destroy(indice);
}

int main(void) {
    Map *porId = map_create(hash_int, equal_int);
    Map *porArtista = map_create(hash_string, equal_string);
    Map *porAnio = sorted_map_create(lower_int);
    Map *porDuracion = sorted_map_create(mayorEntero);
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
                agregarPorNumero(porAnio, c->anio, c);
                agregarPorNumero(porDuracion, c->segundos, c);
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
        } else if (strcmp(comando, "ANIOS") == 0) {
            int desde, hasta;
            scanf("%d %d", &desde, &hasta);
            int hay = 0;
            for (MapPair *par = map_upper_bound(porAnio, &desde); par != NULL && *(int *) par->key <= hasta;
                 par = map_next(porAnio)) {
                if (!hay) {
                    printf("Entre %d y %d:\n", desde, hasta);
                    hay = 1;
                }
                List *lista = par->value;
                for (Cancion *c = list_first(lista); c != NULL; c = list_next(lista)) {
                    printf("  %d: %s (%s)\n", c->anio, c->titulo, c->artista);
                }
            }
            if (!hay) {
                printf("Nada entre %d y %d\n", desde, hasta);
            }
        } else if (strcmp(comando, "LARGAS") == 0) {
            int k;
            scanf("%d", &k);
            if (map_size(porId) == 0) {
                printf("Catalogo vacio\n");
            } else {
                printf("Mas largas:\n");
                int mostradas = 0;
                for (MapPair *par = map_first(porDuracion); par != NULL && mostradas < k; par = map_next(porDuracion)) {
                    List *lista = par->value;
                    for (Cancion *c = list_first(lista); c != NULL && mostradas < k; c = list_next(lista)) {
                        printf("  %d:%02d %s (%s)\n", c->segundos / 60, c->segundos % 60, c->titulo, c->artista);
                        mostradas++;
                    }
                }
            }
        }
    }
    printf("Canciones: %d\n", map_size(porId));

    liberarIndice(porArtista);
    liberarIndice(porAnio);
    liberarIndice(porDuracion);
    for (MapPair *par = map_first(porId); par != NULL; par = map_next(porId)) {
        free(par->value);
    }
    map_destroy(porId);
    return 0;
}
```

<!-- explicacion -->
Cada mapa ordenado guarda, para cada año o duración, la lista de sus canciones en orden de llegada. `ANIOS` parte con `map_upper_bound` en el primer año mayor o igual que `a` y avanza con `map_next` mientras el año no pase de `b`, así que solo visita los años del rango. `LARGAS` usa un mapa con `mayorEntero` como función de orden, que se recorre de la duración mayor a la menor, y se detiene al mostrar `k` canciones.

Las claves de estos mapas se piden con `malloc` y no apuntan a ninguna canción, porque varias canciones comparten el mismo año o la misma duración. `liberarIndice` libera las claves y las listas de los tres índices, sin tocar las canciones.
