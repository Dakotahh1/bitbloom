---
title: Dos talleres
difficulty: facil
minutes: 15
tags:
  - map.h
  - conjuntos
summary: Cruza dos listas de inscritos para saber quién está en ambas y quién solo en una.
hints:
  - Arma un conjunto con los nombres de cada taller. Para saber si alguien está en el otro taller, búscalo en el conjunto de ese taller.
  - text: Recorre el arreglo de A para las dos primeras líneas y el de B para la tercera, así se respeta el orden de la entrada.
    after: 2
tests:
  - in: |-
      4
      ana benja cata dani
      3
      cata eli ana
    out: |
      En ambos: ana cata
      Solo en A: benja dani
      Solo en B: eli
  - in: |-
      2
      fer gabi
      2
      hugo ines
    out: |
      En ambos: ninguno
      Solo en A: fer gabi
      Solo en B: hugo ines
  - in: |-
      3
      x y z
      3
      z y x
    hidden: true
    out: |
      En ambos: x y z
      Solo en A: ninguno
      Solo en B: ninguno
  - in: |-
      1
      solo
      0
    hidden: true
    out: |
      En ambos: ninguno
      Solo en A: solo
      Solo en B: ninguno
---

Dos talleres publican sus listas de inscritos. La entrada trae `n` y los `n` nombres del taller A, y después `m` y los `m` nombres del taller B. Un nombre no se repite dentro de una misma lista.

Muestra tres líneas: quiénes están en los dos talleres y quiénes solo en A, en el orden de la lista A, y quiénes solo en B, en el orden de la lista B. Si una línea no tiene nombres, muestra `ninguno`.

Con la entrada:

```
4
ana benja cata dani
3
cata eli ana
```

La salida es:

```output
En ambos: ana cata
Solo en A: benja dani
Solo en B: eli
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

char **leerNombres(int *cantidad) {
    char nombre[31];
    scanf("%d", cantidad);
    char **nombres = malloc((*cantidad + 1) * sizeof(char *));
    for (int i = 0; i < *cantidad; i++) {
        scanf("%30s", nombre);
        nombres[i] = copiar(nombre);
    }
    return nombres;
}

int main(void) {
    int n, m;
    char **a = leerNombres(&n);
    char **b = leerNombres(&m);

    for (int i = 0; i < n; i++) {
        free(a[i]);
    }
    for (int i = 0; i < m; i++) {
        free(b[i]);
    }
    free(a);
    free(b);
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

char **leerNombres(int *cantidad) {
    char nombre[31];
    scanf("%d", cantidad);
    char **nombres = malloc((*cantidad + 1) * sizeof(char *));
    for (int i = 0; i < *cantidad; i++) {
        scanf("%30s", nombre);
        nombres[i] = copiar(nombre);
    }
    return nombres;
}

Map *conjunto(char **nombres, int cantidad) {
    Map *S = map_create(hash_string, equal_string);
    for (int i = 0; i < cantidad; i++) {
        map_insert(S, nombres[i], NULL);
    }
    return S;
}

/* Muestra los nombres de lista que están (o no están) en S. */
void mostrar(const char *titulo, char **lista, int cantidad, Map *S, int queEsten) {
    int mostrados = 0;
    printf("%s:", titulo);
    for (int i = 0; i < cantidad; i++) {
        int esta = map_search(S, lista[i]) != NULL;
        if (esta == queEsten) {
            printf(" %s", lista[i]);
            mostrados++;
        }
    }
    if (mostrados == 0) {
        printf(" ninguno");
    }
    printf("\n");
}

int main(void) {
    int n, m;
    char **a = leerNombres(&n);
    char **b = leerNombres(&m);
    Map *enA = conjunto(a, n);
    Map *enB = conjunto(b, m);

    mostrar("En ambos", a, n, enB, 1);
    mostrar("Solo en A", a, n, enB, 0);
    mostrar("Solo en B", b, m, enA, 0);

    map_destroy(enA);
    map_destroy(enB);
    for (int i = 0; i < n; i++) {
        free(a[i]);
    }
    for (int i = 0; i < m; i++) {
        free(b[i]);
    }
    free(a);
    free(b);
    return 0;
}
```

<!-- explicacion -->
Cada lista se convierte en un conjunto, y las tres líneas son la misma pregunta con otro filtro: recorrer una lista y quedarse con los nombres que están, o que no están, en el conjunto de la otra.

Los conjuntos guardan los mismos punteros de los arreglos, así que no se libera nada a través de ellos. Con dos ciclos anidados que comparan todos con todos serían `n * m` comparaciones; con los conjuntos son `n + m` búsquedas, cada una de tiempo constante en promedio.

<!-- pasos -->
1. Arma un conjunto con los nombres de A y otro con los de B.
2. Recorre la lista de A y muestra los que también están en el conjunto de B.
3. Recórrela otra vez y muestra los que no están.
4. Haz lo mismo con la lista de B, preguntando en el conjunto de A.
5. Cuenta cuántos muestras en cada línea, para saber si toca escribir que no hay ninguno.

<!-- ojo -->
El orden lo da la lista que recorres, y no el conjunto.
