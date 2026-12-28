---
title: Notas por curso
difficulty: media
minutes: 25
tags:
  - map.h
  - structs
  - qsort
summary: Agrupa notas por curso en un mapa de structs y muestra un resumen en orden alfabético.
hints:
  - El mapa va del nombre del curso a un Curso reservado con malloc. La primera vez que aparece un curso, créalo con todo en cero.
  - text: Para el orden alfabético, copia las claves del mapa a un arreglo de char * y ordénalo con qsort, comparando con strcmp.
    after: 2
  - text: El mejor alumno cambia solo si la nota es estrictamente mayor, así el empate queda con el primero.
    after: 3
tests:
  - in: |-
      ana calculo 6.8
      benja fisica 5.5
      cata calculo 4.9
      dani algebra 6.0
      eli calculo 5.1
      fer fisica 6.1
    out: |
      algebra: promedio 6.00 (notas: 1), mejor: dani
      calculo: promedio 5.60 (notas: 3), mejor: ana
      fisica: promedio 5.80 (notas: 2), mejor: fer
  - in: |-
      ana quimica 5.0
      benja quimica 5.0
      cata quimica 4.0
    out: |
      quimica: promedio 4.67 (notas: 3), mejor: ana
  - in: |-
      zoe zoologia 7.0
      ana arte 3.2
      beto biologia 6.6
      carla arte 6.4
      dario biologia 6.6
      ema arte 4.0
    hidden: true
    out: |
      arte: promedio 4.53 (notas: 3), mejor: carla
      biologia: promedio 6.60 (notas: 2), mejor: beto
      zoologia: promedio 7.00 (notas: 1), mejor: zoe
---

Lee registros `alumno curso nota` hasta que se acabe la entrada. Para cada curso, en orden alfabético, muestra su promedio con dos decimales, cuántas notas tiene y quién tiene la mejor. Si hay empate en la mejor nota, gana quien apareció primero. Los nombres son palabras de hasta 20 letras.

Con la entrada:

```
ana calculo 6.8
benja fisica 5.5
cata calculo 4.9
dani algebra 6.0
eli calculo 5.1
fer fisica 6.1
```

La salida es:

```output
algebra: promedio 6.00 (notas: 1), mejor: dani
calculo: promedio 5.60 (notas: 3), mejor: ana
fisica: promedio 5.80 (notas: 2), mejor: fer
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "map.h"

typedef struct {
    double suma;
    int cantidad;
    double mejorNota;
    char mejor[21];
} Curso;

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

int main(void) {
    char alumno[21], curso[21];
    double nota;
    while (scanf("%20s %20s %lf", alumno, curso, &nota) == 3) {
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

typedef struct {
    double suma;
    int cantidad;
    double mejorNota;
    char mejor[21];
} Curso;

char *copiar(const char *texto) {
    char *c = malloc(strlen(texto) + 1);
    strcpy(c, texto);
    return c;
}

Curso *nuevoCurso(void) {
    Curso *c = malloc(sizeof(Curso));
    c->suma = 0;
    c->cantidad = 0;
    c->mejorNota = -1;
    c->mejor[0] = '\0';
    return c;
}

int compararTextos(const void *a, const void *b) {
    return strcmp(*(char **) a, *(char **) b);
}

int main(void) {
    Map *cursos = map_create(hash_string, equal_string);
    char alumno[21], nombre[21];
    double nota;
    while (scanf("%20s %20s %lf", alumno, nombre, &nota) == 3) {
        MapPair *par = map_search(cursos, nombre);
        Curso *c;
        if (par == NULL) {
            c = nuevoCurso();
            map_insert(cursos, copiar(nombre), c);
        } else {
            c = par->value;
        }
        c->suma += nota;
        c->cantidad++;
        if (nota > c->mejorNota) {
            c->mejorNota = nota;
            strcpy(c->mejor, alumno);
        }
    }

    int n = map_size(cursos);
    char **claves = malloc((n + 1) * sizeof(char *));
    int k = 0;
    for (MapPair *par = map_first(cursos); par != NULL; par = map_next(cursos)) {
        claves[k] = par->key;
        k++;
    }
    qsort(claves, n, sizeof(char *), compararTextos);

    for (int i = 0; i < n; i++) {
        Curso *c = map_search(cursos, claves[i])->value;
        printf("%s: promedio %.2f (notas: %d), mejor: %s\n", claves[i],
               c->suma / c->cantidad, c->cantidad, c->mejor);
    }

    free(claves);
    for (MapPair *par = map_first(cursos); par != NULL; par = map_next(cursos)) {
        free(par->key);
        free(par->value);
    }
    map_destroy(cursos);
    return 0;
}
```

<!-- explicacion -->
Cada curso acumula en su struct lo necesario para el resumen: la suma y la cantidad para el promedio, y la mejor nota con su dueño. El esquema es el de agrupar, pero en vez de una lista el valor es un struct que se va actualizando.

Para el orden alfabético, las claves se copian a un arreglo de punteros y se ordenan con `qsort`; después, cada clave se usa para buscar su curso. La mejor nota empieza en -1 para que la primera nota de cualquier curso la reemplace.

<!-- pasos -->
1. Usa el nombre del curso como clave y un struct con sus datos como valor.
2. Si el curso es nuevo, crea su struct con todo en cero e insértalo con una copia del nombre.
3. Con cada nota, actualiza la suma y la cantidad. Si supera a la mejor, guárdala junto con el alumno.
4. Al terminar, copia las claves a un arreglo y ordénalo.
5. Recorre el arreglo ordenado y muestra los datos de cada curso.

<!-- ojo -->
Con empate gana quien apareció primero: una nota igual a la mejor no cambia nada.
