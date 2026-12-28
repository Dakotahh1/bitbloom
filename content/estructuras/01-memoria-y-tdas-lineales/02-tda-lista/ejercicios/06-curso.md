---
title: Aprobados y reprobados
difficulty: media
minutes: 14
tags:
  - list.h
  - structs
summary: Guarda alumnos en una lista y sepáralos en dos listas que comparten los mismos structs.
hints:
  - Crea cada alumno con crearAlumno y guárdalo en la lista curso. Después recórrela y pon cada puntero en aprobados o en reprobados.
  - text: Las dos listas nuevas guardan los mismos punteros que curso. Al final libera los alumnos recorriendo solo curso.
    after: 2
tests:
  - in: |-
      5
      Antonia 5.5
      Bruno 3.2
      Carla 4.0
      Dante 6.8
      Elisa 2.9
    out: |
      Aprobados: Antonia Carla Dante
      Reprobados: Bruno Elisa
      Promedio: 4.5
  - in: |-
      2
      Fabian 7.0
      Gloria 6.2
    out: |
      Aprobados: Fabian Gloria
      Reprobados: -
      Promedio: 6.6
  - in: |-
      3
      Hugo 1.0
      Ines 3.9
      Javier 2.0
    hidden: true
    out: |
      Aprobados: -
      Reprobados: Hugo Ines Javier
      Promedio: 2.3
---

Lee `n` alumnos con su nombre (una palabra) y su nota, y guárdalos en una lista llamada `curso`. Después arma dos listas nuevas, `aprobados` (nota 4.0 o más) y `reprobados`, **sin copiar los structs**: las dos guardan punteros a los mismos alumnos de `curso`.

Muestra cada grupo en el orden de llegada y el promedio del curso con un decimal. Si un grupo está vacío, muestra `-` en su lugar.

Con la entrada:

```
5
Antonia 5.5
Bruno 3.2
Carla 4.0
Dante 6.8
Elisa 2.9
```

La salida es:

```output
Aprobados: Antonia Carla Dante
Reprobados: Bruno Elisa
Promedio: 4.5
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"

typedef struct {
    char nombre[30];
    double nota;
} Alumno;

Alumno *crearAlumno(const char *nombre, double nota) {
    Alumno *a = malloc(sizeof(Alumno));
    strcpy(a->nombre, nombre);
    a->nota = nota;
    return a;
}

int main(void) {
    List *curso = list_create();
    List *aprobados = list_create();
    List *reprobados = list_create();

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "list.h"

typedef struct {
    char nombre[30];
    double nota;
} Alumno;

Alumno *crearAlumno(const char *nombre, double nota) {
    Alumno *a = malloc(sizeof(Alumno));
    strcpy(a->nombre, nombre);
    a->nota = nota;
    return a;
}

void mostrarGrupo(const char *titulo, List *grupo) {
    printf("%s:", titulo);
    if (list_size(grupo) == 0) {
        printf(" -");
    }
    for (Alumno *a = list_first(grupo); a != NULL; a = list_next(grupo)) {
        printf(" %s", a->nombre);
    }
    printf("\n");
}

int main(void) {
    List *curso = list_create();
    List *aprobados = list_create();
    List *reprobados = list_create();

    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        char nombre[30];
        double nota;
        scanf("%29s %lf", nombre, &nota);
        list_pushBack(curso, crearAlumno(nombre, nota));
    }

    double suma = 0;
    for (Alumno *a = list_first(curso); a != NULL; a = list_next(curso)) {
        suma += a->nota;
        if (a->nota >= 4.0) {
            list_pushBack(aprobados, a);
        } else {
            list_pushBack(reprobados, a);
        }
    }

    mostrarGrupo("Aprobados", aprobados);
    mostrarGrupo("Reprobados", reprobados);
    printf("Promedio: %.1f\n", suma / n);

    Alumno *a;
    while ((a = list_popFront(curso)) != NULL) {
        free(a);
    }
    list_destroy(curso);
    list_destroy(aprobados);
    list_destroy(reprobados);
    return 0;
}
```

<!-- explicacion -->
Cada alumno existe una sola vez en el heap y aparece en dos listas: en `curso` y en uno de los grupos. Si cambiaras una nota a través de `aprobados`, el cambio también se vería en `curso`.

Por lo mismo, se liberan solo desde `curso`. Liberar también desde los grupos sería un doble free, y `list_destroy` libera los nodos de cada lista pero no los alumnos.

<!-- pasos -->
1. Lee cada alumno, créalo en el heap y agrégalo al curso.
2. Recorre el curso sumando las notas.
3. En ese mismo recorrido, agrega el puntero a la lista que le toca según su nota.
4. Muestra cada grupo. Conviene una función, porque se hace dos veces.
5. Libera los alumnos desde una sola lista, y después las tres listas.

<!-- ojo -->
Con un 4.0 justo se aprueba.
