---
title: Filtrar en un arreglo nuevo
difficulty: media
minutes: 15
tags:
  - malloc
  - punteros
  - funciones
summary: Escribe una función que cree un arreglo nuevo solo con los números pares y devuelva su tamaño por un puntero.
hints:
  - Recorre una vez para contar cuántos pares hay. Así sabes cuánta memoria pedir.
  - text: Pide la memoria, recorre otra vez copiando los pares y deja la cantidad en *cantidad. Devuelve el puntero al arreglo nuevo.
    after: 2
  - text: Si no hay pares, devuelve NULL y deja *cantidad en 0. free(NULL) no hace nada, así que liberar igual es seguro.
    after: 3
tests:
  - in: |-
      7
      3 8 5 2 10 7 4
    out: |
      Pares: 4
      8 2 10 4
  - in: |-
      3
      1 3 5
    out: |
      Pares: 0
  - in: |-
      5
      -2 0 9 -7 6
    hidden: true
    out: |
      Pares: 3
      -2 0 6
---

Escribe la función:

```c
int *filtrarPares(int v[], int n, int *cantidad);
```

que crea con `malloc` un arreglo nuevo con los números pares de `v`, en el mismo orden, deja en `*cantidad` cuántos son y devuelve el puntero al arreglo nuevo. Si no hay pares, devuelve `NULL`.

En `main`, lee `n` (máximo 1000) y `n` enteros, usa la función y muestra cuántos pares hay y cuáles son. Libera la memoria al terminar.

Con la entrada:

```
7
3 8 5 2 10 7 4
```

La salida es:

```output
Pares: 4
8 2 10 4
```

Si no hay pares, la segunda línea no se muestra.

<!-- plantilla -->
```c
#include <stdio.h>
#include <stdlib.h>

int *filtrarPares(int v[], int n, int *cantidad) {

}

int main(void) {
    int v[1000];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }

    return 0;
}
```

<!-- solucion -->
```c
#include <stdio.h>
#include <stdlib.h>

int *filtrarPares(int v[], int n, int *cantidad) {
    int pares = 0;
    for (int i = 0; i < n; i++) {
        if (v[i] % 2 == 0) {
            pares++;
        }
    }
    *cantidad = pares;
    if (pares == 0) {
        return NULL;
    }

    int *nuevo = malloc(pares * sizeof(int));
    if (nuevo == NULL) {
        *cantidad = 0;
        return NULL;
    }
    int k = 0;
    for (int i = 0; i < n; i++) {
        if (v[i] % 2 == 0) {
            nuevo[k] = v[i];
            k++;
        }
    }
    return nuevo;
}

int main(void) {
    int v[1000];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &v[i]);
    }

    int cantidad;
    int *pares = filtrarPares(v, n, &cantidad);
    printf("Pares: %d\n", cantidad);
    if (cantidad > 0) {
        for (int i = 0; i < cantidad; i++) {
            if (i > 0) {
                printf(" ");
            }
            printf("%d", pares[i]);
        }
        printf("\n");
    }
    free(pares);
    return 0;
}
```

<!-- explicacion -->
La función devuelve dos cosas: el arreglo con `return` y su tamaño a través del puntero `cantidad`. Contar primero permite pedir exactamente la memoria necesaria. La memoria creada dentro de la función sigue viva al volver a `main`, que es quien la libera al final.

<!-- pasos -->
1. Cuenta primero cuántos pares hay, para saber cuánta memoria pedir.
2. Deja esa cantidad en la variable apuntada. Si no hay ninguno, devuelve un puntero nulo.
3. Pide el arreglo nuevo y recorre el original otra vez, copiando los pares uno detrás del otro.
4. Devuelve el puntero nuevo.
5. En la función principal, muestra el resultado y libera la memoria.

<!-- ojo -->
Si no hay pares, la segunda línea no se muestra, ni siquiera vacía.
