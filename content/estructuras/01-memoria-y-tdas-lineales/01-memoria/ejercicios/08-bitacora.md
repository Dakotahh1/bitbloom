---
title: Bitácora que crece
difficulty: dificil
minutes: 20
tags:
  - realloc
  - cadenas
  - punteros dobles
summary: Guarda palabras en un arreglo de cadenas que se duplica con realloc y muéstralas al revés.
hints:
  - El arreglo es un char ** que parte con capacidad 2. Cada casilla guarda la dirección de una copia de la palabra, hecha con malloc(strlen(palabra) + 1) y strcpy.
  - text: Cuando cantidad llegue a capacidad, duplica la capacidad y usa realloc con un puntero auxiliar de tipo char **.
    after: 2
  - text: Al final libera cada palabra y después el arreglo.
    after: 3
tests:
  - in: hola mundo esto crece FIN
    out: |
      Palabras: 4
      Capacidad: 4
      crece
      esto
      mundo
      hola
  - in: FIN
    out: |
      Palabras: 0
      Capacidad: 2
  - in: a b c d e f g h i FIN
    hidden: true
    out: |
      Palabras: 9
      Capacidad: 16
      i
      h
      g
      f
      e
      d
      c
      b
      a
  - in: |-
      bitacora
      del
      capitan FIN
    hidden: true
    out: |
      Palabras: 3
      Capacidad: 4
      capitan
      del
      bitacora
---

Lee palabras hasta que llegue `FIN`, que no se guarda. No sabes cuántas vendrán, así que guárdalas en un arreglo de cadenas (`char **`) que parte con capacidad 2 y se duplica con `realloc` cada vez que se llena. Cada casilla apunta a una copia de la palabra del tamaño justo.

Muestra cuántas palabras se guardaron, la capacidad final y las palabras de la última a la primera, una por línea.

Con la entrada `hola mundo esto crece FIN`:

```output
Palabras: 4
Capacidad: 4
crece
esto
mundo
hola
```

Las palabras miden a lo más 30 letras.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int capacidad = 2, cantidad = 0;
    char **palabras = malloc(capacidad * sizeof(char *));
    char buffer[31];

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int capacidad = 2, cantidad = 0;
    char **palabras = malloc(capacidad * sizeof(char *));
    char buffer[31];
    if (palabras == NULL) {
        return 1;
    }

    while (scanf("%30s", buffer) == 1 && strcmp(buffer, "FIN") != 0) {
        if (cantidad == capacidad) {
            capacidad *= 2;
            char **nuevo = realloc(palabras, capacidad * sizeof(char *));
            if (nuevo == NULL) {
                return 1;
            }
            palabras = nuevo;
        }
        palabras[cantidad] = malloc(strlen(buffer) + 1);
        strcpy(palabras[cantidad], buffer);
        cantidad++;
    }

    printf("Palabras: %d\n", cantidad);
    printf("Capacidad: %d\n", capacidad);
    for (int i = cantidad - 1; i >= 0; i--) {
        printf("%s\n", palabras[i]);
    }

    for (int i = 0; i < cantidad; i++) {
        free(palabras[i]);
    }
    free(palabras);
    return 0;
}
```

<!-- explicacion -->
Hay dos niveles de memoria dinámica: el arreglo de punteros, que crece con `realloc`, y cada palabra, que se pide una vez con su tamaño justo. Al agrandar el arreglo, `realloc` copia las direcciones de las palabras, no las palabras: el texto no se mueve.

Por eso al final se libera en dos pasos, primero cada palabra y después el arreglo. Al revés, después de liberar el arreglo ya no tendrías dónde leer las direcciones de las palabras.

<!-- pasos -->
1. Lee palabras hasta que llegue la de término.
2. Antes de guardar, revisa si el arreglo está lleno. Si lo está, duplica su capacidad.
3. Pide memoria para la palabra, del tamaño justo, cópiala y deja la casilla apuntando a esa copia.
4. Muestra los dos números y recorre el arreglo desde el final.
5. Libera cada palabra y después el arreglo.

<!-- ojo -->
El arreglo guarda punteros, así que su tamaño se calcula con el de un puntero, y no con el de una letra.

<!-- pregunta -->
```quiz
question: Llegan 5 palabras antes de FIN. ¿Qué capacidad se muestra?
options:
  - "5"
  - "6"
  - "8"
answer: 2
explain: "Parte en 2 y se duplica: 4, y después 8."
```
