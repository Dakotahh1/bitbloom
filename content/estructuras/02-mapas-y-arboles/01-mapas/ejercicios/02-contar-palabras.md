---
title: Contar palabras
difficulty: facil
minutes: 15
tags:
  - map.h
  - list.h
summary: Cuenta cuántas veces aparece cada palabra y muéstralas en el orden en que llegaron.
hints:
  - El mapa va de palabra a un entero con su cuenta. Una lista aparte guarda las palabras en el orden en que aparecieron por primera vez.
  - text: Las dos estructuras pueden guardar el mismo puntero a la palabra copiada. Al final libéralo una sola vez.
    after: 2
tests:
  - in: la casa de la pradera y la casa de campo
    out: |
      la: 3
      casa: 2
      de: 2
      pradera: 1
      y: 1
      campo: 1
      Distintas: 6
  - in: |-
      uno
      dos dos
      tres tres tres
    out: |
      uno: 1
      dos: 2
      tres: 3
      Distintas: 3
  - in: hola
    hidden: true
    out: |
      hola: 1
      Distintas: 1
  - in: a b a b a b c c a
    hidden: true
    out: |
      a: 4
      b: 3
      c: 2
      Distintas: 3
---

Lee palabras hasta que se acabe la entrada y muestra cuántas veces aparece cada una, en el orden en que aparecieron por primera vez. Al final muestra cuántas palabras distintas hubo. Las palabras están en minúsculas y tienen hasta 30 letras.

Con la entrada:

```
la casa de la pradera y la casa de campo
```

La salida es:

```output
la: 3
casa: 2
de: 2
pradera: 1
y: 1
campo: 1
Distintas: 6
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "map.h"
#include "list.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

int main(void) {
    char palabra[31];
    while (scanf("%30s", palabra) == 1) {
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
#include "list.h"

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int *nuevoEntero(int valor) {
    int *p = malloc(sizeof(int));
    *p = valor;
    return p;
}

int main(void) {
    Map *cuenta = map_create(hash_string, equal_string);
    List *orden = list_create();
    char palabra[31];
    while (scanf("%30s", palabra) == 1) {
        MapPair *par = map_search(cuenta, palabra);
        if (par == NULL) {
            char *clave = copiar(palabra);
            map_insert(cuenta, clave, nuevoEntero(1));
            list_pushBack(orden, clave);
        } else {
            int *veces = par->value;
            (*veces)++;
        }
    }

    for (char *p = list_first(orden); p != NULL; p = list_next(orden)) {
        MapPair *par = map_search(cuenta, p);
        printf("%s: %d\n", p, *(int *) par->value);
    }
    printf("Distintas: %d\n", map_size(cuenta));

    for (MapPair *par = map_first(cuenta); par != NULL; par = map_next(cuenta)) {
        free(par->key);
        free(par->value);
    }
    map_destroy(cuenta);
    list_destroy(orden);
    return 0;
}
```

<!-- explicacion -->
Es el esquema de contar de la lección: buscar, y crear con cuenta 1 o sumar 1. La palabra se copia solo cuando es nueva, y esa copia la comparten el mapa, como clave, y la lista, que recuerda el orden.

Por eso la memoria se libera recorriendo el mapa, y la lista se destruye sin liberar sus datos: si se liberaran por los dos lados, cada palabra se liberaría dos veces.

<!-- pasos -->
1. Crea un mapa para las cuentas y una lista para recordar el orden.
2. Busca cada palabra que lees. Si está, suma uno a su cuenta.
3. Si no está, cópiala, agrégala al mapa con cuenta uno y ponla también en la lista.
4. Al terminar, recorre la lista y pídele al mapa la cuenta de cada palabra.
5. Muestra cuántas claves tiene el mapa y libera la memoria.

<!-- ojo -->
El mapa y la lista guardan la misma copia de cada palabra, así que se libera una sola vez.
