---
title: 'Parte 3: palabras y borrado'
difficulty: dificil
minutes: 60
tags:
  - map.h
  - list.h
  - memoria
summary: Agrega un índice con las palabras de los títulos y quita canciones de todos los índices.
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
      PALABRA mar
      PALABRA DE
      QUITAR 6
      PALABRA mar
      ARTISTA Clara_Ruiz
      QUITAR 4
      ARTISTA Clara_Ruiz
      ANIOS 2016 2016
      LARGAS 2
      QUITAR 6
      PALABRA sol
    out: |
      Agregada: Lluvia de marzo (Los Faroles, 2019)
      Agregada: Camino al puerto (Banda Brisa, 2016)
      Agregada: Noche de faroles (Los Faroles, 2021)
      Agregada: Sol de invierno (Clara Ruiz, 2016)
      Agregada: Ruta del mar (Trio Austral, 2012)
      Agregada: Mar y mar (Clara Ruiz, 2023)
      Agregada: Cielo de papel (Banda Brisa, 2019)
      Agregada: Volver al sur (Los Faroles, 2008)
      Titulos con mar:
        5: Ruta del mar (Trio Austral)
        6: Mar y mar (Clara Ruiz)
      Titulos con de:
        1: Lluvia de marzo (Los Faroles)
        3: Noche de faroles (Los Faroles)
        4: Sol de invierno (Clara Ruiz)
        7: Cielo de papel (Banda Brisa)
      Quitada: Mar y mar
      Titulos con mar:
        5: Ruta del mar (Trio Austral)
      Clara Ruiz:
        4: Sol de invierno (2016)
      Quitada: Sol de invierno
      No hay canciones de Clara Ruiz
      Entre 2016 y 2016:
        2016: Camino al puerto (Banda Brisa)
      Mas largas:
        4:35 Ruta del mar (Trio Austral)
        4:12 Camino al puerto (Banda Brisa)
      No existe la cancion 6
      Ningun titulo con sol
      Canciones: 6
  - in: |-
      CANCION 1 Luz_del_sur Nube_Gris 2001 200
      CANCION 2 Luz_y_luz Nube_Gris 2002 210
      PALABRA luz
      QUITAR 1
      QUITAR 2
      LARGAS 3
      ARTISTA Nube_Gris
      PALABRA luz
      ANIOS 2000 2010
      CANCION 1 Rio_de_luz Duo_Lunar 2005 180
      PALABRA LUZ
      BUSCAR 1
      LARGAS 1
    out: |
      Agregada: Luz del sur (Nube Gris, 2001)
      Agregada: Luz y luz (Nube Gris, 2002)
      Titulos con luz:
        1: Luz del sur (Nube Gris)
        2: Luz y luz (Nube Gris)
      Quitada: Luz del sur
      Quitada: Luz y luz
      Catalogo vacio
      No hay canciones de Nube Gris
      Ningun titulo con luz
      Nada entre 2000 y 2010
      Agregada: Rio de luz (Duo Lunar, 2005)
      Titulos con luz:
        1: Rio de luz (Duo Lunar)
      1: Rio de luz - Duo Lunar (2005, 3:00)
      Mas largas:
        3:00 Rio de luz (Duo Lunar)
      Canciones: 1
  - in: |-
      CANCION 1 Tiempo Trio_Austral 1999 325
      CANCION 3 Dia Nube_Gris 2002 185
      CANCION 10 Mar_de_dia_del_calle Duo_Lunar 2009 280
      CANCION 27 Puerto_de_noche_de_rio Clara_Ruiz 2001 200
      CANCION 22 Rio_en_cielo Banda_Brisa 2018 205
      CANCION 27 Verano_en_mar_de_camino Clara_Ruiz 1999 200
      CANCION 10 Rio Los_Faroles 2018 285
      CANCION 56 Fuego_del_puerto_y_norte Banda_Brisa 2005 310
      CANCION 53 Cielo_de_lluvia Clara_Ruiz 2004 235
      CANCION 37 Rio_al_puerto Duo_Lunar 1998 225
      CANCION 58 Camino_en_calle_al_sol Banda_Brisa 2001 155
      CANCION 59 Invierno_de_rio Clara_Ruiz 2024 225
      CANCION 42 Puerto Trio_Austral 2001 235
      CANCION 29 Rio Nube_Gris 2017 180
      CANCION 18 Noche_de_puerto_del_sur Banda_Brisa 2017 185
      CANCION 31 Mar_en_casa Clara_Ruiz 2022 245
      QUITAR 3
      ARTISTA Trio_Austral
      CANCION 64 Luz_y_tiempo Clara_Ruiz 2002 150
      ARTISTA Trio_Austral
      LARGAS 4
      CANCION 6 Dia Nube_Gris 2022 305
      BUSCAR 10
      ANIOS 2009 2011
      QUITAR 18
      QUITAR 64
      QUITAR 64
      PALABRA cielo
      QUITAR 37
      QUITAR 58
      CANCION 48 Noche_al_puerto_al_rio Nube_Gris 2019 190
      BUSCAR 27
      PALABRA PUERTO
      PALABRA viento
      LARGAS 5
      ANIOS 2007 2007
      BUSCAR 31
      LARGAS 3
      QUITAR 10
      PALABRA estrella
      ANIOS 2015 2015
      QUITAR 42
      ANIOS 2005 2008
      PALABRA norte
      PALABRA noche
      ARTISTA Banda_Brisa
    hidden: true
    out: |
      Agregada: Tiempo (Trio Austral, 1999)
      Agregada: Dia (Nube Gris, 2002)
      Agregada: Mar de dia del calle (Duo Lunar, 2009)
      Agregada: Puerto de noche de rio (Clara Ruiz, 2001)
      Agregada: Rio en cielo (Banda Brisa, 2018)
      Ya existe la cancion 27
      Ya existe la cancion 10
      Agregada: Fuego del puerto y norte (Banda Brisa, 2005)
      Agregada: Cielo de lluvia (Clara Ruiz, 2004)
      Agregada: Rio al puerto (Duo Lunar, 1998)
      Agregada: Camino en calle al sol (Banda Brisa, 2001)
      Agregada: Invierno de rio (Clara Ruiz, 2024)
      Agregada: Puerto (Trio Austral, 2001)
      Agregada: Rio (Nube Gris, 2017)
      Agregada: Noche de puerto del sur (Banda Brisa, 2017)
      Agregada: Mar en casa (Clara Ruiz, 2022)
      Quitada: Dia
      Trio Austral:
        1: Tiempo (1999)
        42: Puerto (2001)
      Agregada: Luz y tiempo (Clara Ruiz, 2002)
      Trio Austral:
        1: Tiempo (1999)
        42: Puerto (2001)
      Mas largas:
        5:25 Tiempo (Trio Austral)
        5:10 Fuego del puerto y norte (Banda Brisa)
        4:40 Mar de dia del calle (Duo Lunar)
        4:05 Mar en casa (Clara Ruiz)
      Agregada: Dia (Nube Gris, 2022)
      10: Mar de dia del calle - Duo Lunar (2009, 4:40)
      Entre 2009 y 2011:
        2009: Mar de dia del calle (Duo Lunar)
      Quitada: Noche de puerto del sur
      Quitada: Luz y tiempo
      No existe la cancion 64
      Titulos con cielo:
        22: Rio en cielo (Banda Brisa)
        53: Cielo de lluvia (Clara Ruiz)
      Quitada: Rio al puerto
      Quitada: Camino en calle al sol
      Agregada: Noche al puerto al rio (Nube Gris, 2019)
      27: Puerto de noche de rio - Clara Ruiz (2001, 3:20)
      Titulos con puerto:
        27: Puerto de noche de rio (Clara Ruiz)
        56: Fuego del puerto y norte (Banda Brisa)
        42: Puerto (Trio Austral)
        48: Noche al puerto al rio (Nube Gris)
      Ningun titulo con viento
      Mas largas:
        5:25 Tiempo (Trio Austral)
        5:10 Fuego del puerto y norte (Banda Brisa)
        5:05 Dia (Nube Gris)
        4:40 Mar de dia del calle (Duo Lunar)
        4:05 Mar en casa (Clara Ruiz)
      Nada entre 2007 y 2007
      31: Mar en casa - Clara Ruiz (2022, 4:05)
      Mas largas:
        5:25 Tiempo (Trio Austral)
        5:10 Fuego del puerto y norte (Banda Brisa)
        5:05 Dia (Nube Gris)
      Quitada: Mar de dia del calle
      Ningun titulo con estrella
      Nada entre 2015 y 2015
      Quitada: Puerto
      Entre 2005 y 2008:
        2005: Fuego del puerto y norte (Banda Brisa)
      Titulos con norte:
        56: Fuego del puerto y norte (Banda Brisa)
      Titulos con noche:
        27: Puerto de noche de rio (Clara Ruiz)
        48: Noche al puerto al rio (Nube Gris)
      Banda Brisa:
        22: Rio en cielo (2018)
        56: Fuego del puerto y norte (2005)
      Canciones: 10
  - in: |-
      CANCION 5 Puerto Clara_Ruiz 2017 210
      CANCION 32 Luz_de_noche_al_casa Clara_Ruiz 2021 160
      CANCION 34 Tiempo_en_luz Nube_Gris 2019 180
      CANCION 34 Luz_del_viento Banda_Brisa 2009 170
      CANCION 22 Noche Nube_Gris 1998 190
      CANCION 29 Luz_de_mar Nube_Gris 2006 205
      CANCION 11 Fuego_y_camino Nube_Gris 2021 225
      CANCION 37 Verano_de_mar_en_viento Banda_Brisa 2004 230
      CANCION 6 Cielo_y_viento_y_sol Trio_Austral 1995 195
      CANCION 29 Camino_de_mar_del_lluvia Los_Faroles 2012 225
      CANCION 10 Rio Banda_Brisa 2013 155
      CANCION 32 Luz_en_sur_al_tiempo Trio_Austral 2024 210
      CANCION 40 Sur_en_casa_del_cielo Trio_Austral 2007 295
      CANCION 47 Norte Nube_Gris 1999 300
      CANCION 44 Norte_al_dia_en_cielo Los_Faroles 2010 155
      CANCION 7 Luz_del_sur_y_cielo Trio_Austral 2007 170
      CANCION 21 Luna Clara_Ruiz 2004 170
      CANCION 59 Casa Banda_Brisa 2019 325
      CANCION 38 Lluvia_al_rio Los_Faroles 2021 155
      CANCION 39 Camino Los_Faroles 2023 300
      CANCION 47 Puerto_en_sur_y_cielo Los_Faroles 2007 230
      CANCION 13 Papel Banda_Brisa 2014 260
      CANCION 4 Fuego_de_luz_y_lluvia Los_Faroles 2012 165
      CANCION 9 Norte Duo_Lunar 2023 180
      CANCION 33 Cielo_al_papel_de_viento Nube_Gris 2000 205
      CANCION 33 Sol Banda_Brisa 1995 150
      CANCION 16 Sur_en_norte Banda_Brisa 2014 150
      CANCION 40 Norte Los_Faroles 2012 280
      CANCION 2 Camino Los_Faroles 2016 310
      CANCION 59 Cielo_en_tiempo Los_Faroles 2015 310
      QUITAR 2
      CANCION 58 Lluvia_del_puerto_al_sol Duo_Lunar 2007 205
      BUSCAR 47
      QUITAR 59
      CANCION 28 Tiempo_en_noche Los_Faroles 2011 240
      QUITAR 6
      LARGAS 3
      LARGAS 6
      ANIOS 1990 1997
      CANCION 20 Mar Trio_Austral 2002 170
      BUSCAR 22
      LARGAS 2
      LARGAS 4
      QUITAR 28
      PALABRA tiempo
      QUITAR 33
      LARGAS 6
      CANCION 45 Norte_de_norte_y_invierno Banda_Brisa 2020 325
      ARTISTA Duo_Lunar
      BUSCAR 9
      BUSCAR 99
      LARGAS 3
      ARTISTA Banda_Brisa
      QUITAR 38
      PALABRA DE
      ARTISTA Duo_Lunar
      PALABRA norte
      ARTISTA Nube_Gris
      BUSCAR 4
      PALABRA puerto
      CANCION 16 Papel_de_calle_del_rio Los_Faroles 2018 190
      QUITAR 10
      CANCION 17 Luna_en_calle Trio_Austral 2000 195
      LARGAS 6
      CANCION 57 Invierno_de_noche_del_lluvia Clara_Ruiz 1998 280
      CANCION 45 Tiempo Nube_Gris 2008 320
      ARTISTA Clara_Ruiz
      PALABRA DEL
      CANCION 60 Cielo_y_noche_en_puerto Clara_Ruiz 2009 200
      PALABRA cielo
      BUSCAR 44
      PALABRA calle
      QUITAR 59
      ARTISTA Trio_Austral
      ANIOS 1995 1995
    hidden: true
    out: |
      Agregada: Puerto (Clara Ruiz, 2017)
      Agregada: Luz de noche al casa (Clara Ruiz, 2021)
      Agregada: Tiempo en luz (Nube Gris, 2019)
      Ya existe la cancion 34
      Agregada: Noche (Nube Gris, 1998)
      Agregada: Luz de mar (Nube Gris, 2006)
      Agregada: Fuego y camino (Nube Gris, 2021)
      Agregada: Verano de mar en viento (Banda Brisa, 2004)
      Agregada: Cielo y viento y sol (Trio Austral, 1995)
      Ya existe la cancion 29
      Agregada: Rio (Banda Brisa, 2013)
      Ya existe la cancion 32
      Agregada: Sur en casa del cielo (Trio Austral, 2007)
      Agregada: Norte (Nube Gris, 1999)
      Agregada: Norte al dia en cielo (Los Faroles, 2010)
      Agregada: Luz del sur y cielo (Trio Austral, 2007)
      Agregada: Luna (Clara Ruiz, 2004)
      Agregada: Casa (Banda Brisa, 2019)
      Agregada: Lluvia al rio (Los Faroles, 2021)
      Agregada: Camino (Los Faroles, 2023)
      Ya existe la cancion 47
      Agregada: Papel (Banda Brisa, 2014)
      Agregada: Fuego de luz y lluvia (Los Faroles, 2012)
      Agregada: Norte (Duo Lunar, 2023)
      Agregada: Cielo al papel de viento (Nube Gris, 2000)
      Ya existe la cancion 33
      Agregada: Sur en norte (Banda Brisa, 2014)
      Ya existe la cancion 40
      Agregada: Camino (Los Faroles, 2016)
      Ya existe la cancion 59
      Quitada: Camino
      Agregada: Lluvia del puerto al sol (Duo Lunar, 2007)
      47: Norte - Nube Gris (1999, 5:00)
      Quitada: Casa
      Agregada: Tiempo en noche (Los Faroles, 2011)
      Quitada: Cielo y viento y sol
      Mas largas:
        5:00 Norte (Nube Gris)
        5:00 Camino (Los Faroles)
        4:55 Sur en casa del cielo (Trio Austral)
      Mas largas:
        5:00 Norte (Nube Gris)
        5:00 Camino (Los Faroles)
        4:55 Sur en casa del cielo (Trio Austral)
        4:20 Papel (Banda Brisa)
        4:00 Tiempo en noche (Los Faroles)
        3:50 Verano de mar en viento (Banda Brisa)
      Nada entre 1990 y 1997
      Agregada: Mar (Trio Austral, 2002)
      22: Noche - Nube Gris (1998, 3:10)
      Mas largas:
        5:00 Norte (Nube Gris)
        5:00 Camino (Los Faroles)
      Mas largas:
        5:00 Norte (Nube Gris)
        5:00 Camino (Los Faroles)
        4:55 Sur en casa del cielo (Trio Austral)
        4:20 Papel (Banda Brisa)
      Quitada: Tiempo en noche
      Titulos con tiempo:
        34: Tiempo en luz (Nube Gris)
      Quitada: Cielo al papel de viento
      Mas largas:
        5:00 Norte (Nube Gris)
        5:00 Camino (Los Faroles)
        4:55 Sur en casa del cielo (Trio Austral)
        4:20 Papel (Banda Brisa)
        3:50 Verano de mar en viento (Banda Brisa)
        3:45 Fuego y camino (Nube Gris)
      Agregada: Norte de norte y invierno (Banda Brisa, 2020)
      Duo Lunar:
        9: Norte (2023)
        58: Lluvia del puerto al sol (2007)
      9: Norte - Duo Lunar (2023, 3:00)
      No existe la cancion 99
      Mas largas:
        5:25 Norte de norte y invierno (Banda Brisa)
        5:00 Norte (Nube Gris)
        5:00 Camino (Los Faroles)
      Banda Brisa:
        37: Verano de mar en viento (2004)
        10: Rio (2013)
        13: Papel (2014)
        16: Sur en norte (2014)
        45: Norte de norte y invierno (2020)
      Quitada: Lluvia al rio
      Titulos con de:
        32: Luz de noche al casa (Clara Ruiz)
        29: Luz de mar (Nube Gris)
        37: Verano de mar en viento (Banda Brisa)
        4: Fuego de luz y lluvia (Los Faroles)
        45: Norte de norte y invierno (Banda Brisa)
      Duo Lunar:
        9: Norte (2023)
        58: Lluvia del puerto al sol (2007)
      Titulos con norte:
        47: Norte (Nube Gris)
        44: Norte al dia en cielo (Los Faroles)
        9: Norte (Duo Lunar)
        16: Sur en norte (Banda Brisa)
        45: Norte de norte y invierno (Banda Brisa)
      Nube Gris:
        34: Tiempo en luz (2019)
        22: Noche (1998)
        29: Luz de mar (2006)
        11: Fuego y camino (2021)
        47: Norte (1999)
      4: Fuego de luz y lluvia - Los Faroles (2012, 2:45)
      Titulos con puerto:
        5: Puerto (Clara Ruiz)
        58: Lluvia del puerto al sol (Duo Lunar)
      Ya existe la cancion 16
      Quitada: Rio
      Agregada: Luna en calle (Trio Austral, 2000)
      Mas largas:
        5:25 Norte de norte y invierno (Banda Brisa)
        5:00 Norte (Nube Gris)
        5:00 Camino (Los Faroles)
        4:55 Sur en casa del cielo (Trio Austral)
        4:20 Papel (Banda Brisa)
        3:50 Verano de mar en viento (Banda Brisa)
      Agregada: Invierno de noche del lluvia (Clara Ruiz, 1998)
      Ya existe la cancion 45
      Clara Ruiz:
        5: Puerto (2017)
        32: Luz de noche al casa (2021)
        21: Luna (2004)
        57: Invierno de noche del lluvia (1998)
      Titulos con del:
        40: Sur en casa del cielo (Trio Austral)
        7: Luz del sur y cielo (Trio Austral)
        58: Lluvia del puerto al sol (Duo Lunar)
        57: Invierno de noche del lluvia (Clara Ruiz)
      Agregada: Cielo y noche en puerto (Clara Ruiz, 2009)
      Titulos con cielo:
        40: Sur en casa del cielo (Trio Austral)
        44: Norte al dia en cielo (Los Faroles)
        7: Luz del sur y cielo (Trio Austral)
        60: Cielo y noche en puerto (Clara Ruiz)
      44: Norte al dia en cielo - Los Faroles (2010, 2:35)
      Titulos con calle:
        17: Luna en calle (Trio Austral)
      No existe la cancion 59
      Trio Austral:
        40: Sur en casa del cielo (2007)
        7: Luz del sur y cielo (2007)
        20: Mar (2002)
        17: Luna en calle (2000)
      Nada entre 1995 y 1995
      Canciones: 23
