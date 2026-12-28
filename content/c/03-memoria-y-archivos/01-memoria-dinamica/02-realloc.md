---
title: Crecer con realloc
minutes: 10
---

A veces ni siquiera sabes cuántos datos vendrán hasta que terminan de llegar, por ejemplo cuando lees hasta encontrar un centinela. `realloc` cambia el tamaño de un bloque que ya pediste, conservando lo que tenía.

```c run
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int capacidad = 2, cantidad = 0, x;
    int *v = malloc(capacidad * sizeof(int));
    if (v == NULL) return 1;

    printf("Números (0 para terminar): ");
    scanf("%d", &x);
    while (x != 0) {
        if (cantidad == capacidad) {
            capacidad *= 2;
            int *nuevo = realloc(v, capacidad * sizeof(int));
            if (nuevo == NULL) {
                free(v);
                return 1;
            }
            v = nuevo;
        }
        v[cantidad] = x;
        cantidad++;
        scanf("%d", &x);
    }

    printf("Leí %d números, capacidad final %d\n", cantidad, capacidad);
    free(v);
    return 0;
}
```

## Cómo funciona

`realloc(puntero, nuevoTamaño)` intenta agrandar el bloque. Si no hay espacio justo después, reserva uno nuevo en otra parte, copia los datos y libera el antiguo. Por eso **devuelve una dirección que puede ser distinta** y siempre hay que usar la que devuelve.

## Por qué duplicar

Agrandar de a una casilla obliga a copiar todo el arreglo en cada dato nuevo. Duplicar la capacidad cada vez que se llena hace que las copias sean pocas: para llegar a mil datos, unas diez ampliaciones. Las listas de Python crecen con la misma idea: piden más lugar del que ocupan, para no copiar todo en cada dato.

```pip
idea: La cantidad dice cuántos datos hay y la capacidad cuántos caben. Se agranda solo cuando son iguales y llega otro dato.
question: Partes con capacidad 4 y la duplicas cada vez que se llena. ¿Con qué capacidad terminas al guardar 9 números?
options:
  - "9"
  - "12"
  - "16"
answer: 2
explain: "Pasa de 4 a 8 y de 8 a 16: cuando llega el noveno, las 8 casillas ya están ocupadas."
```

> [!IMPORTANT]
> No escribas `v = realloc(v, ...)` directamente. Si `realloc` falla, devuelve `NULL` y perderías la única dirección del bloque original, sin poder liberarlo. Guarda el resultado en otra variable y revisa antes de reemplazar.

```quiz
question: ¿Por qué hay que usar el puntero que devuelve realloc?
options:
  - "Porque realloc puede mover los datos a otra dirección"
  - "Porque realloc borra el bloque original siempre"
  - "No es necesario, el puntero original sigue sirviendo"
answer: 0
explain: "Si no hay espacio para crecer en el mismo lugar, realloc copia los datos a un bloque nuevo y devuelve esa nueva dirección."
```
