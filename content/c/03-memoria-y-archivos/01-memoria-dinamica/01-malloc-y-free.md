---
title: malloc y free
minutes: 17
---

Hasta ahora, el tamaño de tus arreglos se decidía al escribir el programa: `int v[100]`. Si llegaban 5 datos, sobraban 95 casillas; si llegaban 101, el programa fallaba. La **memoria dinámica** resuelve esto: el programa pide exactamente la memoria que necesita mientras se ejecuta.

```c run
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 5;
    int *v = malloc(n * sizeof(int));
    if (v == NULL) {
        printf("No hay memoria suficiente\n");
        return 1;
    }

    for (int i = 0; i < n; i++) {
        v[i] = (i + 1) * 10;
    }
    for (int i = 0; i < n; i++) {
        printf("%d ", v[i]);
    }
    printf("\n");

    free(v);
    return 0;
}
```

## Paso a paso

1. `malloc(bytes)` reserva esa cantidad de bytes y devuelve la dirección del inicio. Está en `stdlib.h`.
2. Para un arreglo de `n` enteros se piden `n * sizeof(int)` bytes. `sizeof` calcula cuánto ocupa un tipo, así no tienes que saberlo de memoria.
3. La dirección se guarda en un puntero, y desde ahí se usa **igual que un arreglo**: `v[i]`.
4. Si no hay memoria, `malloc` devuelve `NULL`. Revisarlo es una buena costumbre.
5. Cuando ya no la necesitas, `free(v)` la libera y queda disponible para otros usos.

```pip
idea: "`malloc` cuenta bytes, no elementos: para `n` enteros se piden `n * sizeof(int)`."
question: Escribes malloc(10) para guardar 10 enteros, y cada uno ocupa 4 bytes. ¿Cuántos caben de verdad?
options:
  - "10"
  - "2"
  - "40"
answer: 1
explain: Pediste 10 bytes, y ahí caben solo dos enteros completos.
```

## Por qué hay que liberar

La memoria pedida con `malloc` no se libera sola al terminar una función, como pasa con las variables locales. Si la pides muchas veces y nunca la liberas, el programa va consumiendo cada vez más. Eso se llama **fuga de memoria**.

> [!WARNING]
> Después de `free(v)`, el puntero sigue guardando la dirección, pero esa memoria ya no es tuya. Usarla otra vez es un error grave. Si el puntero va a seguir existiendo, asígnale `NULL` después de liberarlo.

## Tamaño leído desde la entrada

La gracia está en que `n` puede venir del usuario:

```c run
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    printf("¿Cuántos datos? ");
    scanf("%d", &n);
    if (n <= 0) {
        printf("No hay datos que promediar\n");
        return 0;
    }

    double *datos = malloc(n * sizeof(double));
    if (datos == NULL) {
        return 1;
    }

    double suma = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lf", &datos[i]);
        suma += datos[i];
    }
    printf("Promedio: %.2f\n", suma / n);

    free(datos);
    return 0;
}
```

## Funciones que crean arreglos

Una función puede pedir memoria y devolver el puntero. La memoria sigue existiendo después de que la función termina, porque no es una variable local. Quien recibe el puntero queda a cargo de liberarlo.

```pip
idea: Por cada `malloc` tiene que haber un `free`. La memoria no se libera sola cuando termina la función que la pidió.
question: Una función pide un arreglo con malloc y devuelve el puntero. ¿Quién lo libera?
options:
  - Nadie, se libera al terminar la función
  - Quien recibió el puntero, cuando ya no lo use
  - malloc, al pedir otro bloque
answer: 1
explain: Quien se queda con el puntero se queda también con la tarea de liberarlo.
```

```c
int *crearArreglo(int n, int valorInicial) {
    int *v = malloc(n * sizeof(int));
    if (v != NULL) {
        for (int i = 0; i < n; i++) {
            v[i] = valorInicial;
        }
    }
    return v;
}
```

## Matrices a la medida

Una matriz dinámica se arma en dos pasos: primero un arreglo de punteros, uno por fila, y después un arreglo de enteros para cada fila. Su tipo es `int **`, un puntero a punteros, y se usa como siempre, con `m[i][j]`.

```c run
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int filas = 2, columnas = 3;

    int **m = malloc(filas * sizeof(int *));
    if (m == NULL) {
        return 1;
    }
    for (int i = 0; i < filas; i++) {
        m[i] = malloc(columnas * sizeof(int));
        if (m[i] == NULL) {
            return 1;
        }
    }

    for (int i = 0; i < filas; i++) {
        for (int j = 0; j < columnas; j++) {
            m[i][j] = 10 * i + j;
            printf("%d ", m[i][j]);
        }
        printf("\n");
    }

    for (int i = 0; i < filas; i++) {
        free(m[i]);
    }
    free(m);
    return 0;
}
```

Para liberarla se hace el camino al revés: primero cada fila y al final el arreglo de punteros. Si liberas `m` antes, pierdes las direcciones de las filas. Y si la memoria se acaba a mitad de camino y el programa va a seguir, libera también las filas que alcanzaste a pedir.

> [!TIP]
> `calloc(n, sizeof(int))` hace lo mismo que `malloc(n * sizeof(int))`, pero además deja toda la memoria en cero.

```quiz
question: ¿Qué devuelve malloc si no consigue la memoria pedida?
options:
  - "0 bytes de memoria"
  - "NULL"
  - "Un arreglo vacío"
answer: 1
explain: "malloc devuelve NULL cuando no puede reservar la memoria. Por eso conviene revisarlo antes de usar el puntero."
```