---

La plantilla es la solución de la parte 2. Agrega dos comandos:

| Comando     | Qué hace                                                                                       |
| ----------- | ---------------------------------------------------------------------------------------------- |
| `PALABRA w` | Muestra `Titulos con w:` y, debajo, cada canción cuyo título tiene la palabra `w`, como `  id: titulo (artista)`, en el orden en que se registraron. Si no hay ninguna, muestra `Ningun titulo con w`. |
| `QUITAR id` | Saca la canción del catálogo y de todas las búsquedas, la libera y muestra `Quitada: titulo`, o `No existe la cancion id`. |

Las palabras de un título son las partes separadas por espacios, y se comparan sin distinguir mayúsculas de minúsculas, así que `w` se muestra en minúsculas. La palabra tiene que estar completa: `marzo` no tiene la palabra `mar`. En `Mar y mar` la palabra `mar` aparece dos veces, pero la canción se muestra una sola vez.

`PALABRA` no debe recorrer todo el catálogo: arma un índice de palabras al registrar cada canción. Después de `QUITAR`, ningún comando debe mostrar la canción quitada, y un artista, año o palabra que se quedó sin canciones funciona como si nunca hubiera existido. Un número quitado se puede volver a registrar.

Lo demás funciona igual que en la parte 2. Con la entrada:

