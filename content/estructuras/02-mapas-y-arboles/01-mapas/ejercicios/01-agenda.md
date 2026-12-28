---
title: Agenda de contactos
difficulty: facil
minutes: 15
tags:
  - map.h
  - cadenas
summary: Agrega, actualiza, busca y borra contactos en un mapa de nombre a teléfono.
hints:
  - Copia el nombre y el número con copiar antes de guardarlos: los arreglos nombre y numero cambian con cada lectura.
  - text: Para actualizar, busca el par, libera el número viejo y guarda en par->value una copia del nuevo.
    after: 2
  - text: map_remove devuelve el par. Libera su clave, su valor y el par mismo.
    after: 3
tests:
  - in: |-
      AGREGAR ana 912345678
      AGREGAR benja 987654321
      BUSCAR ana
      AGREGAR ana 911112222
      BUSCAR ana
      BORRAR benja
      BUSCAR benja
      BORRAR benja
    out: |
      Nuevo: ana
      Nuevo: benja
      ana: 912345678
      Actualizado: ana
      ana: 911112222
      Borrado: benja
      benja no esta
      benja no esta
      Contactos: 1
  - in: |-
      BUSCAR cata
      AGREGAR cata 955554444
      BORRAR cata
      AGREGAR cata 933332222
      BUSCAR cata
    out: |
      cata no esta
      Nuevo: cata
      Borrado: cata
      Nuevo: cata
      cata: 933332222
      Contactos: 1
  - in: |-
      AGREGAR a 1
      AGREGAR b 2
      AGREGAR c 3
      AGREGAR b 20
      BORRAR a
      AGREGAR d 4
      BUSCAR a
      BUSCAR b
      BUSCAR d
    hidden: true
    out: |
      Nuevo: a
      Nuevo: b
      Nuevo: c
      Actualizado: b
      Borrado: a
      Nuevo: d
      a no esta
      b: 20
      d: 4
      Contactos: 3
---

Una agenda guarda el teléfono de cada contacto. Lee comandos hasta que se acabe la entrada:

| Comando                 | Qué hace                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| `AGREGAR nombre numero` | Si el contacto no existe, lo agrega y muestra `Nuevo: nombre`. Si existe, cambia su número y muestra `Actualizado: nombre`. |
| `BUSCAR nombre`         | Muestra `nombre: numero`, o `nombre no esta`.                                                    |
| `BORRAR nombre`         | Lo elimina y muestra `Borrado: nombre`, o `nombre no esta`.                                      |

Al final muestra cuántos contactos quedaron. Nombres y números son palabras de hasta 20 caracteres. Con la entrada:

```
AGREGAR ana 912345678
AGREGAR benja 987654321
BUSCAR ana
AGREGAR ana 911112222
BUSCAR ana
BORRAR benja
BUSCAR benja
BORRAR benja
```

La salida es:

```output
Nuevo: ana
Nuevo: benja
ana: 912345678
Actualizado: ana
ana: 911112222
Borrado: benja
benja no esta
benja no esta
Contactos: 1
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
    Map *agenda = map_create(hash_string, equal_string);
    char comando[20], nombre[21], numero[21];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "AGREGAR") == 0) {
            scanf("%20s %20s", nombre, numero);
        } else if (strcmp(comando, "BUSCAR") == 0) {
            scanf("%20s", nombre);
        } else if (strcmp(comando, "BORRAR") == 0) {
            scanf("%20s", nombre);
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
    Map *agenda = map_create(hash_string, equal_string);
    char comando[20], nombre[21], numero[21];
    while (scanf("%19s", comando) == 1) {
        if (strcmp(comando, "AGREGAR") == 0) {
            scanf("%20s %20s", nombre, numero);
            MapPair *par = map_search(agenda, nombre);
            if (par == NULL) {
                map_insert(agenda, copiar(nombre), copiar(numero));
                printf("Nuevo: %s\n", nombre);
            } else {
                free(par->value);
                par->value = copiar(numero);
                printf("Actualizado: %s\n", nombre);
            }
        } else if (strcmp(comando, "BUSCAR") == 0) {
            scanf("%20s", nombre);
            MapPair *par = map_search(agenda, nombre);
            if (par == NULL) {
                printf("%s no esta\n", nombre);
            } else {
                printf("%s: %s\n", nombre, (char *) par->value);
            }
        } else if (strcmp(comando, "BORRAR") == 0) {
            scanf("%20s", nombre);
            MapPair *par = map_remove(agenda, nombre);
            if (par == NULL) {
                printf("%s no esta\n", nombre);
            } else {
                free(par->key);
                free(par->value);
                free(par);
                printf("Borrado: %s\n", nombre);
            }
        }
    }
    printf("Contactos: %d\n", map_size(agenda));

    for (MapPair *par = map_first(agenda); par != NULL; par = map_next(agenda)) {
        free(par->key);
        free(par->value);
    }
    map_destroy(agenda);
    return 0;
}
```

<!-- explicacion -->
`AGREGAR` sigue el esquema de buscar o crear. Como `map_insert` no reemplaza un par existente, actualizar es cambiar el campo `value` del par encontrado, liberando antes el número viejo para no perder memoria.

La clave se copia una sola vez, cuando el contacto es nuevo. Al borrar, `map_remove` entrega el par completo: la clave, el valor y el par son tuyos desde ese momento, y se liberan los tres.

<!-- pasos -->
1. Al agregar, busca el nombre. Si no está, inserta copias del nombre y del número. Si está, cambia solo el número.
2. Al buscar, muestra el número o avisa que no está.
3. Al borrar, saca el par del mapa. Lo que te devuelve queda a tu cargo: libéralo.
4. Al final muestra cuántos quedaron, y libera las claves y los valores que siguen en el mapa.

<!-- ojo -->
Cuando cambias un número, el anterior ya no lo usa nadie: hay que liberarlo antes de perderlo.
