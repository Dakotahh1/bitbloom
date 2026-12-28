---
title: Fichas con nombre propio
difficulty: media
minutes: 12
tags:
  - malloc
  - structs
  - cadenas
summary: Crea fichas de socios en el heap, cada una con su propia copia del nombre.
hints:
  - Reserva el struct con malloc(sizeof(Socio)) y el nombre con malloc(strlen(nombre) + 1). El + 1 es para el '\0'.
  - text: Si escribes s->nombre = nombre, todas las fichas apuntan al mismo buffer de main y terminan con el último nombre leído. Copia el texto con strcpy.
    after: 2
tests:
  - in: |-
      3
      Ana 21
      Benjamin 34
      Cata 19
    out: |
      Ana (21)
      Benjamin (34)
      Cata (19)
  - in: |-
      1
      Maximiliano 40
    out: |
      Maximiliano (40)
  - in: |-
      4
      Florencia 22
      Tom 18
      Agustina 30
      Li 25
    hidden: true
    out: |
      Florencia (22)
      Tom (18)
      Agustina (30)
      Li (25)
---

Un club guarda la ficha de cada socio en el heap. Completa:

- `crearSocio`, que reserva un `Socio` y una copia del nombre del tamaño justo, y devuelve la ficha.
- `liberarSocio`, que libera el nombre y después la ficha.

`main` lee la cantidad de socios y el nombre (una palabra) y la edad de cada uno, siempre en el mismo `buffer`. Por eso cada ficha necesita su propia copia del nombre.

Con la entrada:

```
3
Ana 21
Benjamin 34
Cata 19
```

La salida es:

```output
Ana (21)
Benjamin (34)
Cata (19)
```

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *nombre;
    int edad;
} Socio;

Socio *crearSocio(const char *nombre, int edad) {
    return NULL;
}

void liberarSocio(Socio *s) {
}

int main(void) {
    int n;
    scanf("%d", &n);
    Socio **socios = malloc(n * sizeof(Socio *));
    char buffer[50];
    int edad;
    for (int i = 0; i < n; i++) {
        scanf("%49s %d", buffer, &edad);
        socios[i] = crearSocio(buffer, edad);
    }
    for (int i = 0; i < n; i++) {
        printf("%s (%d)\n", socios[i]->nombre, socios[i]->edad);
    }
    for (int i = 0; i < n; i++) {
        liberarSocio(socios[i]);
    }
    free(socios);
    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    char *nombre;
    int edad;
} Socio;

Socio *crearSocio(const char *nombre, int edad) {
    Socio *s = malloc(sizeof(Socio));
    if (s == NULL) {
        return NULL;
    }
    s->nombre = malloc(strlen(nombre) + 1);
    if (s->nombre == NULL) {
        free(s);
        return NULL;
    }
    strcpy(s->nombre, nombre);
    s->edad = edad;
    return s;
}

void liberarSocio(Socio *s) {
    free(s->nombre);
    free(s);
}

int main(void) {
    int n;
    scanf("%d", &n);
    Socio **socios = malloc(n * sizeof(Socio *));
    char buffer[50];
    int edad;
    for (int i = 0; i < n; i++) {
        scanf("%49s %d", buffer, &edad);
        socios[i] = crearSocio(buffer, edad);
    }
    for (int i = 0; i < n; i++) {
        printf("%s (%d)\n", socios[i]->nombre, socios[i]->edad);
    }
    for (int i = 0; i < n; i++) {
        liberarSocio(socios[i]);
    }
    free(socios);
    return 0;
}
```

<!-- explicacion -->
El struct guarda solo la dirección del nombre. Si esa dirección fuera la de `buffer`, las tres fichas apuntarían al mismo arreglo y mostrarían lo último que se leyó en él: `Cata` tres veces. Con `malloc(strlen(nombre) + 1)` y `strcpy`, cada ficha tiene su texto y `buffer` se puede reutilizar sin problema.

El orden al liberar importa: si haces `free(s)` primero, ya no puedes leer `s->nombre` para liberarlo.

<!-- pasos -->
1. Pide memoria para la ficha.
2. Pide aparte la memoria del nombre, con lugar también para el carácter que termina el texto.
3. Copia el nombre en ese espacio, anota la edad y devuelve la ficha.
4. Para liberar, parte por lo que la ficha tiene adentro.

<!-- ojo -->
El largo de un texto no cuenta el carácter que lo termina.

<!-- pregunta -->
```quiz
question: Si cada ficha guardara la dirección del buffer en vez de una copia, ¿qué nombres se mostrarían en el ejemplo?
options:
  - Ana, Benjamin y Cata
  - Cata, Cata y Cata
  - Ninguno
answer: 1
explain: Las tres apuntarían al mismo lugar, donde quedó el último nombre que se leyó.
```