```
CANCION 1 Lluvia_de_marzo Los_Faroles 2019 205
CANCION 2 Camino_al_puerto Banda_Brisa 2016 252
CANCION 3 Noche_de_faroles Los_Faroles 2021 188
CANCION 4 Sol_de_invierno Clara_Ruiz 2016 312
CANCION 5 Ruta_del_mar Trio_Austral 2012 275
CANCION 6 Mar_y_mar Clara_Ruiz 2023 199
CANCION 7 Cielo_de_papel Banda_Brisa 2019 252
CANCION 8 Volver_al_sur Los_Faroles 2008 230
PALABRA mar
PALABRA DE
QUITAR 6
PALABRA mar
ARTISTA Clara_Ruiz
QUITAR 4
ARTISTA Clara_Ruiz
ANIOS 2016 2016
LARGAS 2
QUITAR 6
PALABRA sol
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
Titulos con mar:
  5: Ruta del mar (Trio Austral)
  6: Mar y mar (Clara Ruiz)
Titulos con de:
  1: Lluvia de marzo (Los Faroles)
  3: Noche de faroles (Los Faroles)
  4: Sol de invierno (Clara Ruiz)
  7: Cielo de papel (Banda Brisa)
Quitada: Mar y mar
Titulos con mar:
  5: Ruta del mar (Trio Austral)
Clara Ruiz:
  4: Sol de invierno (2016)
Quitada: Sol de invierno
No hay canciones de Clara Ruiz
Entre 2016 y 2016:
  2016: Camino al puerto (Banda Brisa)
Mas largas:
  4:35 Ruta del mar (Trio Austral)
  4:12 Camino al puerto (Banda Brisa)
No existe la cancion 6
Ningun titulo con sol
Canciones: 6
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

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>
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

/* Pasa un texto a minúsculas. */
void aMinusculas(char *texto) {
    for (int i = 0; texto[i] != '\0'; i++) {
        texto[i] = tolower((unsigned char) texto[i]);
    }
}

/* Separa el título en palabras en minúsculas y devuelve cuántas son. */
int palabrasDe(const char *titulo, char palabras[][51]) {
    char copia[51];
    strcpy(copia, titulo);
    int n = 0;
    for (char *p = strtok(copia, " "); p != NULL; p = strtok(NULL, " ")) {
        strcpy(palabras[n], p);
        aMinusculas(palabras[n]);
        n++;
    }
    return n;
}

/* Agrega la canción a la lista de una palabra, una sola vez aunque la palabra se repita en el título. */
void agregarPorPalabra(Map *porPalabra, char *palabra, Cancion *c) {
    MapPair *par = map_search(porPalabra, palabra);
    List *lista;
    if (par == NULL) {
        lista = list_create();
        map_insert(porPalabra, copiar(palabra), lista);
    } else {
        lista = par->value;
        if (list_last(lista) == c) {
            return;
        }
    }
    list_pushBack(lista, c);
}

/* Saca la canción de la lista de esa clave. Si la lista queda vacía, saca la clave del índice. */
void quitarDeIndice(Map *indice, void *clave, Cancion *c) {
    MapPair *par = map_search(indice, clave);
    if (par == NULL) {
        return;
    }
    List *lista = par->value;
    for (Cancion *actual = list_first(lista); actual != NULL; actual = list_next(lista)) {
        if (actual == c) {
            list_popCurrent(lista);
            break;
        }
    }
    if (list_size(lista) == 0) {
        MapPair *sale = map_remove(indice, clave);
        free(sale->key);
        list_destroy(sale->value);
        free(sale);
    }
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
    Map *porPalabra = map_create(hash_string, equal_string);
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
                char palabras[25][51];
                int n = palabrasDe(c->titulo, palabras);
                for (int i = 0; i < n; i++) {
                    agregarPorPalabra(porPalabra, palabras[i], c);
                }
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
        } else if (strcmp(comando, "PALABRA") == 0) {
            char palabra[51];
            scanf("%50s", palabra);
            aMinusculas(palabra);
            MapPair *par = map_search(porPalabra, palabra);
            if (par == NULL) {
                printf("Ningun titulo con %s\n", palabra);
            } else {
                printf("Titulos con %s:\n", palabra);
                List *lista = par->value;
                for (Cancion *c = list_first(lista); c != NULL; c = list_next(lista)) {
                    printf("  %d: %s (%s)\n", c->id, c->titulo, c->artista);
                }
            }
        } else if (strcmp(comando, "QUITAR") == 0) {
            int id;
            scanf("%d", &id);
            MapPair *par = map_remove(porId, &id);
            if (par == NULL) {
                printf("No existe la cancion %d\n", id);
            } else {
                Cancion *c = par->value;
                free(par);
                quitarDeIndice(porArtista, c->artista, c);
                quitarDeIndice(porAnio, &c->anio, c);
                quitarDeIndice(porDuracion, &c->segundos, c);
                char palabras[25][51];
                int n = palabrasDe(c->titulo, palabras);
                for (int i = 0; i < n; i++) {
                    quitarDeIndice(porPalabra, palabras[i], c);
                }
                printf("Quitada: %s\n", c->titulo);
                free(c);
            }
        }
    }
    printf("Canciones: %d\n", map_size(porId));

    liberarIndice(porArtista);
    liberarIndice(porAnio);
    liberarIndice(porDuracion);
    liberarIndice(porPalabra);
    for (MapPair *par = map_first(porId); par != NULL; par = map_next(porId)) {
        free(par->value);
    }
    map_destroy(porId);
    return 0;
}
```

<!-- explicacion -->
El índice de palabras es otro mapa con listas. Al registrar una canción, `palabrasDe` separa su título con `strtok` sobre una copia y pasa cada palabra a minúsculas, y la canción se agrega a la lista de cada palabra. Si una palabra se repite en el título, la canción ya es la última de esa lista y no se agrega otra vez.

Para quitar, la canción sale primero del mapa por número y después de la lista de su artista, de su año, de su duración y de cada palabra de su título, con la misma función `quitarDeIndice` para todos los índices. Si una lista queda vacía, la clave sale de su mapa y se liberan la clave y la lista. Por eso cada índice necesita sus propias claves: si una clave apuntara a un campo de una canción, al liberarla quedaría apuntando a memoria liberada.
