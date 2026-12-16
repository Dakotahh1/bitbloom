---
title: Préstamos de la biblioteca
difficulty: facil
minutes: 15
tags:
  - map.h
  - mapa ordenado
summary: Lleva los préstamos de una biblioteca con dos mapas y muestra quién tiene libros, en orden alfabético.
tests:
  - in: |-
      PRESTA atlas ana
      PRESTA cuentos beto
      PRESTA atlas carla
      PRESTA poemas ana
      PRESTA recetario ana
      DEVUELVE atlas
      PRESTA recetario ana
      DEVUELVE atlas
      DEVUELVE cuentos
      PRESTA atlas carla
    out: |
      atlas prestado a ana
      cuentos prestado a beto
      atlas ya esta prestado a ana
      poemas prestado a ana
      ana ya tiene 2 libros
      ana devuelve atlas
      recetario prestado a ana
      atlas no esta prestado
      beto devuelve cuentos
      atlas prestado a carla
      Con libros prestados:
      ana: 2
      carla: 1
  - in: |-
      PRESTA mapa dani
      DEVUELVE mapa
      DEVUELVE mapa
    out: |
      mapa prestado a dani
      dani devuelve mapa
      mapa no esta prestado
      Nadie tiene libros prestados
  - in: |-
      PRESTA manual carla
      PRESTA comic ana
      PRESTA revista elena
      PRESTA ensayo elena
      DEVUELVE guia
      PRESTA guia dani
      DEVUELVE diccionario
      PRESTA recetario ana
      PRESTA ensayo elena
      PRESTA guia dani
      DEVUELVE cuentos
      DEVUELVE recetario
      DEVUELVE guia
      DEVUELVE cuentos
      DEVUELVE recetario
      PRESTA manual ana
      PRESTA atlas dani
      PRESTA diccionario dani
      PRESTA recetario dani
      DEVUELVE cuentos
      DEVUELVE atlas
      PRESTA biografia beto
      DEVUELVE recetario
      PRESTA cuentos beto
      PRESTA atlas elena
      PRESTA revista elena
      DEVUELVE diccionario
      PRESTA recetario fede
      DEVUELVE guia
      PRESTA poemas elena
      DEVUELVE atlas
      PRESTA ensayo fede
      DEVUELVE poemas
      DEVUELVE guia
      DEVUELVE atlas
      PRESTA guia dani
      DEVUELVE recetario
      PRESTA ensayo ana
      DEVUELVE comic
      PRESTA biografia fede
      PRESTA manual ana
      DEVUELVE biografia
      PRESTA recetario dani
      PRESTA biografia fede
      PRESTA biografia carla
      PRESTA cuentos beto
      PRESTA novela carla
      DEVUELVE novela
      DEVUELVE cuentos
      PRESTA atlas ana
      PRESTA ensayo dani
      PRESTA guia beto
      PRESTA cuentos dani
      DEVUELVE cuentos
      DEVUELVE diccionario
      PRESTA ensayo carla
      PRESTA novela beto
      DEVUELVE novela
      PRESTA poemas carla
      DEVUELVE cuentos
    hidden: true
    out: |
      manual prestado a carla
      comic prestado a ana
      revista prestado a elena
      ensayo prestado a elena
      guia no esta prestado
      guia prestado a dani
      diccionario no esta prestado
      recetario prestado a ana
      ensayo ya esta prestado a elena
      guia ya esta prestado a dani
      cuentos no esta prestado
      ana devuelve recetario
      dani devuelve guia
      cuentos no esta prestado
      recetario no esta prestado
      manual ya esta prestado a carla
      atlas prestado a dani
      diccionario prestado a dani
      dani ya tiene 2 libros
      cuentos no esta prestado
      dani devuelve atlas
      biografia prestado a beto
      recetario no esta prestado
      cuentos prestado a beto
      elena ya tiene 2 libros
      revista ya esta prestado a elena
      dani devuelve diccionario
      recetario prestado a fede
      guia no esta prestado
      elena ya tiene 2 libros
      atlas no esta prestado
      ensayo ya esta prestado a elena
      poemas no esta prestado
      guia no esta prestado
      atlas no esta prestado
      guia prestado a dani
      fede devuelve recetario
      ensayo ya esta prestado a elena
      ana devuelve comic
      biografia ya esta prestado a beto
      manual ya esta prestado a carla
      beto devuelve biografia
      recetario prestado a dani
      biografia prestado a fede
      biografia ya esta prestado a fede
      cuentos ya esta prestado a beto
      novela prestado a carla
      carla devuelve novela
      beto devuelve cuentos
      atlas prestado a ana
      ensayo ya esta prestado a elena
      guia ya esta prestado a dani
      dani ya tiene 2 libros
      cuentos no esta prestado
      diccionario no esta prestado
      ensayo ya esta prestado a elena
      novela prestado a beto
      beto devuelve novela
      poemas prestado a carla
      cuentos no esta prestado
      Con libros prestados:
      ana: 1
      carla: 2
      dani: 2
      elena: 2
      fede: 1
---

Una biblioteca presta libros, y cada persona puede tener a lo más 2 a la vez. Lee comandos hasta que se acabe la entrada:

| Comando                | Qué hace                                                                                       |
| ---------------------- | ---------------------------------------------------------------------------------------------- |
| `PRESTA libro persona` | Si el libro ya está prestado, muestra `libro ya esta prestado a quien`, con quien lo tiene. Si no, y la persona ya tiene 2 libros, muestra `persona ya tiene 2 libros`. Si no, presta el libro y muestra `libro prestado a persona`. |
| `DEVUELVE libro`       | Si el libro está prestado, muestra `quien devuelve libro`. Si no, muestra `libro no esta prestado`. |

Los libros y las personas son palabras de hasta 30 letras. Al final, muestra `Con libros prestados:` y una línea `persona: cantidad` por cada persona que tiene libros, en orden alfabético, o `Nadie tiene libros prestados` si no queda ninguno prestado.

Usa `map.h`: un mapa dice quién tiene cada libro y otro, cuántos libros tiene cada persona. Si el segundo es un mapa ordenado, el reporte final sale en orden.

Con la entrada:

```
PRESTA atlas ana
PRESTA cuentos beto
PRESTA atlas carla
PRESTA poemas ana
PRESTA recetario ana
DEVUELVE atlas
PRESTA recetario ana
DEVUELVE atlas
DEVUELVE cuentos
PRESTA atlas carla
```

La salida es:

```output
atlas prestado a ana
cuentos prestado a beto
atlas ya esta prestado a ana
poemas prestado a ana
ana ya tiene 2 libros
ana devuelve atlas
recetario prestado a ana
atlas no esta prestado
beto devuelve cuentos
atlas prestado a carla
Con libros prestados:
ana: 2
carla: 1
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "map.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    char comando[20], libro[31], persona[31];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "PRESTA") == 0) {
            scanf("%30s %30s", libro, persona);
        } else {
            scanf("%30s", libro);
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
#include "map.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    Map *prestamos = map_create(hash_string, equal_string);   /* libro -> persona */
    Map *cuentas = sorted_map_create(lower_string);            /* persona -> cantidad */
    char comando[20], libro[31], persona[31];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "PRESTA") == 0) {
            scanf("%30s %30s", libro, persona);
            MapPair *prestado = map_search(prestamos, libro);
            MapPair *cuenta = map_search(cuentas, persona);
            if (prestado != NULL) {
                printf("%s ya esta prestado a %s\n", libro, (char *) prestado->value);
            } else if (cuenta != NULL && *(int *) cuenta->value == 2) {
                printf("%s ya tiene 2 libros\n", persona);
            } else {
                map_insert(prestamos, copiar(libro), copiar(persona));
                if (cuenta == NULL) {
                    int *cantidad = malloc(sizeof(int));
                    *cantidad = 1;
                    map_insert(cuentas, copiar(persona), cantidad);
                } else {
                    (*(int *) cuenta->value)++;
                }
                printf("%s prestado a %s\n", libro, persona);
            }
        } else {
            scanf("%30s", libro);
            MapPair *par = map_remove(prestamos, libro);
            if (par == NULL) {
                printf("%s no esta prestado\n", libro);
            } else {
                char *quien = par->value;
                printf("%s devuelve %s\n", quien, libro);
                MapPair *cuenta = map_search(cuentas, quien);
                int *cantidad = cuenta->value;
                (*cantidad)--;
                if (*cantidad == 0) {
                    MapPair *sale = map_remove(cuentas, quien);
                    free(sale->key);
                    free(sale->value);
                    free(sale);
                }
                free(par->key);
                free(par->value);
                free(par);
            }
        }
    }

    if (map_size(cuentas) == 0) {
        printf("Nadie tiene libros prestados\n");
    } else {
        printf("Con libros prestados:\n");
        for (MapPair *par = map_first(cuentas); par != NULL; par = map_next(cuentas)) {
            printf("%s: %d\n", (char *) par->key, *(int *) par->value);
        }
    }

    for (MapPair *par = map_first(prestamos); par != NULL; par = map_next(prestamos)) {
        free(par->key);
        free(par->value);
    }
    for (MapPair *par = map_first(cuentas); par != NULL; par = map_next(cuentas)) {
        free(par->key);
        free(par->value);
    }
    map_destroy(prestamos);
    map_destroy(cuentas);
    return 0;
}
```

<!-- explicacion -->
El mapa de préstamos responde al instante quién tiene un libro, y el de cantidades, cuántos tiene una persona. Al devolver el último libro de alguien, su par sale del mapa ordenado; así, al final basta recorrerlo para tener el reporte en orden alfabético. También se podría dejar la cantidad en 0 y saltar esas personas al mostrar.

Cada clave y cada valor se copian con `malloc` al insertarlos, porque `libro` y `persona` son arreglos que se reutilizan en cada lectura. Al sacar un par, se liberan su clave, su valor y el par.
